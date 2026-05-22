# Mocco Internal Site Audit — 2026-05-12

Read-only audit of `C:\Users\user\7\mocco\site` Next.js codebase. No code modified.
Live preview: https://site-seven-mocha-17.vercel.app

---

## Page Inventory

### `/` home (`app/page.tsx`)
**Sections (11):** SiteHeader · Hero · HowItWorks · ProductionTicker · ManifestoStrip · MarginCalcSection · TopSkuGrid · DeliverySection · PartnersSection · NextDrop · FAQ · ManagerSection · SiteFooter · StickyMobileCTA
**State:** Renders fully. Most sections are real, polished editorial. `NextDrop` returns `null` because `lib/nextDrop.ts` ships an empty array — section invisible.
**Gaps:**
- Hero stat "137 партнерів у Харкові" is **unverified marketing claim** — only 8 stock placeholder names in `lib/home.ts` (`Brewberry`, `Cup of Joe`, `Slow Coffee`, `Daily Grind`, `Beans & Co`…), all `logoSrc: null`, no real logos.
- Hero says "16 позицій у каталозі", `/catalog` H1 says "Усі 17 позицій", `TopSkuGrid` CTA says "Усі 17 позицій →" — **inconsistent SKU count** (catalog data has 17).
- Single testimonial "Ольга Левченко, Daily Grind" with `photoSrc: null` — looks invented.
- `NextDrop` empty — no upcoming-drop content even though section is wired.
- Header CTA labelled "Прайс PDF" but routes to `/quote` — **no actual PDF**.
**CTA hierarchy:** Primary = `Каталог` (Hero ink button + header link). Secondary = `Дегустація` (anchor to `#manager`). Sticky mobile CTA + Quote ("Прайс PDF") in header. Hierarchy is clear but the PDF promise is a lie.

### `/catalog` (`app/catalog/page.tsx` → `CatalogClient`)
**Sections (5):** Header · Title block · Sidebar filters (category, price, shelf-life, fresh-only toggle) · CategoryPills · Sort dropdown (popularity/price/margin/new) · Cart button · SKU grid (SkuCardV2) · CartDrawer
**State:** Works end-to-end. Real data from `data/catalog.json`. Add-to-cart pops drawer.
**Gaps:**
- **No allergen filter**, no ingredient filter, no vegetarian/non-GMO filter — only category/price/shelf — even though product data carries `allergens` and `non_gmo`.
- No persistent URL state (filters lost on reload).
- No empty-category illustration, just "Нічого не знайшли".
**CTA hierarchy:** Primary = "Додати в кошик" on each card. Secondary = open cart. Clear.

### `/catalog/[slug]` (e.g. `chzkeik-mokko-traifl`)
**Sections (7):** Breadcrumb · Image gallery (4 thumbs) · Title/tagline · Variant pills · Price card with MOQ/shelf-life chilled/frozen/temperature · Margin calculator (retail input → %/₴) · Qty stepper + Add to cart · Description · Composition + allergen pills · "Без ГМО" badge · Related products grid (4) · CartDrawer · JSON-LD product + breadcrumb
**State:** **Best page on the site.** Real composition, allergens, shelf life, MOQ, suggested retail, margin calc. Adds to cart correctly.
**Gaps:**
- No nutrition facts table (calories/macros) — useful for HoReCa.
- No "downloads" (printable spec sheet, photo for menu, ingredient declaration PDF).
- No reviews / ratings / social proof at SKU level.
- No "frequently bought together" / set-builder.
- No video / 360° shot.
- Mobile gallery uses thumbs only — no swipe.
**CTA hierarchy:** Primary = `Додати у кошик · NNN ₴`. Single, prominent, dynamic price. Excellent.

