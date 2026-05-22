#!/usr/bin/env python3
"""
magnific_gen.py — CLI обёртка для Magnific (Freepik) API.

Использование:
    python magnific_gen.py generate --prompt "..." [--model mystic] [--aspect 16:9] ...
    python magnific_gen.py upscale --input path/to/image.png [--scale 4]

Требуется .env файл с MAGNIFIC_API_KEY=<твой ключ> в той же папке (или в корне проекта).
"""

import argparse
import base64
import os
import sys
import time
from pathlib import Path

import requests
from dotenv import load_dotenv
from PIL import Image

# Force UTF-8 stdout/stderr (Windows cp1251 console breaks on emoji)
try:
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")
except Exception:
    pass

# Загружаем API key из .env (ищем в текущей папке и выше)
load_dotenv()
load_dotenv(Path(__file__).parent / ".env")
load_dotenv(Path.cwd() / ".env")

API_KEY = os.getenv("MAGNIFIC_API_KEY") or os.getenv("FREEPIK_API_KEY")
BASE_URL = "https://api.freepik.com"  # api.magnific.com тоже работает

if not API_KEY:
    print("❌ Не найден MAGNIFIC_API_KEY в .env файле", file=sys.stderr)
    sys.exit(1)

HEADERS = {
    "x-freepik-api-key": API_KEY,
    "Content-Type": "application/json",
    "Accept": "application/json",
}

# Маппинг aspect ratio → Magnific формат
ASPECT_MAP = {
    "1:1": "square_1_1",
    "4:3": "classic_4_3",
    "3:4": "traditional_3_4",
    "16:9": "widescreen_16_9",
    "9:16": "social_story_9_16",
}

# Эндпоинты по моделям
MODEL_ENDPOINTS = {
    "mystic": "/v1/ai/mystic",
    "flux-2-pro": "/v1/ai/text-to-image/flux-2-pro",
    "flux-2-turbo": "/v1/ai/text-to-image/flux-2-turbo",
    "flux-2-klein": "/v1/ai/text-to-image/flux-2-klein",
    "flux-kontext-pro": "/v1/ai/text-to-image/flux-kontext-pro",
}


def _b64_file(path: str | Path) -> str:
    """Завантажуємо файл і повертаємо base64-string."""
    p = Path(path)
    if not p.exists():
        raise FileNotFoundError(f"Reference file not found: {p}")
    return base64.b64encode(p.read_bytes()).decode()


def submit_mystic(
    prompt: str,
    aspect: str,
    resolution: str,
    style: str | None,
    style_ref: str | None = None,
    structure_ref: str | None = None,
    structure_strength: int = 50,
) -> str:
    """Отправляем задачу на Mystic. Опционально style_reference + structure_reference (base64)."""
    payload = {
        "prompt": prompt,
        "aspect_ratio": ASPECT_MAP.get(aspect, "widescreen_16_9"),
        "resolution": resolution,  # 1k / 2k / 4k
        "engine": "automatic",
        "creative_detailing": 33,
        "filter_nsfw": True,
    }
    if style:
        payload["model"] = style  # realism / fluid / zen
    if style_ref:
        payload["style_reference"] = _b64_file(style_ref)
        print(f"🎨 Style reference: {style_ref}", file=sys.stderr)
    if structure_ref:
        payload["structure_reference"] = _b64_file(structure_ref)
        payload["structure_strength"] = max(0, min(100, structure_strength))
        print(
            f"🧱 Structure reference: {structure_ref} (strength={structure_strength})",
            file=sys.stderr,
        )

    url = f"{BASE_URL}/v1/ai/mystic"
    r = requests.post(url, headers=HEADERS, json=payload, timeout=60)
    r.raise_for_status()
    data = r.json()["data"]
    return data["task_id"]


def submit_flux(
    prompt: str,
    aspect: str,
    model_endpoint: str,
    reference: str | None = None,
) -> str:
    """Отправляем на Flux эндпоинт. Для flux-kontext-pro — опциональный reference image."""
    payload = {
        "prompt": prompt,
        "aspect_ratio": ASPECT_MAP.get(aspect, "widescreen_16_9"),
    }
    if reference:
        ref_b64 = _b64_file(reference)
        # flux-kontext-pro приймає reference_image (singular base64)
        payload["reference_image"] = ref_b64
        print(f"🖼  Reference image: {reference}", file=sys.stderr)

    url = f"{BASE_URL}{model_endpoint}"
    r = requests.post(url, headers=HEADERS, json=payload, timeout=60)
    if not r.ok:
        print(f"❌ HTTP {r.status_code}: {r.text[:500]}", file=sys.stderr)
        r.raise_for_status()
    return r.json()["data"]["task_id"]


