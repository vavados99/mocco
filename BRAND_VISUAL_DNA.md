# Mocco Desserts — Brand Visual DNA

> **Цей файл — обов'язковий контекст для будь-якої генерації картинки.**
> Перед запуском `magnific_gen.py` Claude читає цей файл і інжектує релевантні DNA-блоки в prompt + (для flux-kontext-pro / mystic structure_reference) додає `--reference` на потрібні файли.

## 🎨 Палітра

| Token | HEX | Use |
|---|---|---|
| Mocha (ink, logo) | `#2A1D14` / `#5B3A1F` | Logo, headings, primary text |
| Espresso | `#1A1109` | Dark sections, footer |
| Cocoa | `#3D2B1E` | Mid-dark surfaces |
| Cream | `#F6F0E6` | Main background |
| Sand | `#EBE0CC` | Section dividers, secondary bg |
| Paper | `#FAF6EE` | FAQ cards, light surfaces |
| Linen | `#F0E8D8` | Subtle accents |
| Porcelain | `#FFFFFF` | Product photo background |
| **Accent caramel** | `#B8814B` | CTA, dot, eyebrow, badges |
| Caramel dark | `#A0703F` | Hover state |
| Raspberry (single accent) | `#C33B1F` | Red-velvet trifle only — rare, fruit-accent only |

**Promt language:** `palette of warm cream (#F6F0E6), espresso-mocha brown (#2A1D14), caramel amber (#B8814B), single raspberry accent (#C33B1F)`

## 🏷 Logo — MANDATORY REFERENCE

### Файли логотипу
- `public/images/brand/mocco-logo-brown.png` — на cream/sand/paper bg
- `public/images/brand/mocco-logo-cream.png` — на mocha/espresso/cocoa bg

### Стиль
- Круглий рамка з тонкою лінією, hand-lettered script "Mocco Desserts"
- Subtitle "кондитерська майстерня"
- Малий coffee-bean орнамент згори
- Single ink color: warm cocoa brown (`#5B3A1F` на світлому, `#F6F0E6` на темному)

### 🔴 ОБОВ'ЯЗКОВЕ ПРАВИЛО для КОЖНОЇ генерації

**1. Логотип ЗАВЖДИ передається як reference у виклик скрипта:**

```bash
# Mystic (hero / фото / lifestyle):
--style-ref ./public/images/brand/mocco-logo-brown.png

# Flux-kontext-pro (з продукт-референсом):
# логотип як другий reference неможливо — передаємо тільки prompt-описом
# (модель приймає 1 reference_image)
```

Це гарантує, що згенерована картинка візьме палітру + tone-of-voice бренду
(warm cocoa-brown ink, hand-lettered feel, artisan-bakery vibe).