### `/contacts` (`ContactsPageClient`)
**Sections (5):** Dark hero with online/offline indicator + manager card "Олена" · 4 channel cards (Phone/Telegram/WhatsApp/Email with copy-to-clipboard) · Callback form + Google Maps embed + 4 info chips (Address/City/Pickup/Directions) · FAQ (5 items inlined into component) · CTA strip to `/catalog`
**State:** Works. Form is a **fake submit** — `await setTimeout 600` + toast, no API call. Maps iframe loads live.
**Gaps:**
- Form data is discarded — no `/api/...` POST.
- Olena photo `/brand/olena.jpg` — verify exists (referenced from disk).
- FAQ duplicated separately from `/faq` page content.
**CTA hierarchy:** Primary = "Замовити дзвінок" (gold pill, scrolls to form). Secondary = "Подзвонити" tel link. Channels = 4 equal-weight cards.

### `/faq` (`app/faq/page.tsx`)
**Sections (1):** Title + sectioned accordions from `lib/faq.ts`
**State:** Works. Real content.
**Gaps:** No search-in-FAQ, no anchors per question, no JSON-LD FAQPage schema, no "still have questions" CTA at end.
**CTA hierarchy:** None — pure content page. Should at least have terminal CTA to `/quote` or `/contacts`.

### `/quote` (`app/quote/page.tsx` → `QuoteForm`)
**Sections (3):** Cart line items (editable qty, remove) · Order summary with MOQ guard (`800 ₴`) · Form: delivery/pickup tabs, city select (Kharkiv region), address, date (validates pn/cp/pt for delivery, pn-pt for pickup), name, cafe, phone, email, EDRPOU, comment · Submit → `/api/quote` → `/quote/success`
**State:** Works. Real validation. Empty-cart fallback CTA to catalog.
**Gaps:**
- `/api/quote` is **stub**: only `console.log` — no email, no Telegram, no Sheets, no CRM. (Comment says "Email/Telegram integration in Plan 7".)
- No file upload (menu screenshot, logo).
- No preferred-time slot for delivery.
- No "save as template" hook even though `/b2b/saved-carts` exists.
- No upload-of-EDRPOU certificate.
**CTA hierarchy:** Primary = "Надіслати заявку на N ₴" (disabled when below MOQ). Clear.

### `/quote/success`
**Sections (1):** Centered thank-you with order ref (`MOC-{ts}`) and contact fallback. Link back to catalog.
**State:** Works. Reference is timestamp-based, not persisted (refresh-safe via query param).
**Gaps:** No actual order confirmation by email (because API is stub). No "track status" link.
**CTA hierarchy:** Primary = "До каталогу →". Reasonable.

### `/b2b/login` and `/b2b/register`
**Sections (1 each):** Title + `LoginForm` (shared component) + cross-link
**State:** **The same form for login and register** — both POST to `/api/auth/login`, which sets a session cookie if email+name present. **No password, no email verification, no captcha.** Anyone types any string and "logs in." Form copy admits this: *"MVP-вхід без пароля. Після підключення SMTP — magic-link."*
**Gaps:**
- Identical UI for register/login — no distinguishing fields (EDRPOU, address, contact preference, MOQ commitment, etc. on register).
- No password reset, no SSO, no 2FA, no magic link in fact.
- Session cookie is encoded JSON (`lib/auth.ts`) — verify if signed.
**CTA hierarchy:** Primary = "Увійти". Same on register page — wrong wording.

### `/b2b/dashboard`
**Sections (4):** Header "Привіт, {name}" · B2BNav (Огляд / Заявки / Шаблони / Вийти) · "Остання заявка" empty-state card + Manager card · 3 Stats cards (`Заявок цього місяця: 0`, `Сума за місяць: 0 ₴`, `Партнерський статус: Pending`)
**State:** Placeholder. All values hard-coded zeros.
**Gaps:** No real data — no orders DB, no aggregation, no charts, no invoices, no documents, no manager-chat widget, no quick-reorder buttons, no price-list download, no promotions.
**CTA hierarchy:** Primary = "Почати з каталогу →".

### `/b2b/orders`
**Sections (1):** Header + B2BNav + empty-state card "Поки що порожньо".
**State:** Placeholder shell. No data, no UI for past orders.
**Gaps:** No order list, no filters, no detail view, no reorder, no invoice/document download, no status timeline.

### `/b2b/saved-carts`
**Sections (1):** Header + B2BNav + empty-state card "Поки шаблонів немає".
**State:** Placeholder shell. No persistence, no create/load/share template UX.