def poll_task(endpoint_path: str, task_id: str, max_wait: int = 300) -> list[str]:
    """Ждём COMPLETED, возвращаем список URL картинок."""
    url = f"{BASE_URL}{endpoint_path}/{task_id}"
    start = time.time()
    last_status = ""
    
    while time.time() - start < max_wait:
        r = requests.get(url, headers=HEADERS, timeout=30)
        r.raise_for_status()
        data = r.json()["data"]
        status = data.get("status", "")
        
        if status != last_status:
            print(f"⏳ {status}...", file=sys.stderr)
            last_status = status
        
        if status == "COMPLETED":
            return data.get("generated", [])
        if status == "FAILED":
            raise RuntimeError(f"Задача упала: {data}")
        
        time.sleep(3)
    
    raise TimeoutError(f"Превышено время ожидания ({max_wait}s)")


def download_image(url: str, output_path: Path) -> Path:
    """Скачиваем картинку по URL."""
    output_path.parent.mkdir(parents=True, exist_ok=True)
    r = requests.get(url, timeout=60)
    r.raise_for_status()
    output_path.write_bytes(r.content)
    return output_path


# ============================================================================
# LOGO OVERLAY — наложение Mocco-логотипа постпроцессом (Pillow)
# ============================================================================

LOGO_BROWN = "public/images/brand/mocco-logo-brown.png"   # для светлых сцен
LOGO_CREAM = "public/images/brand/mocco-logo-cream.png"   # для темных сцен

# Позиции overlay: (anchor_x, anchor_y) — доля от ширины/высоты
POSITIONS = {
    "top-left":      (0.0, 0.0),
    "top-right":     (1.0, 0.0),
    "top-center":    (0.5, 0.0),
    "bottom-left":   (0.0, 1.0),
    "bottom-right":  (1.0, 1.0),
    "bottom-center": (0.5, 1.0),
    "center":        (0.5, 0.5),
}


