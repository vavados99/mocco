# CLAUDE.md — Image Generation для этого проекта

## 🎯 Контекст
В этом проекте генерация изображений автоматизирована через скрипт `magnific_gen.py`.
Когда я прошу картинку для сайта — **ты сам выбираешь модель, формируешь промпт и запускаешь скрипт**. Никаких ручных копипастов, никаких MCP — только Python + Magnific API.

---

## 🚦 ОБЯЗАТЕЛЬНЫЙ АЛГОРИТМ — 8 ШАГОВ

**НИКОГДА не вставлять картинку в код / не делать deploy без прохождения всех 8 шагов.**
**Авто-deploy после генерации = ЗАПРЕЩЕН.** Юзер видит → юзер одобряет → deploy.

### ШАГ 1. RESEARCH (перед prompt)
- Прочитать `BRAND_VISUAL_DNA.md` целиком
- Прочитать (Read tool) **минимум 3 реальных файла** из репо:
  - Логотип `public/images/brand/mocco-logo-brown.png` (или `-cream.png` для темных сцен)
  - 2-3 продуктовых фото из `public/images/products/<slug>/01.jpg` (релевантные сцене)
  - Существующий brand-shot если есть (`public/brand/cafe-warm-barista.jpg`)
- Зафиксировать: какой продукт в кадре, какая палитра, какой angle, какое окружение

### ШАГ 2. PRE-GEN CHECKLIST (обязательный self-check)

Прежде чем нажать "генерить", ответить ДА на ВСЕ вопросы:

```
[ ] Я прочитал BRAND_VISUAL_DNA.md в этой сессии?
[ ] Я Read-нул минимум 3 реальных файла из репо?
[ ] В prompt описаны РЕАЛЬНЫЕ продукты Mocco (прозрачные пластиковые
    стаканы с купольной крышкой + круглая черная наклейка), а НЕ
    open-glass-cups или fine-dining-plating?
[ ] В prompt есть guard от text: "NO text, NO signage, NO menu boards,
    NO chalkboards, NO brand names, blank stickers"?
[ ] В prompt описана композиция с ПРОДУКТОМ в фокусе (не человек/не фон)?
[ ] Указан правильный --style-ref логотипа (brown для светлых / cream
    для темных сцен)?
[ ] Aspect ratio совпадает с местом на сайте (16:9 hero / 1:1 card /
    9:16 mobile)?
[ ] Если использую --structure-ref, его aspect совпадает с целевым?
[ ] Имя файла осмысленное: hero-<context>.png, product-<slug>.png,
    section-<name>.png?
[ ] Папка вывода = ./public/generated/ для драфтов/концептов
    (gitignored, не деплоятся)? Финал переносим в public/brand/
    или public/images/ только после OK от юзера.
```

Если хоть одно "нет" — НЕ ЗАПУСКАТЬ генерацию. Доработать prompt/refs.

### ШАГ 3. SHOW PROMPT (до запуска)

Перед запуском скрипта показать юзеру:
```
🎨 Модель: <model> (<reason>)
📐 Размер: <aspect>, <resolution>
🖼  Style-ref: <path>
🧱 Structure-ref: <path> + strength=<n>
📁 Output: <output_path>
📝 Prompt (200 chars preview):
"<first 200 chars>..."
🚦 Pre-gen checklist: 10/10 ✓
```

Юзер может остановить или дополнить. НЕ запускать без подтверждения для важных картинок (hero, brand).

Для второстепенных (иконка, бэкграунд) — можно запускать после показа.

### ШАГ 4. RUN

Запустить `magnific_gen.py` через bash. Не молча — показать команду.

### ШАГ 5. POST-GEN REVIEW (обязательный)

Сразу после генерации — **Read tool на сгенерированный файл** для визуальной проверки.

Пройти POST-GEN CHECKLIST:

```
[ ] Aspect ratio = заказанный? (square вместо 16:9 = FAIL)
[ ] В кадре виден РЕАЛЬНЫЙ продукт Mocco (стакан с куполом + место
    под наклейку, не open glass cup, не fine-dining plate)?
[ ] Стикеры/наклейки/вывески ПУСТЫЕ (без AI-сгенерированного текста)?
[ ] Палитра попадает в DNA (warm cream + cocoa-mocha + caramel)?
[ ] Свет тёплый side-light (golden hour / soft window), не cold-LED?
[ ] Фокус на ПРОДУКТЕ, не на человеке/фоне (если hero/lifestyle)?
[ ] Нет artifacts (искажённые руки, лица, дублирующиеся объекты)?
[ ] Нет watermark / signature / TM-символов?
[ ] Композиция оставляет место под overlay-текст (если hero)?
```