### `/legal/terms`
**Sections (1):** 5-clause oferta. Banner at top: *"Документ — чернетка. Фінальна редакція готується юридичним відділом."*
**State:** Draft copy. Not legally final.
**Gaps:** Missing FOP details, full legal entity name, IBAN, dispute resolution, force-majeure, jurisdiction.

### `/legal/privacy`
**Sections (1):** 4-clause GDPR-ish summary. Same draft banner.
**State:** Draft.
**Gaps:** Missing controller details, retention periods, lawful basis (152-FZ / GDPR / UA personal-data law), cookie list, third-party processors (Vercel, Google Maps).

### `/legal/return` — **MISSING**
Footer doesn't link it, no folder under `app/legal/`. Spec listed this page as existing — it does **not**.

---

## Cross-cutting findings

**Cart**: `CartProvider` is only mounted in `/` (and via individual pages that import directly). Verify cart drawer is accessible from every page header (SiteHeader uses `useCartUI()` — should work since used inside layout if `CartProvider` wraps it; currently only `app/page.tsx` wraps `<CartProvider>`. Other pages may rely on default context. **Suspected bug:** CartButton in header on `/contacts`, `/faq`, `/legal/*` may break or be silent.

**Newsletter form** (footer): POSTs to `/api/quote` with hidden `type=newsletter` field, but route handler's `Body` interface doesn't recognise `type`/single-email submissions — it will reply with a `MOC-…` ref but log a malformed body. **Not actually wired** to any list.

**404**: No `app/not-found.tsx` — uses Next.js default plain page. Brand-broken.

**Cookie banner**: None. Privacy page promises "only functional cookies" but there's no consent banner / settings.

**Search**: No global search anywhere (header, footer, catalog).

**i18n**: All copy is UA only. `data/catalog.json` carries `ru` translations for every product but no language toggle in UI.

**Accessibility statement**: None.

**Sitemap & Robots**: Present (`app/sitemap.ts`, `app/robots.ts`).

**JSON-LD**: Product + Breadcrumb on PDP only. No Organization, no LocalBusiness, no FAQ schema, no Review.

---

## Missing Pages / Features (prioritized)

### P0 — blocking professional B2B perception
- [ ] **Real B2B partner cabinet** — orders DB, profile, invoices, documents, real auth (password / magic link).
- [ ] **Real auth** — current login is fake-cookie, no password / email verification.
- [ ] **Quote pipeline** — `/api/quote` must send Email + Telegram + persist to DB/Sheet; currently `console.log` only.
- [ ] **`/legal/return` page** (return / refund policy) — spec'd, not built; oferta touches it but a standalone page is required.
- [ ] **Complete оферта & privacy** — remove "чернетка" banners, add IBAN/FOP details, GDPR basis.
- [ ] **Verified social proof** — replace 8 fictional partner names with real cafés + logos OR remove the "137 партнерів" claim from Hero.
- [ ] **Working contact form** — `/contacts` form discards submissions.
- [ ] **Newsletter handler** — footer form posts to wrong endpoint.
- [ ] **404 page** — branded `not-found.tsx`.
- [ ] **Cookie consent banner** — Privacy page promises this implicitly; UA personal-data law + EU traffic require it.

### P1 — major UX wins
- [ ] **Allergen / ingredient / vegetarian filters** on `/catalog` (data exists, UI doesn't).
- [ ] **Persistent filter URL state** on `/catalog`.
- [ ] **Save-as-template** flow tying `/quote` → `/b2b/saved-carts`.
- [ ] **Order history with reorder** on `/b2b/orders`.
- [ ] **Invoice / accompanying-doc PDF download** in cabinet.
- [ ] **Global search** in header.
- [ ] **i18n toggle UA ↔ RU** (data already bilingual).
- [ ] **About / story / founder page** — currently only a strip on home, no `/about`.
- [ ] **Photo gallery / lookbook** — production, vitrine shots, real partners.
- [ ] **Blog / journal** — SEO + craft storytelling; absent.
- [ ] **Testimonial / case-study gallery** — beyond the single Olha quote.
- [ ] **Production calendar / lead-time visualizer** — "what's baking when" page.
- [ ] **Recipe ideas / serving suggestions** — café-facing content.
- [ ] **Manager-assignment + chat widget** (Telegram-deep-link is a partial fallback).
- [ ] **PDF price list download** — header CTA "Прайс PDF" must actually deliver one.
- [ ] **Search-in-FAQ + JSON-LD FAQPage** + terminal CTA on `/faq`.
- [ ] **Mobile swipe gallery on PDP** + 360° / video.
- [ ] **Nutrition table / printable SKU spec sheet**.

### P2 — nice-to-have polish
- [ ] **Press / media kit** page.
- [ ] **Careers / hire pastry chef** page.
- [ ] **Sustainability** (packaging, locally sourced) page.
- [ ] **Loyalty / tier system** for partners (volume discounts).
- [ ] **Favourites / wishlist** in cabinet.
- [ ] **Reviews / ratings per SKU.**
- [ ] **Accessibility statement** page.
- [ ] **Shipping policy** standalone page (currently spread across `/quote` + FAQ + home delivery section).
- [ ] **Organization / LocalBusiness JSON-LD** on home.
- [ ] **Pre-order page** for upcoming drops (`NextDrop` data is empty).
- [ ] **NextDrop content** — populate `lib/nextDrop.ts`.

---

## Functional bugs / placeholders found
- [/contacts] Callback form is a **fake submit** — no network call, just toast (`ContactsPageClient.tsx` `submitForm`).
- [/b2b/login + /b2b/register] **Same form**, no password, sets session on any email+name. Self-described as MVP: *"вхід без пароля. Після підключення SMTP — magic-link."*
- [/b2b/register] Page label is "Реєстрація" but form button says "Увійти" — copy mismatch.
- [/api/quote] **Stub** — only `console.log`. No email, no Telegram, no persistence.
- [Footer newsletter] POSTs to `/api/quote` with `type=newsletter`+`email` only — handler's Body interface ignores both. Will reply OK but data is dropped.
- [Header] CTA "Прайс PDF" routes to `/quote` form — **no PDF exists**.
- [Home Hero] "137 партнерів" stat is unverified; `lib/home.ts` has only 8 stock-name partners with no logos.
- [Home] SKU count inconsistency: Hero "16", `/catalog` H1 "17", TopSkuGrid link "Усі 17 позицій".
- [Home] `NextDrop` section invisible — empty data array.
- [/legal/terms & /legal/privacy] Both carry **"Документ — чернетка"** banner — draft, not legally final.
- [/legal/return] **Page does not exist.** Not linked, no folder.
- [Catalog] No allergen / ingredient filter despite `allergens[]` + `non_gmo` in every product.
- [/faq] No terminal CTA, no JSON-LD FAQPage schema.
- [Site] No `not-found.tsx` (default Next.js 404).
- [Site] No cookie consent banner despite privacy claim.
- [Site] No global search.
- [Site] No language switcher despite bilingual data.
- [Cart] `CartProvider` only wraps `/` page tree explicitly — header `CartButton` on `/contacts`, `/faq`, `/legal/*`, `/b2b/*` may be using a fallback context or be inert. Verify.

---

## Recommendations Summary — top 5 for this sprint
1. **Make `/api/quote` real.** Email-to-Olena + Telegram bot + Google Sheet persist. Then connect newsletter form correctly. Single biggest credibility lift.
2. **Real auth + real B2B cabinet data.** Password (or magic link via Resend), persist orders, render real history with one-click reorder. Today cabinet is three empty cards.
3. **Fix the lies in copy.** Replace "137 партнерів" / fictional logos / single fake testimonial with verified ones OR soften wording. Reconcile 16↔17 SKU count. Make "Прайс PDF" CTA actually serve a PDF (or rename to "Каталог").
4. **Finish legal.** Build `/legal/return`, remove "чернетка" banners after juridical pass, add cookie consent banner. Footer must link returns.
5. **Allergen + ingredient filters on `/catalog`** + persistent URL filter state + branded 404 + global search. Low-cost, high-trust UX wins.
