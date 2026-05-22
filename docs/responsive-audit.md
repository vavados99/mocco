# Responsive Audit — Mocco Site

**Audit date:** 2026-05-12
**Tester:** QA Responsive (Playwright headless, chromium)
**Source:** local `npm run dev` on `http://localhost:3010` (latest code)
**Test files:**
- `tests/e2e/responsive-audit.spec.ts` — programmatic checks + screenshots
- `tests/e2e/responsive-zoom.spec.ts` — zoom 125/150 on 1440

**Pages × viewports tested:** 6 × 7 = 42 + 5 × 2 zoom runs.
Screenshots: `tests/e2e/responsive-audit/{viewport}_{page}.png`
Raw findings JSON: `tests/e2e/responsive-audit/findings.json` (129 raw, deduped and triaged below).

**Smoke check:** `tests/e2e/v5-smoke.spec.ts` — 4/5 pass. 1 failure is stale assertion (`[data-mocco-wordmark]` no longer in DOM), not a responsive issue. `tests/e2e/v6-smoke.spec.ts` and `tests/e2e/v6-axe.spec.ts` do NOT exist in the repo.

Pages that completely failed to load: **NONE.** All 6 pages × 7 viewports rendered with HTTP 200.

---

## Critical (broken layout / hidden content / horizontal scroll)

- **[1024px /catalog] Horizontal page scroll triggered (overflow 28px).** At Tailwind `lg:` (=1024) the `CategoryPills` row loses its `-mx-4 px-4` bleed and the wider pills/sort-row containers push past viewport. `document.documentElement.scrollWidth=1052 > innerWidth=1024`. Screenshot confirms a horizontal scrollbar at bottom of viewport. **File:** `components/catalog/CategoryPills.tsx:24` (the `lg:mx-0 lg:px-0` flips off the negative-margin scroll lane just as the row is still wider than the column).
- **[375px, 414px, 768px /catalog/<slug>] Mobile "cart" floating button overlaps breadcrumb.** Absolute-positioned `<CartButton>` rendered with `absolute right-6 top-24 lg:hidden` sits directly on top of the breadcrumb row ("КАТАЛОГ · ЧІЗКЕЙК МОККО (ТРАЙФЛ)"). Visible duplicate cart icon (1× in header, 1× over breadcrumb). **File:** `components/catalog/ProductView.tsx:49-51`.
- **[1440px /catalog @ 150% browser zoom] Horizontal scroll, overflow 130px.** Catalog page is the only page that breaks at desktop 150% zoom. Same root cause as above — `lg:` styles don't compress; pills + product grid + filter sidebar columns exceed effective viewport width.

## High (visible but ugly / UX friction)

- **[375px, 414px /] HowItWorks / TopSkuGrid: ~21–24 tap targets under 32×32 px.** Anchor links in card titles, "Усі 17 позицій →" link, footer phone/email anchors. Below WCAG 2.5.5 (24×24) and Apple HIG (44×44). **Files:** likely `components/home/TopSkuGrid.tsx` (SKU card title links), `components/HowItWorks.tsx`, `components/layout/SiteFooter.tsx`.
- **[375px, 414px /catalog] 23–26 tap targets under 32 px** — category pills are h-9 (36 px) so fine, but SKU card "title-as-link" rows are 23 px tall. **File:** `components/catalog/CatalogClient.tsx` / `components/home/SkuCardV2.tsx`.
- **[375px, 414px, 768px /catalog/<slug>] Same small-tap issue, 14–16 targets** including breadcrumb "КАТАЛОГ" (60×16 px) and related-product titles (23 px tall). **File:** `components/catalog/ProductView.tsx` breadcrumb block ~line 43, and `components/home/SkuCardV2.tsx`.
- **[375px, 414px /contacts] 13 tap targets <32 px** — duplicated phone & email anchors (in-page block AND footer block) are 20 px tall. **File:** `components/contacts/ContactsPageClient.tsx` + `components/layout/SiteFooter.tsx`.
- **[375px, 414px /faq, /quote] 12 tap targets <32 px** — all from the shared `SiteFooter` (phone, email, category links rendered at h≈19–20 px). **File:** `components/layout/SiteFooter.tsx`.

## Medium (minor polish)