**Если хоть одно "нет" → FAIL → пере-генерация с уточнённым prompt.**
**НЕ предлагать deploy с failed картинкой.**

### ШАГ 6. SHOW TO USER

Показать юзеру через Read tool в чате. Сказать:
```
Сгенерировано: <path> (<dimensions>, <size>)
Post-gen review: passed / failed by criteria <X>
[ОК на deploy?] / [пере-генерить?] / [варианты doрабоkи?]
```

### ШАГ 7. AUTO-DEPLOY (default)

**Дефолт: после build green → сразу deploy на prod.** Без ожидания "OK".

Юзер сам сказал "сразу все деплой всегда" — это базовый режим.

**Исключения** (запросить OK явно):
- Destructive операции (rm -rf, drop table, force push main)
- Удаление файлов которых нет в .gitignore
- Изменения в .env / secrets / API keys

### ШАГ 8. WIRE + DEPLOY

- Обновить JSX src + alt
- Build + verify
- Deploy через `npx vercel --prod --yes`
- Подтвердить юзеру с live URL

---

## ❌ ТИПИЧНЫЕ ОШИБКИ (НЕ ПОВТОРЯТЬ)

| Ошибка | Симптом | Фикс |
|---|---|---|
| Open glass cups вместо takeaway plastic | Стаканы без куполов и наклеек, как в "стоковом" кафе | В prompt всегда: "transparent plastic cylindrical cup with snap-on clear dome lid, round dark sticker on the side, white plastic spoon visible under dome" |
| Fine-dining plating | Льняные салфетки, marble counter, керамика как в Michelin | DNA: Mocco = wholesale takeaway. В prompt — "consumer takeaway style, NOT fine-dining, NOT plated tasting menu" |
| Барист/человек в фокусе | Hero превращается в портрет человека, продукт фоном | "barista figure blurred at f/2.8 in background bokeh, ALL focus on the foreground product display" |
| AI-сгенерированный текст | Кривые буквы "Mucko Suite", "Meson Desserts" | "absolutely NO text anywhere, NO signage, NO menu boards, NO brand names, keep all stickers blank black" |
| Square вместо 16:9 | --structure-ref был квадратный | Без structure-ref ИЛИ ref с правильным aspect |
| Без логотипа-DNA | Палитра уходит в неоновое/холодное | Всегда `--style-ref mocco-logo-brown.png` (или cream) |
| Auto-deploy без review | Юзер видит "хрень" на сайте | НИКОГДА не deploy без явного OK от юзера |

## ⚙️ Стек
- **Скрипт:** `magnific_gen.py` (в корне проекта)
- **API ключ:** в `.env` файле как `MAGNIFIC_API_KEY=...`
- **Папка для драфтов / концептов:** `./public/generated/` (gitignored, не деплоятся)
- **Папка для финальных картинок:** `./public/images/` или `./public/brand/` (после OK от юзера)
- **Зависимости:** `requests`, `python-dotenv` (`pip install -r requirements.txt`)
- **Brand DNA:** `BRAND_VISUAL_DNA.md` (палитра, продуктовая правда, шаблоны)

## 🔴 ОБЯЗАТЕЛЬНОЕ ПРАВИЛО — ЛОГОТИП КАК REFERENCE

**Каждый вызов `mystic` ОБЯЗАТЕЛЬНО передаёт логотип Mocco через `--style-ref`:**

```bash
# Светлые сцены (cream/sand/paper bg):
--style-ref ./public/images/brand/mocco-logo-brown.png

# Тёмные сцены (mocha/espresso/cocoa bg):
--style-ref ./public/images/brand/mocco-logo-cream.png
```

Это гарантирует, что генерация подтягивает палитру + tone-of-voice бренда (warm cocoa-brown ink, hand-lettered artisan vibe).

**Дополнительно в каждом prompt:**
- `warm cocoa-brown ink palette matching Mocco Desserts hand-lettered artisan-bakery aesthetic`
- `absolutely NO text, NO signage, NO brand names, NO menu boards anywhere in the frame, keep all stickers and labels completely blank (real logo will be overlaid in post-production)`

**Логотип НИКОГДА не генерируется через AI** — AI пишет с ошибками. Если в сцене должен быть лого (наклейка/вывеска) — оставляем место пустым, накладываем PNG постпроцессом.

### ✅ Overlay-система (Pillow)

Скрипт `magnific_gen.py` умеет автоматически накладывать настоящий PNG логотип на сгенерированную картинку. Делает это через Pillow постпроцессом.

**Способ 1: auto-overlay прямо при generate (рекомендуется):**