**2. Логотип НІКОЛИ не генерується через AI:**
- AI завжди пише текст з помилками ("Mocco" → "Mucko", "Meson Desserts")
- Якщо в сцені має бути видно логотип (наприклад наліпка на стакані, вивіска кав'ярні) → **залишаємо це місце пустим або blurred**, а PNG-логотип накладаємо постпроцесом через CSS/JSX overlay або через graphic editor

**3. У prompt завжди додавати захист від text-rendering:**
```
absolutely NO text on any surface, NO menu boards, NO signage with letters,
NO chalkboards, NO printed words anywhere in the frame, NO brand names,
keep all stickers and labels completely blank (real logo will be overlaid in post-production)
```

**4. Окремий випадок — наліпка на стакані Mocco:**
- Промт описує: "small round dark sticker on each cup, blank or solid black (logo overlaid in post)"
- Після генерації — додаємо чорну круглу наліпку з логотипом через Next.js Image overlay або в Figma/Photoshop

## 📦 Реальний продукт (КРИТИЧНО)

Mocco — **B2B оптовий постачальник заморожених десертів** для кав'ярень.
Кафе купують у Mocco, розморожують порційно, ставлять на свою вітрину, продають як свій продукт.

### Як виглядає реальний десерт Mocco:

**Трайфли (chzkeik-mokko, chervonii-oksamit, tramsu, snkers-traifl, solona-karamel-traifl, etc):**
- **Прозорий пластиковий стакан** циліндричної форми (~10 см висоти, ~9 см діаметр)
- **Купольна прозора кришка** (snap-on dome lid)
- **Біла пластикова ложка** видна під кришкою
- **Кругла чорна наліпка на стакані** — логотип "Mocco Desserts" cream-кольором на чорному (~5-6 см діаметр)
- Видимі шари десерту крізь прозорий стакан: крем / бісквіт / соус / крихта
- Wholesale takeaway estetika — не fine-dining

**Цілі чізкейки (chzkeik-fistashka, chzkeik-nyu-york, shokoladnyi, chzkeik-snkers whole, chzkeik-solona-karamel whole):**
- Круглі torte ~22 см діаметр, висота ~5 см
- Шматки 1/8 — клиновидної форми
- Темно-шоколадна пісочна основа (Шоколадний / Снікерс) АБО світло-золотиста пісочна (Нью-Йорк, Солона карамель)
- Топінг чітко видно: фісташковий зелений шар, карамель з арахісом, зигзаг карамелі з краплями, ягоди

**Печиво / шу / тістечка:**
- В крафтовому пакеті 4-8 шт
- Окрім — на дерев'яній дошці

### Catalog-стиль фото (як на сайті):
- Pure white background (`#FFFFFF`)
- 3/4 elevated angle (для шматків)
- Frontal-slight-top для трайфлів у стакані
- No shadow / very soft shadow
- Soft diffused light
- Sharp focus end-to-end (NOT shallow DOF for catalog)

## 📐 Композиційні правила

| Сцена | Опис | Reference files |
|---|---|---|
| **Hero / cafe vitrina** | Реальна кав'ярня-партнер: дерев'яна стійка + скляна вітрина з трайфлами Mocco у пластикових стаканах із наліпками. Subway tile / brick wall. Бариста сильно blurred. Велика арочна вітрина з вуличним bokeh. Тепле pendant-світло. | `public/brand/cafe-warm-barista.jpg` (структура), `public/images/products/*/01.jpg` (продукт) |
| **Catalog isolated** | Pure white bg, 3/4 angle, no shadows, sharp focus | `public/images/products/chzkeik-fistashka/00-whole.jpg` |
| **Plated open** | Один шматок або один трайфл (з наліпкою!), білий невеликий керамічний посуд або pure white, м'який shadow | `public/images/products/chzkeik-snkers/01.jpg` |
| **Manufacturing/workshop** | Цех з нержавіючою сталлю, пекар у білому форменому одязі, замішування / випічка / шок-заморозка −18°C | (немає в репо — generate from scratch) |
| **Delivery** | Брендований мікроавтобус, ранкове освітлення, передача коробок водієм | `public/images/delivery/van.png` |

## 💡 Світло та атмосфера

- **Always:** warm natural side-light (golden hour through window — east/west) АБО soft north-light diffused
- **Never:** harsh studio strobe, cold white LED, blue cast
- Hero / lifestyle: cinematic shallow DOF, f/1.4-f/2.0, soft creamy bokeh
- Catalog: hard light from one side, fill from opposite, no DOF blur (everything sharp)
- Workshop scenes: soft window-light from left, slight haze for warmth, golden tones
- Mood: артезанальний, премʼєрний, але теплий — не cold-industrial, не "instagram-glossy"

## 🎯 Камера / лінза (для prompt)

- Hero / lifestyle: `Sony A7IV, 50mm f/1.4, shallow DOF, 35mm film aesthetic, subtle grain`
- Detail / macro продукта: `Canon R5, 100mm macro f/2.8, side-lit, soft shadow`
- Workshop / wide: `Fuji X-T5, 23mm f/2.0, environmental portrait, ambient light`

## 🚫 Що НЕ робити

- ❌ Не генерувати десерт як plated в гончарному посуді fine-dining з льняними серветками — Mocco це **wholesale takeaway**, не Michelin
- ❌ Не використовувати walnut/marble luxury counters як основну сцену — кав'ярні-партнери = subway tile + дерев'яні стійки + скляні вітрини
- ❌ Не додавати brand-name-tag тексту на згенерованому фото (AI пише з помилками) — наліпку додаємо постпроцесом або через overlay
- ❌ Не генерувати облич у high-detail без mystic+realism — Flux дає uncanny valley
- ❌ Не використовувати neon / cyberpunk / fantasy / artstation — Mocco це натуральний продукт + ремесло
- ❌ Не показувати десерти без логотипу Mocco у hero/B2B-контексті — це наш main selling point

## 📋 Промпт-шаблони

### Hero (cafe vitrina з продуктом):
```
Editorial photography of a real coffee shop interior partnered with Mocco Desserts,
medium-wide shot of a wooden bar counter with a clean glass pastry display case in foreground,
inside display: 6-8 transparent plastic dome-lidded takeaway cups (~10cm tall) arranged in rows,
each cup with a visible round black branded sticker on its side and white plastic spoon under dome,
desserts visible through plastic walls — layered cream and red-velvet, tiramisu with cocoa-dusted top,
salted caramel with cream layers, mokko with espresso cream — clear consumer takeaway style not fine-dining;
beside display one open white ceramic small plate with single trifle and one cheesecake slice as a tasting sample;
background slightly out of focus: white subway tile wall with reclaimed wood shelving holding coffee equipment,
soft silhouette of a barista in apron behind espresso machine, large arched window casting late-afternoon golden side-light,
warm pendant lamp glow, hint of street scene in distant bokeh through the window,
palette of warm cream, cocoa-mocha brown, caramel amber, single raspberry-red accent only on red-velvet trifle,
shot on Sony A7IV, 35mm lens, f/2.8, shallow DOF, 35mm film aesthetic, subtle grain,
Bon Appetit editorial mood, low-saturation premium cinematic, negative space along lower edge for label overlay
```

### Catalog isolated (одиничний продукт):
```
Studio catalog photography, single [PRODUCT_DESCRIPTION], pure white seamless background,
3/4 elevated angle, soft diffused north-light from upper-left, no harsh shadow,
sharp focus end-to-end, neutral color balance, no props, no garnish
```

### Workshop (цех Mocco):
```
Documentary photography of an artisan pastry workshop interior in Eastern Europe,
medium shot of a baker in clean white uniform and cap working at a stainless steel counter,
piping cream into transparent plastic takeaway cups arranged in rows,
soft window-light from the left, warm pendant lamps above, stainless steel and tile surfaces,
visible mixers and pastry equipment in background slightly out of focus,
palette of warm cream, soft steel grey, mocha-brown, golden hour ambient,
shot on Fuji X-T5, 23mm f/2, environmental portrait, subtle film grain,
National Geographic editorial mood, no logos visible on signage (added in post)
```

### Plated tasting (premium serve):
```
Close-up product photography, one [PRODUCT] in original transparent plastic dome cup with round black Mocco sticker,
beside it on small white ceramic plate one slice of [SLICE_PRODUCT] showing internal layers,
single fresh berry/garnish on the plate, polished light walnut tray underneath, cream linen runner edge visible,
side-lit golden-hour window light, shallow DOF, food editorial mood
```

## 🔄 Workflow з reference images

**ОБОВ'ЯЗКОВО:** кожен виклик `mystic` має `--style-ref` логотипу Mocco (`mocco-logo-brown.png` для світлих сцен / `mocco-logo-cream.png` для темних).

1. **Flux-kontext-pro з --reference:**
   - Дати 1 файл референсу через `--reference path/to/file.jpg`
   - Модель захопить структуру + стиль + конкретний продукт
   - Кращий вибір якщо хочемо "переробити це саме фото в нову сцену"
   - ⚠ Логотип передати неможливо (1 reference на виклик) — описати prompt-ом

2. **Mystic + --style-ref + --structure-ref:**
   - `--style-ref` — палітра + освітлення + texture · **завжди = логотип Mocco**
   - `--structure-ref` — композиція + поза + рамка · опціонально (зверни увагу: aspect ratio result = aspect ratio structure-ref!)
   - Кращий вибір для hero, lifestyle, workshop
   - Якщо потрібно ДВА style-refs (логотип + сцена-настроєння) — Mystic приймає лише 1, тому беремо логотип, а сцену описуємо детально в prompt

3. **Без reference (текст):**
   - Я Read-аю 3-5 файлів перед генерацією, описую конкретику текстом
   - Швидко, працює з будь-якою моделлю
   - Для нової сцени що відрізняється від існуючих фото
   - Навіть тут — згадую логотип у prompt: "warm cocoa-brown ink palette matching the Mocco Desserts hand-lettered logo aesthetic"

### Стандартний шаблон виклику (запам'ятати)

```bash
# Hero / lifestyle / workshop / lifestyle product (Mystic):
python magnific_gen.py generate \
  --prompt "..." \
  --model mystic \
  --style realism \
  --aspect 16:9 \
  --resolution 2k \
  --style-ref ./public/images/brand/mocco-logo-brown.png \
  --output ./public/generated \
  --name <name>

# Для темних сцен (espresso/mocha bg) — cream-логотип:
  --style-ref ./public/images/brand/mocco-logo-cream.png

# Драфти / контент-картинки (Flux-2 Pro, без reference):
python magnific_gen.py generate \
  --prompt "...warm cocoa-brown ink palette matching Mocco Desserts artisan-bakery aesthetic..." \
  --model flux-2-pro \
  --aspect 16:9 \
  --output ./public/generated \
  --name <name>

# Варіація реального продукту (Flux-Kontext-Pro):
python magnific_gen.py generate \
  --prompt "...same product in a new cafe display scene..." \
  --model flux-kontext-pro \
  --aspect 16:9 \
  --reference ./public/images/products/chzkeik-fistashka/00-whole.jpg \
  --output ./public/generated \
  --name <name>
```
