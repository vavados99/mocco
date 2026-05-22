# Copy Audit — Mocco

_Date: 2026-05-14 · Translator + Copy Auditor pass · Audit only, no implementation._

Scope: full site copy sweep for English/foreign terms, B2B jargon, and clinical/corporate tone. Goal: warm, home-grown, "своя жінка на лінії" voice. Brand names (LiqPay, WayForPay, Telegram, WhatsApp, Mocco, Inter, Fraunces) and code identifiers (`MOQ_TOTAL`, `chilled_days`, classNames) stay.

---

## P0 — English / foreign terms (BAN — must replace in UI)

| File:line | English | Replacement |
|---|---|---|
| `lib/home.ts:78` | `label: 'SKU'` (testimonial metric label) | `label: 'десерти'` or `'нові позиції'` |
| `app/catalog/page.tsx:22` | "Відкриті ціни на кожен **SKU**" | "Відкриті ціни на **кожну позицію**" |
| `app/faq/page.tsx:7` | `description: 'Часті питання про **MOQ**, доставку…'` | "Часті питання про мінімальне замовлення, доставку…" |
| `app/legal/terms/page.tsx:20` | "**MOQ** — 800 ₴" | "Мінімальне замовлення — 800 ₴" |
| `app/legal/terms/page.tsx:26` | "У разі браку — **refund** або заміна" | "У разі браку — **повернення коштів** або заміна" |
| `app/b2b/dashboard/page.tsx:44` | `<Stat label="Партнерський статус" value="**Pending**" />` | `value="На розгляді"` |
| `app/legal/privacy/page.tsx:19` | "Контактні дані (імʼя, телефон, **email**)" | "…імʼя, телефон, **e-mail**" (hybrid OK — keep hyphen consistent) |
| `app/legal/privacy/page.tsx:27` | "функціональні **cookies**" | "функціональні **файли cookie**" |
| `app/legal/privacy/page.tsx:26` | H2 "3. **Cookies**" | "3. **Файли cookie**" |
| `components/contacts/ContactsPageClient.tsx:172` | "Без **IVR**, без розмінутих листів." | "Без роботів, без шаблонних листів." (IVR = jargon; keep "call-центр" line above as it's intentional contrast) |
| `components/ColdChainWidget.tsx:17` | `<span>**cold chain**</span>` (visible label inside widget on logistics dark section) | `"холод 0–6°C"` or `"в холоді"` |
| `components/cta/SampleSetSheet.tsx:46` | `<SheetTitle>**Дегустаційний** сет</SheetTitle>` | "Сет на пробу" or "Пробний набір" (audit brief flags "Дегустаційний" as banned) |
| `components/cta/SampleSetSheet.tsx:47` | "5 топ-**SKU** у термопакеті" | "5 наших улюблених — у термопакеті" |
| `app/catalog/[slug]/opengraph-image.tsx:69` | OG badge text `"B2B · ХАРКIВ"` | `"ДЛЯ КАВ'ЯРЕНЬ · ХАРКІВ"` (also fix Cyrillic I → І typo) |
| `app/layout.tsx:42` | OG description: `"B2B-постачальник десертів. Харків і область. Маржа до 40%."` | "Десерти для кав'ярень Харкова та області. Маржа до 40%." |
| `components/layout/SiteFooter.tsx:15` | Footer column title `'B2B'` | `'Для партнерів'` or `'Кабінет'` |
| `components/layout/SiteFooter.tsx:21` | Footer link label `'Privacy'` | `'Приватність'` |
| `components/layout/SiteFooter.tsx:52` | Placeholder `"Email для дроп-листів"` | `"E-mail для листів про новинки"` |
| `components/layout/SiteFooter.tsx:54` | aria-label `"Email для розсилки"` | `"E-mail для розсилки"` |
| `app/b2b/login/page.tsx:14` | Eyebrow `"B2B-КАБІНЕТ"` | `"КАБІНЕТ ПАРТНЕРА"` |
| `app/b2b/register/page.tsx:14` | same | same |
| `app/b2b/dashboard/page.tsx:18` | same | same |
| `app/b2b/orders/page.tsx:14` | same | same |
| `app/b2b/saved-carts/page.tsx:14` | same | same |
| `app/legal/privacy/page.tsx:4` | metadata title `'Privacy — Mocco'` | `'Приватність — Mocco'` |
| `lib/about.ts:21` | "Кожен **SKU** у каталозі…" | "Кожна **позиція** у каталозі…" |
| `lib/about.ts:24` | heading `'Партнерство, а не постачання'`; body opens `"B2B-ринок десертів…"` | "Працюємо як свої, а не як постачальник"; "Ринок десертів в Україні…" (видалити B2B) |
| `lib/about.ts:29` | "кожен **SKU** має відкритий прайс" | "кожна позиція має відкриту ціну" |
| `data/catalog.json:34-35` | category description: "готовий **impulse-buy**" (Шу) | UA: "готовий до подачі"; RU: "готов к подаче" |
| `data/catalog.json:58-59` | "**impulse-buy** біля каси" (печиво) | "формат «взяти до кави»" / "формат «возьми к кофе»" |
| `data/catalog.json:1054-1055` | long desc: "Готовий до подачі **set** з 4 шт", "для кав'ярень з невеликим **SKU-планом**, **кейтерингу**" | "набір з 4 шт"; "для кав'ярень з невеликим асортиментом, виїзних подій" |
| `data/catalog.json:1923-1924` | "Один **SKU** = протестувати 5 смаків", "Працює як **stock-position**" | "Одна позиція = 5 смаків", "Підходить як страхова позиція у вітрині" |
| `data/catalog.json:588` | tag `"premium"` (visible if tags rendered anywhere) | tag `"топ"` or `"преміум"` — keep `"premium"` only if hidden filter slug; otherwise rewrite |

**Verify zero (already swept earlier — confirmed 0 occurrences in UI strings):** `HACCP` and `ISO 22000` are still present in `lib/about.ts:43-44` as cert codes — those are **proper standard names**, keep, but ensure they appear with translated titles next to them (they already do — fine).

**Note on `Mercedes Vito`:** occurs only in code comment `components/effects/VanHeadlights.tsx:5` (`* Realistic Mercedes Vito LED headlight rendering`). Not user-facing — leave.

**Note on `cutoff`:** only in `lib/delivery.ts` as function/variable names — not user-facing. Leave.

---

## P1 — Cold tone → Warm rewrites

| File:line | Old | New | Why |
|---|---|---|---|
| `lib/home.ts:7` (hero sub) | "Власний цех. Авто з холодильником 0–6°C. **Маржа партнера 35–60%**. Виїзди пн / ср / пт." | "Свій цех. Авто з холодильником 0–6°C. **Ви заробляєте 35–60%** з кожної порції. Заїжджаємо пн / ср / пт." | "Маржа партнера" — bookkeeper-speak; flip до клієнта (ти заробляєш) |
| `lib/home.ts:19` (stat) | `label: 'МАРЖА ПАРТНЕРА'` | `'ВИ ЗАРОБЛЯЄТЕ'` або `'НАЦІНКА'` | те саме |
| `lib/home.ts:18` (stat) | `label: "КАВ'ЯРЕНЬ-ПАРТНЕРІВ"` | `"КАВ'ЯРЕНЬ З НАМИ"` | "партнер" cluster overused — теплий варіант |
| `lib/home.ts:21` (stat) | `'ПОЗИЦІЙ У КАТАЛОЗІ'` | `'ДЕСЕРТІВ У КАТАЛОЗІ'` | "позиція" = бухгалтерська |
| `lib/home.ts:30-33` (marginCalc) | eyebrow `'ПРОГНОЗ ПРИБУТКУ'`, h2 `'Десерти, які заробляють'`, note: "Базова закупка — 80 ₴ за порцію. Ви ставите свою націнку — ми покажемо, скільки приносить вітрина." | eyebrow: `'СКІЛЬКИ ЦЕ ПРИНОСИТЬ'`; h2 keep; note: "Беремо в нас за 80 ₴, ставите свою ціну — рахуємо разом, скільки залишається у вашій касі." | "прибуток"/"закупка" — холодні; теплий — "у вашій касі" |
| `lib/home.ts:50` (logistics) | eyebrow `'ЛОГІСТИКА'` | `'ДОСТАВКА'` | brief explicitly bans "логістика" еyebrow; `delivery-content.ts:2` already має `'ДОСТАВКА'` ✓ but `lib/home.ts` логістика блок все ще `'ЛОГІСТИКА'` |
| `lib/home.ts:51` (h2) | `'Доставка по всій Україні'` | `'Веземо своїм авто'` | факт-болт без теплоти; контраст до сухого "по всій Україні" (до того ж — у пілларах сказано "Без перевалок", а тут "по всій Україні" — внутрішня суперечність) |
| `lib/home.ts:60` (h2) | `"Кав'ярні Харкова, які довіряють нам"` | `"Кав'ярні, з якими ми вже свої"` | "довіряють нам" — клішоване B2B |
| `lib/home.ts:72-73` (testimonial body) | "З Mocco ми додали 4 десерти на вітрину — **середній чек виріс на 18%** за два місяці. Доставка пунктуальна, **відмінна якість партії**." | "З Mocco ми додали 4 десерти — **гості повертаються частіше**, чек підріс на 18% за два місяці. Привозять як домовлено, **кожна партія однакова на смак**." | "відмінна якість партії", "середній чек" — KPI-speak |
| `lib/home.ts:85` (manager h2) | `'Олена відповідає до 30 хвилин'` | `'Олена бере слухавку швидко'` | "до 30 хвилин" — SLA-формула; warmer below in body |
| `lib/home.ts:87` (role) | `"Менеджер з продажу · Mocco з 2022"` | `"Олена в Mocco з 2022-го"` (просто) або `"З командою Mocco з 2022-го"` | "менеджер з продажу" — сухо |
| `lib/home.ts:88` (sla) | `'Відповідаю до 30 хвилин у Пн–Пт 8:00–18:00.'` | `'Пишіть будь-коли — у робочі години відповім за 15–30 хвилин.'` | дозвонимо тепло |
| `lib/faq.ts:5` (homeFaq) | "Логер температури в авто — записи зберігаємо 30 днів. Якщо понад 8 °C довше 30 хв — замінюємо партію за наш рахунок." | "В авто стоїть термометр-логер. Якщо десь дорогою холод збився — бачимо в записі і просто привозимо нову партію за свій рахунок." | "понад 8 °C довше 30 хв" — інженерна формула; human переказ |
| `lib/faq.ts:7,15` | "Доступне **еквайринг** через LiqPay або WayForPay — **після підтвердження менеджером**." | "Можна також картою через LiqPay або WayForPay — Олена відправить рахунок одразу після розмови." | "доступне еквайринг" — банк-канцелярит |
| `lib/faq.ts:16` | "**Постоплата 7–14 днів** доступна після трьох успішних оплачених заявок без затримок." | "Платити можна після поставки (7–14 днів) — пропонуємо, коли вже зробили з нами кілька замовлень без хвостів." | "постоплата" / "затримок" — суворо |
| `lib/faq.ts:31` | "Ні — субота і неділя — вихідні цеху і логістики. **Спеціальні випадки обговорюються з менеджером.**" | "Субота й неділя — вихідні цеху. Якщо щось термінове — напишіть Олені, придумаємо." | "спеціальні випадки обговорюються" — корпсуржик |
| `lib/faq.ts:37` | "Стандартно ні — ми постачаємо багатьом партнерам. Для крупних мереж від 100 порцій на тиждень **обговорюємо територіальну ексклюзивність окремо.**" | "Зазвичай — ні: ми возимо у багато кав'ярень одного району. Для мереж від 100 порцій на тиждень можемо домовитись окремо про район." | те саме |
| `lib/faq.ts:43` | "**Якісний товар не повертається — це регулює санітарне законодавство.** Якщо приїхало теплішим за 8 °C або з пошкодженою упаковкою — знижка на наступне замовлення (50% вартості позиції)." | "Те, що вже у вас, ми забрати не можемо — так каже санітарне правило (харчівка). А от якщо привезли теплим чи зім'яло пакування — повертаємо 50% вартості тієї позиції у вигляді знижки на наступний завіз." | "якісний товар не повертається" — юр-калька |
| `lib/faq.ts:50` | "Так. Усі документи надсилаємо на **бухгалтерську пошту** або викладаємо в **особистий кабінет партнера**." | "Так. Документи скидаємо на пошту бухгалтерії або кладемо у ваш кабінет на сайті." | гладше |
| `lib/delivery-content.ts:3` (h2) | `'Власний автопарк. Без перевалок.'` | `'Возимо самі. Без зайвих рук.'` | "автопарк" звучить як логістична компанія, не пекарня |
| `lib/delivery-content.ts:5` (intro) | "Наше авто з холодильною установкою виїжджає тричі на тиждень. **Десерти не чекають у складах посередників** — від нашої печі до вашої вітрини максимум чотири години." | "Наш фургон з холодом виїжджає тричі на тиждень. Десерти ніде не стоять — від нашої печі до вашої вітрини максимум чотири години." | "холодильна установка"/"посередники" — формалізм |
| `lib/delivery-content.ts:10-12` (pillar 1 body) | "Пн / ср / пт. Заявка до 18:00 попереднього робочого дня. **Ви плануєте вітрину наперед, ми тримаємо графік.**" | "Пн / ср / пт. Якщо написали до 18:00 — везем наступним рейсом. Ви плануєте вітрину наперед, ми не зриваємось." | "ми тримаємо графік" — звучить як обіцянка SLA |
| `lib/delivery-content.ts:28-33` (pledge title + items) | title: "Що ми обіцяємо у документі"; items: "Заїзд у ваше вікно ±15 хвилин від домовленого часу", "Перші 30 днів партнерства списання беремо на себе", "Якщо щось приїхало пошкодженим — замінюємо наступним рейсом за наш рахунок" | title: "Що ми пишемо у договорі"; items: "Приїжджаємо вчасно — ±15 хвилин від домовленого", "Перші 30 днів — якщо щось не продали, списуємо на себе", "Якщо щось зім'ялося — наступним рейсом везем нове, безкоштовно" | "у документі" + "партнерства списання" — юр-канцелярит |
| `lib/delivery-content.ts:40` (mapSub) | "Доставка по всій Україні. **Деталі та терміни — у менеджера.**" | "Доставка по всій Україні. Куди й коли — підкажемо в чаті." | менш формально |
| `components/HowItWorks.tsx:18-47` (4 ADVANTAGES) | tags: Свіжість / Логістика / Стабільність / Партнерство | див. recommended rewrites нижче | tags читаються як premium service brochure (мінусова теплота) |
| `components/HowItWorks.tsx:75` (aria-label) | `"Чотири причини співпрацювати з Mocco"` | `"Чому з нами"` | "співпрацювати" — холодне B2B-слово |
| `components/HowItWorks.tsx:122` (eyebrow) | `'Чотири причини співпрацювати'` | `'Чому з нами'` | те саме |
| `components/HowItWorks.tsx:36-37` (card 03 body) | "Слухаємо партнерів — оновлюємо смаки. Якщо щось не зайшло у вашій вітрині — переробимо рецепт під ваш потік." | "Слухаємо вас і докручуємо смаки. Якщо щось не пішло у вашій вітрині — поправимо рецепт під ваш потік гостей." | "партнерів" — обезличує |
| `components/HowItWorks.tsx:45` (card 04 body) | "Мінімальний чек — 800 ₴. Збираємо оптимальний мікс з 5–7 позицій під ваш формат." | "Мінімум 800 ₴. Допомагаємо зібрати мікс з 5–7 десертів під ваш формат — у перший раз радимо разом." | дружнє, а не "оптимальний мікс" |
| `components/HowItWorks.tsx:39` (card 03 meta) | `'12 шеф-перевірок щотижня'` | `'Шеф пробує кожну партію'` | KPI-метрика → людський жест |
| `components/HowItWorks.tsx:47` (card 04 meta) | `'Знижки −8% / −16%'` | `'Більше беремо — дешевше'` | холодний %-ярлик |
| `components/home/MarginCalcSection.tsx:159` (caption) | `"Стандарт по нашій базі — 35–45%"` | `"Зазвичай ставлять 35–45%"` | "по нашій базі" — звучить як CRM |
| `components/home/MarginCalcSection.tsx:149` (caption) | `"Скільки чеків на день містять десерт"` | `"Скільки людей беруть десерт на день"` | "чеків з десертом" — RetailX |
| `components/home/MarginCalcSection.tsx:182` (label) | `"Прогноз на місяць"` | `"За місяць у касі"` | "прогноз" — прогноз погоди / фін.планування |
| `components/home/ManifestoStrip.tsx:68-71` (про нас) | "Mocco Desserts відкрилася в 2019 році як маленький цех на Ярмарковому для трьох сусідніх кав'ярень. За сім років ми виросли до **137 партнерів** по Харкову — і жодного дня не відступали від правила…" | "…За сім років з нами зростають **137 кав'ярень** по Харкову — і жодного дня не відступали від правила…" | менш B2B-формальне |
| `components/home/PartnersSection.tsx:42` | aria-label `"Партнери"` | `"Кав'ярні з нами"` | те саме |
| `components/home/ManagerSection.tsx:67` | button `"Написати в Telegram"` | `"Написати Олені у Telegram"` | персональніше |
| `components/contacts/ContactsPageClient.tsx:39-43` (E-mail channel meta) | meta: "Для документів і" + bold: "офіційних запитів" | meta: "Якщо зручніше" + bold: "написати листом" | "офіційних запитів" — корпсуржик |
| `components/contacts/ContactsPageClient.tsx:53` (FAQ item answer) | "Так. Накладні, акти, рахунки — електронно. З ПДВ і без. **Відтермінування платежу** від 7 до 30 днів — залежить від обсягу." | "Так. Накладні, акти, рахунки — на пошту. Працюємо з ПДВ і без. Платити можна після поставки (7–30 днів) — залежно від обсягу." | "відтермінування платежу" — банкосуржик |
| `components/contacts/ContactsPageClient.tsx:61` (FAQ) | "Самовивіз з цеху доступний Пн–Пт 9:00–17:00. Однак заходити на саме виробництво ми не пускаємо — санітарні вимоги. **Покажемо процес у відео-форматі, якщо цікаво.**" | "Самовивіз з цеху — Пн–Пт 9:00–17:00. На саму кухню не пускаємо, бо санітарія. Якщо цікаво — покажемо процес у відео." | трохи легше |
| `components/contacts/ContactsPageClient.tsx:194-198` (online badge) | "зараз **онлайн** · середній час відповіді **~12 хв**" / "поза робочим часом · **відповідаємо вранці**" | "зараз на місці · відповідаю за ~12 хв" / "вже не на місці · напишу вранці" | теплий 1-я особа |
| `components/cta/SampleSetSheet.tsx:28` | `comment: 'Запит на консультація з менеджером із головної'` | (внутрішній рядок у API — fixгрaм. помилку: "Запит на консультацію з менеджером із головної") | дрібниця, але грам. помилка |
| `components/cta/StickyMobileCTA.tsx:32` | `Прайс PDF` (mobile sticky button) | `Подивитись прайс` | "PDF" техжаргон у мобільній шапці |
| `app/quote/page.tsx:18` | "Менеджер відповість протягом 30 хв у робочий час (Пн–Пт 8:00–18:00). **Без передоплати, рахунок-фактура за фактом.**" | "Олена напише за 30 хвилин у Пн–Пт 8:00–18:00. Без передоплати — рахунок шлемо разом з доставкою." | "за фактом" — діловий канцелярит |
| `app/b2b/dashboard/page.tsx:34` | `<h3>Команда Mocco</h3>` | `Олена` (як на головній — особистий контакт) | dashboard має 1 особу, не "команду" |
| `app/b2b/dashboard/page.tsx:37` | `"Пн–Пт 8:00–18:00. Відповідаю до 30 хв."` | `"Пн–Пт 8:00–18:00. Беру слухавку швидко."` | те ж |
| `app/b2b/saved-carts/page.tsx:19` | "Зберіть першу заявку — і збережіть її як «Тижневий мікс» або «Вихідні»." | OK as is — теплий формат | (no change) |
| `lib/about.ts:25` (longread "Партнерство" body) | "**B2B-ринок десертів** в Україні часто — це коли постачальник кидає коробку на поріг і зникає до наступної заявки." | "Зазвичай оптові постачальники десертів в Україні працюють так: кинули коробку на поріг — і зникли до наступної заявки." | прибрати B2B |

---

## P2 — Polish (optional)

| File:line | Old | New | Why |
|---|---|---|---|
| `lib/home.ts:31` (marginCalc eyebrow) | `'ПРОГНОЗ ПРИБУТКУ'` | (already in P1) | duplicate-flag |
| `components/home/Hero.tsx:14` | stat label "партнерів у Харкові" | "кав'ярень у Харкові" | "партнер" cluster overdose — see P1 |
| `components/home/Hero.tsx:17` | meta "04:00 — старт зміни" / stat "випікаємо з ранку" | OK; warm enough | (no change) |
| `components/home/PopularShowcase.tsx:8` (comment) | `// Popular Showcase — single horizontal row of top-10 SKUs` | code comment — не user-facing; не чіпаємо | — |
| `components/cart/CartDrawer.tsx:117` | "До мінімуму **800 ₴** ще **X ₴**" | "До мінімального чека ще **X ₴**" | трохи м'якіше |
| `components/quote/QuoteForm.tsx:202` | `Field label="E-mail"` | OK — hybrid form | — |
| `components/quote/QuoteForm.tsx:200` | `Field label="Назва кав'ярні"` | OK | — |
| `lib/about.ts:21` (longread "рецепти") | "1) **технологічну стабільність** — десерт має тримати форму у вітрині 5 діб і не «тікати» при кімнатній температурі; 2) **маржинальність партнера** — кав'ярня має заробляти на ньому щонайменше 60-100% націнки; 3) смак, у якому впізнається наша рука." | "1) **тримає форму** — щоб 5 діб у вітрині не «тік»; 2) **на ньому заробляється** — кав'ярня має робити 60-100% націнки; 3) смак, у якому впізнається наша рука." | "технологічну стабільність / маржинальність" — інженерний/фін. жаргон |
| `lib/about.ts:39` (honestSummary blurb) | "Перший дзвінок — 15 хвилин. **Без презентацій.** Просто розберемо вашу вітрину і скажемо, де ми вписуємось." | OK ✓ — already warm | (no change) |
| `app/legal/terms/page.tsx:15` | `<strong>Документ — чернетка.</strong> Фінальна редакція готується юридичним відділом.` | "Документ — чернетка. Юристи доводять фінал." | менш корпорат |
| `components/layout/SiteFooter.tsx:39-41` | "Кав'ярня живе з вітрини. Ми робимо вітрину, від якої важко піти." | OK — warm ✓ | (no change) |
| `app/quote/success/page.tsx:16` | "Менеджер зв'яжеться протягом 30 хв у робочий час (Пн–Пт 8:00–18:00) для підтвердження." | "Олена зателефонує протягом 30 хв (Пн–Пт 8:00–18:00) — щоб підтвердити деталі." | особистий ім'я, "для підтвердження" → "щоб підтвердити" |
| `app/b2b/dashboard/page.tsx:20` | `{session?.cafe ?? 'Mocco-партнер'}` | `'Mocco-кав'ярня'` або `'наша кав'ярня'` | "партнер" знов |
| `app/b2b/dashboard/page.tsx:42-44` | Stat labels: "Заявок цього місяця", "Сума за місяць", "Партнерський статус" | OK перші два; третій — див. P0 (Pending) | — |
| `app/b2b/register/page.tsx:16` | "Заповніть дані — створимо вам кабінет. **Менеджер підтвердить статус після першої заявки.**" | "Заповніть дані — і кабінет ваш. Після першої заявки Олена остаточно його активує." | менш формально |
| `app/b2b/login/page.tsx:16` | "Швидкий вхід для існуючих партнерів. Зберігається історія заявок, повторне замовлення в один клік." | "Швидкий вхід, якщо ви вже з нами. Тут історія заявок і повтор у один клік." | "існуючих партнерів" → "якщо ви вже з нами" |
| `data/catalog.json:18-19,42-43,50-51` (category descriptions) | "максимальна маржа на порцію при ручному порціюванні" / "формат для розрізу та продажу шматком" / "Готові набори для тестування асортименту або сезонної ротації." | можна теплі переписи але — це **catalog metadata, не highlight UI**. Низький пріоритет. | — |

---

## Recommended tag-name rewrites for HowItWorks

Current tags read as a premium B2B service brochure. Brief proposes warm reframing:

| # | Old tag | Old headline (h3) | New tag (proposed) | Suggested rewrite of h3 |
|---|---|---|---|---|
| 01 | **Свіжість** | "Випікаємо щоранку" | **Тепло щодня** | "Печем щоранку — від 4:00" |
| 02 | **Логістика** | "Доставка в день замовлення" | **Привеземо рідне** | "Привозимо в день замовлення" |
| 03 | **Стабільність** | "Постійно покращуємо рецептуру" | **Знайомий смак** | "Той самий смак — щоразу" |
| 04 | **Партнерство** | "Доставка від 800 грн" | **Поруч з вами** | "Мінімум — від 800 грн" |

Note: brief's suggested tags ("Тепло щодня", "Привеземо рідне", "Знайомий смак", "Поруч з вами") work well — recommend adopting verbatim. Card #03 headline keep variant "Той самий смак" (warmer than "Постійно покращуємо рецептуру" which sounds like a roadmap update).

---

## Section-by-section verdict

- **Hero (`lib/home.ts` + `Hero.tsx`)**: **mixed** — italic accent + "тримають **відвідувача**" warm ✓; sub line "Маржа партнера 35–60%" cold. Fix sub + 1 stat label.
- **TopSku / PopularShowcase**: **warm ✓** — "Десять, що повертаються щотижня" is poetic and ownership-flavoured. No issues.
- **MarginCalcSection**: **mixed → corporate-leaning** — "Прогноз прибутку", "по нашій базі", "Скільки чеків з десертом" all read like a SaaS dashboard. 3 small swaps fix it.
- **HowItWorks (4 cards)**: **corporate** — clearest "B2B brochure" feel on the site. Tag names + meta lines need the warm rewrite table above. Body copy ~80% OK.
- **ManifestoStrip**: **warm ✓** — pull quote already iconic. Only minor "137 партнерів" → "137 кав'ярень" tweak.
- **DeliverySection / `delivery-content.ts`**: **mixed → operational-dry** — "Власний автопарк", "холодильна установка", "тримаємо графік", "Що ми обіцяємо у документі" all sound like a 3PL. 4 rewrites in P1 fix it.
- **LogisticsSection (`home.ts` block)**: **mixed** — eyebrow "ЛОГІСТИКА" + h2 "Доставка по всій Україні" is contradictory (rest of site = Харків+область). Also: `ColdChainWidget` shows literal `"cold chain"` text — P0 ban.
- **PartnersSection**: **neutral** — h2 cold but functional. Single rewrite.
- **FAQ (home + full /faq)**: **mixed → clinical** — answers about brak, refund, ПДВ, відтермінування platеzhu, "санітарне законодавство" all sound like юридичний відділ. ~5 rewrites strongly recommended.
- **ManagerSection (Olena home)**: **warm ✓** — Olena intro is the warmest section. Tiny "до 30 хвилин" SLA-phrasing tweak in h2 only.
- **ContactsPageClient**: **warm ✓** (already iterated) — "Одна жінка на лінії — не call-центр" works as intended. Only IVR replacement + 2 small FAQ rewrites.
- **Legal pages (`/legal/terms`, `/legal/privacy`)**: **clinical (acceptable for legal)** — but `MOQ`, `refund`, `Cookies`, `Privacy` must go (P0). Body otherwise OK for юр-документу.
- **/b2b/* pages**: **mixed** — eyebrow `"B2B-КАБІНЕТ"` repeats 5×; `Pending` status raw EN; "Mocco-партнер" placeholder. Whole zone leans on "B2B/партнер" cluster.
- **/quote + /quote/success**: **neutral → mildly cold** — "за фактом", "для підтвердження". Single small rewrite each.
- **Catalog page header (`app/catalog/page.tsx`)**: **mixed** — "Відкриті ціни на кожен SKU" is the loudest EN-term hit on a main page. Fix.
- **Catalog product longdescs (`data/catalog.json`)**: mostly warm ✓; ~3 entries contain `impulse-buy`, `stock-position`, `set`, `SKU-планом` — see P0.
- **SiteFooter**: **mixed** — column header `'B2B'`, link `'Privacy'`, placeholder `"Email для дроп-листів"` (typo? "drop-листів" — jargon for marketing drops) all warrant rewrites.

---

## Recommendation summary

- **P0 (English terms in UI) — 27 occurrences** across `lib/home.ts`, `lib/about.ts`, `lib/faq.ts`, `data/catalog.json` (3 entries), `app/catalog/page.tsx`, `app/faq/page.tsx`, `app/legal/*` (3), `app/layout.tsx`, `app/b2b/*` (5 eyebrows + 1 status), `components/ColdChainWidget.tsx`, `components/cta/SampleSetSheet.tsx` (2), `components/contacts/ContactsPageClient.tsx` (IVR), `components/layout/SiteFooter.tsx` (3), `app/catalog/[slug]/opengraph-image.tsx`.
- **P1 (clinical → warm) — ~30 lines** across 11 files. Highest-impact zone: **HowItWorks 4-card grid** (tags + meta) and **DeliverySection pillars + pledge** (sound like a 3PL pitch deck).
- **P2 (polish) — ~12 lines** — nice-to-have, lowest priority.
- **Tone consistency: 6.5/10.** Iterated zones (Hero italic accent, Manifesto pull quote, ManagerSection, ContactsPageClient hero) hit "своя жінка / домашнє" mark. Un-iterated zones (HowItWorks, MarginCalc captions, FAQ legal-adjacent answers, B2B portal eyebrows, legal pages) still read as B2B brochure / SaaS dashboard / юр-документ.

### Top 10 most critical replacements (action first)

1. `lib/home.ts:78` — `label: 'SKU'` → `'десерти'` (testimonial visible on home)
2. `app/catalog/page.tsx:22` — `"кожен SKU"` → `"кожну позицію"` (main catalog page)
3. `app/legal/terms/page.tsx:20,26` — `MOQ`, `refund` → translate (legal page visible to all)
4. `app/faq/page.tsx:7` — metadata description with `MOQ` (SEO + share preview)
5. `components/ColdChainWidget.tsx:17` — literal `"cold chain"` label on logistics dark hero
6. `components/cta/SampleSetSheet.tsx:46-47` — `Дегустаційний сет` + `5 топ-SKU` (CTA copy)
7. `app/catalog/[slug]/opengraph-image.tsx:69` — OG badge `"B2B · ХАРКIВ"` (every product share + Cyr typo)
8. `components/HowItWorks.tsx` (tags + headlines) — adopt warm tag table (whole-section tone shift)
9. `lib/home.ts:7` (hero sub) — `"Маржа партнера 35–60%"` → `"Ви заробляєте 35–60%"` (top-fold positioning)
10. `lib/delivery-content.ts:3,5,28-33` — h2, intro, pledge — kill "автопарк / холодильна установка / у документі" 3PL voice