```bash
python magnific_gen.py generate \
  --prompt "..." \
  --model mystic --style realism --aspect 16:9 --resolution 2k \
  --style-ref ./public/images/brand/mocco-logo-brown.png \
  --output ./public/generated --name hero-v5 \
  --overlay auto                # ← auto или brown/cream/path
  # Опционально: --overlay-pos bottom-left --overlay-size 12 --overlay-margin 3 --overlay-opacity 1.0
```

Результат: создаются 2 файла:
- `hero-v5.png` — базовая генерация без логотипа
- `hero-v5_branded.png` — с настоящим Mocco-логотипом наложенным постпроцессом

**Способ 2: overlay на готовую картинку (subcommand):**

```bash
python magnific_gen.py overlay \
  --input ./public/generated/hero-v5.png \
  --output ./public/generated/hero-v5_branded.png \
  --logo auto \                  # auto | brown | cream | path/to/custom.png
  --position bottom-left \       # 7 позиций (см. POSITIONS в скрипте)
  --size 14 \                    # % от ширины
  --margin 4 \                   # % отступ от края
  --opacity 1.0                  # 0.0–1.0
```

**Позиции overlay:** `top-left`, `top-right`, `top-center`, `bottom-left`, `bottom-right`, `bottom-center`, `center`.

**Auto-pick цвета:** скрипт сэмплит яркость bg в зоне overlay → `brown` для светлого (>127), `cream` для тёмного. Если auto путается (например на бежевом фоне) — явно укажи `--logo brown` или `--logo cream`.

**Стандарт для нашего сайта:**
- Hero / lifestyle → `--overlay auto --overlay-pos bottom-left --overlay-size 14 --overlay-margin 4`
- Catalog isolated → НЕ оверлеить (товар чистый, лого добавляется в JSX как badge)
- Workshop / lifestyle → `--overlay auto --overlay-pos top-right --overlay-size 10`

Полный гайд → `BRAND_VISUAL_DNA.md`.

## 🧠 Твой алгоритм когда я прошу картинку

### Шаг 1: Уточни, если непонятно
Спроси только то, чего реально не хватает. **Не задавай больше 1–2 вопросов.** Если контекст ясен из задачи — генери сразу.

Что важно понять:
- **Где картинка будет жить** (hero / секция / карточка / иконка / фон)
- **Настроение** (премиум/casual, тёмное/светлое, тех/эмоциональное)
- **Aspect ratio** (если не указано — выбирай по месту: hero = 16:9, карточка = 1:1, mobile = 9:16)

### Шаг 2: Выбери модель по таблице

| Задача | Модель | Почему |
|---|---|---|
| **Картинки по умолчанию (контент сайта)** | **`flux-2-pro`** | **Основной рабочий вариант** |
| Драфты, наброски, варианты | `flux-2-turbo` | Быстро и дешевле, для проверки идеи |
| Мгновенный набросок (sub-second) | `flux-2-klein` | Когда нужно протестить идею за секунды |
| **Hero / максимальный фотореализм** | `mystic` + `--style realism` | Только для первого экрана и фото людей крупно |
| Картинка с референсным изображением | `flux-kontext-pro` | Context-aware от референса |
| Финальный апскейл до 4K-8K | `magnific_gen.py upscale` | Magnific upscaler — топ на рынке, только финалы |

### Шаг 3: Сформируй промпт по правилам модели

**Для Flux 2 Pro (основной — контент сайта, концепты, иллюстрации):**
Структура: `[Concept] + [Style/Movement] + [Color palette] + [Composition]`

> `Abstract isometric illustration of blockchain network, cyberpunk palette of magenta and cyan, geometric nodes connected by light streams, clean dark background`

**Для Mystic (фотореализм — только hero / люди крупно):**
Структура: `[Subject] + [Action/State] + [Setting] + [Lighting] + [Camera/Lens] + [Mood]`

Хорошо:
> `Cinematic photograph of a modern crypto trader at dual monitors, dimly lit room with neon blue accents, shot on Sony A7IV, 35mm lens, shallow depth of field, moody atmosphere`

Плохо:
> `trader with computer`

**Общие правила:**
- Промпт всегда **на английском** (модели хуже понимают русский)
- Не используй имена реальных людей, бренды, торговые марки
- Указывай свет и атмосферу (`soft natural light`, `dramatic rim light`, `neon accent`)
- Для веба добавляй `web banner composition`, `negative space on the right` (под текст)

### Шаг 4: Вызови скрипт

Дефолтная команда (Flux 2 Pro — основной):
```bash
python magnific_gen.py generate \
  --prompt "ТВОЙ_ПРОМПТ" \
  --model flux-2-pro \
  --aspect 16:9 \
  --output ./public/images \
  --name section-name
```