- **[375px /] Cart icon and hamburger crowd into ~48 px of right header space** (header itself fits, but spacing between the 2 icons is ~4 px). Mostly cosmetic. **File:** `components/layout/SiteHeader.tsx`.
- **[768px /contacts] Manager-aside card visually crowds the H1 column-end.** Page reflows but H1 ("Напишіть нам. Одна жінка на лінії — не call-центр.") sits close to aside; some lines wrap awkwardly because the H1 keeps its desktop max-width. **File:** `components/contacts/ContactsPageClient.tsx` (Hero block).
- **[1024px /catalog] Pills row hides a few right-side categories without visible "more" affordance** — once horizontal scroll bug is fixed, the row will still need a fade-out or right-arrow hint at this width. **File:** `components/catalog/CategoryPills.tsx`.
- **[1280px /, 1024px /] MarginCalc result number not flagged as clipped** by the test — visually fits within its column at all tested viewports. No action needed (kept here only to record the check was done and passed).

## Low (style nits / informational)

- **[all viewports, all pages] False-positive "skip-link" off-screen at right=-9790px.** This is the standard a11y "До основного контенту" link positioned offscreen until focused — correct behavior. **NOT a bug.**
- **[all viewports, all pages] False-positive "fixed cursor blob" `w-[200px] h-[200px] rounded-full` off-screen.** Decorative `top-0 left-0` element repositioned by JS on pointer-move — correctly off-canvas at SSR/idle. **NOT a bug.**
- **[all viewports /] `animate-marquee-x` ticker reports children far past viewport** — parent `.bg-dark.overflow-hidden` clips them, no actual page horizontal scroll. **NOT a bug** (well-formed marquee). **File:** `components/ProductionTicker.tsx:39-41`.
- **[375px /faq] Detector flagged "FAQ not 1col"** — actually `/faq` uses 4 separate `<section>`s each with `space-y-3` lists of `<details>`. Multi-row appearance is multiple sections, not multi-column. **NOT a bug.** **File:** `app/faq/page.tsx`.
- **[1024–1920 /] HowItWorks renders as desired 2×2 / 1-row, MarginCalc sliders touchable, DeliverySection map + pledge render** — all visual checks pass.

---

## Counts by severity

| Severity | Count |
|----------|-------|
| Critical | 3 unique (1024 catalog overflow, mobile SKU cart-button overlap × 3 viewports, 1440@150% catalog overflow) |
| High     | 5 (tap-target issues across mobile pages) |
| Medium   | 3 (header crowding, contacts aside crowding, 1024 pills overflow hint) |
| Low / false-positive | 4 categories |

Raw detector emitted 129 lines, of which **~80 are skip-link/cursor-blob/marquee false positives**, **~40 are duplicate "small tap target" rollups across viewports**, and **9 are unique structural bugs**.

---

## Recommended fix order

1. **fixer-catalog (P0):** Fix `CategoryPills` horizontal overflow at 1024 + 150%-zoom 1440. Either keep `-mx-4 px-4` at all breakpoints or add `min-w-0` on the grid column wrapping it. File: `components/catalog/CategoryPills.tsx` and the parent column in `components/catalog/CatalogClient.tsx`.
2. **fixer-catalog (P0):** Move mobile-only floating `CartButton` out of `absolute right-6 top-24` — either anchor it to the header row or push it below the breadcrumb. File: `components/catalog/ProductView.tsx:49-51`.
3. **fixer-a11y (P1):** Raise mobile tap-target height to ≥44 px on:
   - SKU card title links (`components/home/SkuCardV2.tsx`)
   - Catalog list rows (`components/catalog/CatalogClient.tsx`)
   - Footer phone/email/category links (`components/layout/SiteFooter.tsx`)
   - Breadcrumb (`components/catalog/ProductView.tsx`)
4. **fixer-contacts (P2):** Tighten H1/aside column at 768. File: `components/contacts/ContactsPageClient.tsx`.
5. **fixer-header (P3):** Add 8 px gap between cart and hamburger at 375. File: `components/layout/SiteHeader.tsx`.

After fixes, re-run:
```
npx playwright test tests/e2e/responsive-audit.spec.ts tests/e2e/responsive-zoom.spec.ts --project=chromium
```
Acceptance: 0 `horizontal-scroll` entries in `findings.json`, 0 `ZOOM_OVERFLOW` log lines.