def _auto_pick_logo(base_img: Image.Image, position: str) -> str:
    """Сэмплим яркость bg в зоне overlay → выбираем brown (для светлого) или cream (для темного)."""
    W, H = base_img.size
    ax, ay = POSITIONS[position]
    # Зона sample 200x200 в центре будущего overlay
    sample_w, sample_h = min(200, W // 3), min(200, H // 3)
    cx, cy = int(ax * W), int(ay * H)
    x0 = max(0, min(W - sample_w, cx - sample_w // 2))
    y0 = max(0, min(H - sample_h, cy - sample_h // 2))
    crop = base_img.crop((x0, y0, x0 + sample_w, y0 + sample_h)).convert("L")
    # Среднее яркости 0..255
    pixels = list(crop.getdata())
    avg = sum(pixels) / len(pixels)
    return LOGO_BROWN if avg > 127 else LOGO_CREAM


def overlay_logo(
    base_path: Path,
    output_path: Path,
    logo: str = "auto",   # "auto" | "brown" | "cream" | path/to/custom.png
    position: str = "bottom-left",
    size_pct: float = 0.12,   # доля от width базовой картинки
    margin_pct: float = 0.03,  # отступ от края
    opacity: float = 1.0,
) -> Path:
    """Накладываем Mocco-логотип на картинку. Возвращаем путь к результату."""
    base = Image.open(base_path).convert("RGBA")
    W, H = base.size

    # Выбираем файл логотипа
    if logo == "auto":
        logo_path = _auto_pick_logo(base, position)
    elif logo == "brown":
        logo_path = LOGO_BROWN
    elif logo == "cream":
        logo_path = LOGO_CREAM
    else:
        logo_path = logo  # custom path

    logo_path_abs = Path(logo_path)
    if not logo_path_abs.is_absolute():
        # Резолвим относительно cwd
        logo_path_abs = Path.cwd() / logo_path
    if not logo_path_abs.exists():
        raise FileNotFoundError(f"Logo not found: {logo_path_abs}")

    print(f"🏷  Overlay: {logo_path_abs.name} @ {position} ({int(size_pct*100)}%)", file=sys.stderr)

    logo_img = Image.open(logo_path_abs).convert("RGBA")
    # Resize: width = size_pct * W, height proportional
    target_w = int(W * size_pct)
    target_h = int(logo_img.size[1] * target_w / logo_img.size[0])
    logo_img = logo_img.resize((target_w, target_h), Image.LANCZOS)

    # Apply opacity
    if opacity < 1.0:
        alpha = logo_img.split()[3]
        alpha = alpha.point(lambda p: int(p * opacity))
        logo_img.putalpha(alpha)

    # Вычисляем coords по anchor + margin
    ax, ay = POSITIONS[position]
    margin_x = int(W * margin_pct)
    margin_y = int(H * margin_pct)
    # X
    if ax == 0.0:
        x = margin_x
    elif ax == 1.0:
        x = W - target_w - margin_x
    else:
        x = int(ax * W - target_w / 2)
    # Y
    if ay == 0.0:
        y = margin_y
    elif ay == 1.0:
        y = H - target_h - margin_y
    else:
        y = int(ay * H - target_h / 2)

    base.paste(logo_img, (x, y), logo_img)
    output_path.parent.mkdir(parents=True, exist_ok=True)
    base.convert("RGB").save(output_path, "PNG", optimize=True)
    return output_path


def cmd_overlay(args):
    """Команда: наложить логотип на существующую картинку."""
    inp = Path(args.input)
    if not inp.exists():
        print(f"❌ Файл не найден: {inp}", file=sys.stderr)
        sys.exit(1)
    if args.output:
        out = Path(args.output)
    else:
        out = inp.parent / f"{inp.stem}_branded{inp.suffix}"
    overlay_logo(
        base_path=inp,
        output_path=out,
        logo=args.logo,
        position=args.position,
        size_pct=args.size / 100.0,
        margin_pct=args.margin / 100.0,
        opacity=args.opacity,
    )
    print(f"✅ Сохранено: {out}")


def cmd_generate(args):
    """Команда: генерация картинки."""
    model = args.model.lower()
    
    print(f"🎨 Модель: {model}", file=sys.stderr)
    print(f"📐 Aspect: {args.aspect}, Resolution: {args.resolution}", file=sys.stderr)
    print(f"📝 Prompt: {args.prompt[:80]}...", file=sys.stderr)
    
    # Сабмитим задачу
    if model == "mystic":
        task_id = submit_mystic(
            args.prompt,
            args.aspect,
            args.resolution,
            args.style,
            style_ref=args.style_ref,
            structure_ref=args.structure_ref,
            structure_strength=args.structure_strength,
        )
        endpoint = "/v1/ai/mystic"
    elif model in MODEL_ENDPOINTS:
        endpoint = MODEL_ENDPOINTS[model]
        task_id = submit_flux(args.prompt, args.aspect, endpoint, reference=args.reference)
    else:
        print(f"❌ Неизвестная модель: {model}", file=sys.stderr)
        print(f"Доступно: {', '.join(MODEL_ENDPOINTS.keys())}", file=sys.stderr)
        sys.exit(1)
    
    print(f"🆔 Task: {task_id}", file=sys.stderr)
    
    # Ждём результат
    urls = poll_task(endpoint, task_id)
    if not urls:
        print("❌ Нет картинок в ответе", file=sys.stderr)
        sys.exit(1)
    
    # Скачиваем
    output_dir = Path(args.output)
    saved = []
    for i, url in enumerate(urls):
        ext = ".png"
        suffix = f"_{i+1}" if len(urls) > 1 else ""
        filename = f"{args.name}{suffix}{ext}"
        path = download_image(url, output_dir / filename)
        saved.append(path)
        print(f"✅ Сохранено: {path}")

        # Auto-overlay Mocco-логотипа (если запрошен через --overlay)
        if args.overlay:
            branded = path.parent / f"{path.stem}_branded{path.suffix}"
            overlay_logo(
                base_path=path,
                output_path=branded,
                logo=args.overlay,  # "auto" | "brown" | "cream" | custom path
                position=args.overlay_pos,
                size_pct=args.overlay_size / 100.0,
                margin_pct=args.overlay_margin / 100.0,
                opacity=args.overlay_opacity,
            )
            print(f"✅ Branded: {branded}")

    return saved


def cmd_upscale(args):
    """Команда: апскейл существующей картинки."""
    input_path = Path(args.input)
    if not input_path.exists():
        print(f"❌ Файл не найден: {input_path}", file=sys.stderr)
        sys.exit(1)
    
    print(f"🔍 Апскейл x{args.scale}: {input_path.name}", file=sys.stderr)
    
    # Кодируем картинку в base64
    img_b64 = base64.b64encode(input_path.read_bytes()).decode()
    
    endpoint = "/v1/ai/image-upscaler"
    payload = {
        "image": img_b64,
        "scale_factor": f"{args.scale}x",
        "optimized_for": args.optimize,  # standard / soft_portraits / hard_portraits / art_n_illustration
        "creativity": 0,
        "hdr": 0,
        "resemblance": 0,
        "fractality": 0,
    }
    
    r = requests.post(f"{BASE_URL}{endpoint}", headers=HEADERS, json=payload, timeout=60)
    r.raise_for_status()
    task_id = r.json()["data"]["task_id"]
    print(f"🆔 Task: {task_id}", file=sys.stderr)
    
    urls = poll_task(endpoint, task_id, max_wait=600)
    if not urls:
        print("❌ Нет результата", file=sys.stderr)
        sys.exit(1)
    
    # Сохраняем рядом с исходником
    output_path = input_path.parent / f"{input_path.stem}_{args.scale}x{input_path.suffix}"
    download_image(urls[0], output_path)
    print(f"✅ Сохранено: {output_path}")
    return output_path


def main():
    parser = argparse.ArgumentParser(description="Magnific (Freepik) image generation CLI")
    sub = parser.add_subparsers(dest="cmd", required=True)
    
    # generate
    g = sub.add_parser("generate", help="Сгенерировать картинку из промпта")
    g.add_argument("--prompt", required=True, help="Текстовый промпт (на английском)")
    g.add_argument("--model", default="mystic",
                   choices=list(MODEL_ENDPOINTS.keys()),
                   help="Модель (по умолчанию: mystic)")
    g.add_argument("--aspect", default="16:9", choices=list(ASPECT_MAP.keys()),
                   help="Соотношение сторон")
    g.add_argument("--resolution", default="2k", choices=["1k", "2k", "4k"],
                   help="Разрешение (только для Mystic)")
    g.add_argument("--style", default="realism",
                   choices=["realism", "fluid", "zen"],
                   help="Стиль Mystic")
    g.add_argument("--output", default="./public/images",
                   help="Папка для сохранения")
    g.add_argument("--name", default="generated",
                   help="Имя файла (без расширения)")
    # References
    g.add_argument("--reference", default=None,
                   help="Reference image path (для flux-kontext-pro)")
    g.add_argument("--style-ref", dest="style_ref", default=None,
                   help="Style reference image (для mystic — палитра/освещение)")
    g.add_argument("--structure-ref", dest="structure_ref", default=None,
                   help="Structure reference image (для mystic — композиция/поза)")
    g.add_argument("--structure-strength", dest="structure_strength", type=int, default=50,
                   help="Strength 0-100 для structure_reference (mystic)")
    # Logo overlay (post-process)
    g.add_argument("--overlay", default=None, nargs="?", const="auto",
                   help="Auto-overlay Mocco-логотипа после генерации. "
                        "Значения: auto (по яркости bg) | brown | cream | path/to/custom.png. "
                        "Без аргумента = auto.")
    g.add_argument("--overlay-pos", dest="overlay_pos", default="bottom-left",
                   choices=list(POSITIONS.keys()),
                   help="Позиция логотипа")
    g.add_argument("--overlay-size", dest="overlay_size", type=float, default=12.0,
                   help="Размер логотипа в %% от ширины (default 12)")
    g.add_argument("--overlay-margin", dest="overlay_margin", type=float, default=3.0,
                   help="Отступ от края в %% (default 3)")
    g.add_argument("--overlay-opacity", dest="overlay_opacity", type=float, default=1.0,
                   help="Прозрачность 0.0-1.0 (default 1.0)")
    g.set_defaults(func=cmd_generate)

    # overlay (standalone)
    o = sub.add_parser("overlay", help="Наложить Mocco-логотип на существующую картинку")
    o.add_argument("--input", required=True, help="Путь к исходной картинке")
    o.add_argument("--output", default=None,
                   help="Путь для результата (default: <input>_branded.<ext>)")
    o.add_argument("--logo", default="auto",
                   help="auto | brown | cream | path/to/custom.png")
    o.add_argument("--position", default="bottom-left",
                   choices=list(POSITIONS.keys()),
                   help="Позиция логотипа")
    o.add_argument("--size", type=float, default=12.0,
                   help="Размер логотипа в %% от ширины (default 12)")
    o.add_argument("--margin", type=float, default=3.0,
                   help="Отступ от края в %% (default 3)")
    o.add_argument("--opacity", type=float, default=1.0,
                   help="Прозрачность 0.0-1.0 (default 1.0)")
    o.set_defaults(func=cmd_overlay)

    # upscale
    u = sub.add_parser("upscale", help="Апскейл существующей картинки")
    u.add_argument("--input", required=True, help="Путь к исходной картинке")
    u.add_argument("--scale", default=4, type=int, choices=[2, 4, 8, 16],
                   help="Множитель апскейла")
    u.add_argument("--optimize", default="standard",
                   choices=["standard", "soft_portraits", "hard_portraits", "art_n_illustration"],
                   help="Оптимизация под тип контента")
    u.set_defaults(func=cmd_upscale)
    
    args = parser.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