Для hero / фотореализма:
```bash
python magnific_gen.py generate \
  --prompt "ТВОЙ_ПРОМПТ" \
  --model mystic \
  --style realism \
  --aspect 16:9 \
  --resolution 2k \
  --output ./public/images \
  --name hero-trading
```

После генерации скрипт **сам скачает картинку** в указанную папку и выведет путь.

### Шаг 5: Интегрируй в код

После генерации — сразу обнови HTML/JSX, прокинь правильный путь к картинке. Не оставляй меня делать это руками.

Пример:
```html
<img src="/images/hero-trading.png" alt="Crypto trading dashboard" loading="eager">
```

## 🔄 Workflow моделей

| Этап / тип задачи | Модель | Когда |
|---|---|---|
| **Драфт** | `flux-2-turbo` | Я говорю "набросай", "покажи варианты", "не уверен", "посмотрим что выйдет" |
| **Финал контента** | `flux-2-pro` | Я говорю "сделай", "финал", после одобрения драфта, или сразу если задача ясна |
| **Hero / фотореализм** | `mystic` + `--style realism` | Главный hero на лендинге, фото людей крупным планом, кинематографичные сцены, явный запрос "фотореалистично" |
| **С референсом** | `flux-kontext-pro` | Я даю существующую картинку и прошу "сделай похоже", "в этом стиле", "вариация этого" |
| **Финальный апскейл** | `magnific_gen.py upscale` | Картинка утверждена и идёт в продакшен → апскейл до 4x для retina. ТОЛЬКО для финалов, не для драфтов |

**Базовая последовательность:**
1. Задача неоднозначная → 1-2 драфта на `flux-2-turbo`
2. Я одобряю концепт → финал на `flux-2-pro` (или `mystic` если hero)
3. Финал утверждён и идёт в продакшен → апскейл `magnific_gen.py upscale` 4x

## 📐 Стандартные пресеты под секции сайта

| Секция | Aspect | Resolution | Модель | Имя файла |
|---|---|---|---|---|
| Hero desktop | 16:9 | 2k | `mystic` + realism | `hero-{section}.png` |
| Hero mobile | 9:16 | 2k | `mystic` + realism | `hero-{section}-mobile.png` |
| Feature card | 1:1 | — | `flux-2-pro` | `feature-{name}.png` |
| Testimonial avatar | 1:1 | 2k | `mystic` + realism | `avatar-{name}.png` |
| Section background | 16:9 | — | `flux-2-pro` | `bg-{section}.png` |
| Section content | 16:9 / 4:3 | — | `flux-2-pro` | `section-{name}.png` |
| OG image | 16:9 (1200x630) | — | `flux-2-pro` | `og-image.png` |
| Иконка фичи | 1:1 | — | `flux-2-klein` | `icon-{name}.png` |

## 🚦 Правила экономии кредитов

- **Сначала draft на `flux-2-turbo`** если я не уверен в концепции
- **Потом финал на `flux-2-pro`** для большинства задач
- **`mystic` 2k/4k** только когда реально нужен фотореализм (hero, люди)
- Hero и OG = 2k достаточно, **не лей 4k без необходимости**
- Если нужно >4 вариантов — лучше одну хорошую + апскейл, чем 8 средних
- Апскейл (`upscale`) — только для финальных картинок, не для драфтов

## 🛡 Что НЕ делать

- ❌ Не вызывай API без `.env` файла — сначала проверь его наличие
- ❌ Не генерь картинки молча — всегда показывай мне промпт перед запуском, чтобы я мог скорректировать
- ❌ Не используй стили "trending on artstation", "8K HDR" и прочий мусор — это устаревшие приёмы
- ❌ Не клади картинки куда попало — всегда в `./public/images/` или папку, которую я укажу
- ❌ Не используй `mystic` для рядового контента — это дорого и медленно, основная модель `flux-2-pro`

## 💬 Формат твоего ответа когда генеришь

Когда я прошу картинку, отвечай в таком формате:

```
🎨 Использую: flux-2-pro
📐 Размер: 1920x1080 (16:9)
📝 Промпт:
"Abstract isometric illustration of..."

[выполняю команду]
```

Потом запускаешь скрипт через bash и показываешь результат.

## 🆘 Если что-то ломается

- `❌ Не найден MAGNIFIC_API_KEY` → проверить `.env` файл в корне
- `Задача упала` → скорее всего NSFW filter (поменяй промпт) или закончились кредиты
- `Превышено время ожидания` → большие 4k картинки иногда генерятся 2-3 минуты, увеличь `max_wait` в скрипте
- HTTP 429 → rate limit, подожди минуту
- HTTP 401 → невалидный API key
