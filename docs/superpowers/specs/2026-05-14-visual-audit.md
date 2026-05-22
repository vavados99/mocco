# Visual UX Audit — Mocco home + contacts (2026-05-14)

> Auditor: Lead UX/UI (editorial Aesop × Kinfolk standard)
> Live: https://site-seven-mocha-17.vercel.app
> Scope: read-only audit. No code edits. Severity legend: 🔴 Critical / 🟡 Polish / 🟢 Nice-to-have.

---

## Home

### 1. Hero — `components/home/Hero.tsx`
**Spacing:** Padding-block `clamp(112px, 14vw, 144px) clamp(48px, 6vw, 72px)` is tight at top on tall viewports — the H1 lands almost immediately under the header on 1440px+. Right column gap `gap-9 lg:gap-12` is generous; OK. Stats `pt-8 lg:pt-10` is OK but the `mt-auto` on stats forces them to bottom — on viewports where right column is shorter than the 70vh photo, the stats float orphaned with too much air between subhead and stats.
**Hierarchy:** Strong. Eyebrow → H1 (clamp 38–80px, serif italic accent on "відвідувача") → body → CTA pair → stats. Italic gold accent on one word works editorially.
**Visual interest:** High. Editorial split + parallax photo + film-grain caption "пров. Ярмарковий · Харків" is exactly Aesop × Kinfolk. Stat dividers (vertical line between cols + horizontal top line) feel premium.
**Cohesion:** Excellent. Fraunces on display, JetBrains Mono on caption + stat labels, gold for accents. Photo aspect/crop "трамвай у вікно" reads warm/домашній.
**Glitches:**
- 🟡 H1 has hardcoded `<br/>` line breaks (line 132–145) — on mobile <380px, "що тримають" + "відвідувача" + "у вашій кав'ярні" each forced own line. Three words "Десерти," lonely on line 1 looks awkward; period after "Десерти" not a comma would read better OR remove br's and trust `text-wrap: balance`.
- 🟡 Photo `min-h-[420px] lg:min-h-full` — on lg, when right column shrinks below `70vh`, photo dominates visually but content column has `mt-auto` on stats which creates uneven negative space.
- 🟡 Caption text size 10px is below Aesop minimum readability (12px) for tracked uppercase.
- 🟡 CTA secondary "Дегустація" — underline `border-b border-ink/30` is too thin on retina; barely visible.
- 🟢 No subtle ornament/divider between H1 cluster and CTA cluster (gap-7 only).
**Improvements:**
- Replace `<br/>` with `text-wrap: balance` already declared; let the browser decide breaks. Reduces awkward orphan "у вашій кав'ярні."
- Increase caption to 11–12px with letter-spacing 0.2em.
- Add a 1px gold hairline ornament under eyebrow (echo of Manifesto pattern).
- Reduce stat divider rule weight to `rgba(0,0,0,0.06)` and bump padding y for breathing room.
- On mobile, stack photo full-bleed bleeding to edges (negative margin -20px) for editorial magazine feel.

### 2. HowItWorks — `components/HowItWorks.tsx`
**Spacing:** PaddingBlock 80–120 is appropriate. Card padding `clamp(28px, 3vw, 48px)` slightly tight at bottom (`40px`). Heading-to-grid margin `0 auto 72px` is OK. Inside cards the layout pattern is dense — tag chip → giant "01" outline → H3 → ornament line → body → meta = 6 elements in ~360px column.
**Hierarchy:** Slightly muddled. Giant outlined italic "01" (72–120px) competes with H3 (26–38px) — H3 should be hero. Tag chip pill (Aesop wouldn't use pill chips; they read SaaS).
**Visual interest:** Cards are visually heavy: 4-corner brackets + giant number + pill tag + ornament line + dashed meta border. That's 5 ornamental devices per card. Too busy for Aesop.
**Cohesion:** Fonts/colors are correct, but the *amount* of decoration breaks Aesop minimalism. Kinfolk would use 1, maybe 2 decorative motifs per card, not 5.
**Glitches:**
- 🟡 Pill-shaped tag chip with bg/border (line 230–238) is the loudest non-editorial element on the page. Aesop uses plain uppercase mono, no chip.
- 🟡 The `WebkitTextStroke` outline number (line 215) is decorative-only and dilutes the H3.
- 🟡 H3 `maxWidth: '90%'` collides with the giant background number at top-right on cards 02 and 03 where titles wrap to 2 lines.
- 🟡 Ornament line "──✦──" between H3 and body feels mid-2010s travel-blog rather than Aesop.
- 🟢 Card gradient `#fcfaf4 → #f4ecdb` is fine but identical to MarginCalc card and Channel cards → no visual variety across page.
**Improvements:**
- Remove pill chip; use plain mono uppercase eyebrow (e.g., `Свіжість · 01`) above H3 — single line.
- Either keep giant outline number OR ornament line, not both. Suggest dropping the outline number entirely; lead with a small italic Fraunces "01." inline.
- Replace dashed meta border with a single thin gold hairline (1px `rgba(184,134,11,0.25)`) — matches site language.
- Reduce shadow stack to 2 layers (drop the inner highlight + the deep 40px shadow) for flatter premium look.
- Center intro: drop "✦ Чотири причини співпрацювати ✦" — repeats the headline below. Just use a plain "Чому Mocco" mono eyebrow.

### 3. ProductionTicker — `components/ProductionTicker.tsx`
**Spacing:** Fixed `h-12 / 3.25rem` band, `py-4`, `gap-12` between items. OK.
**Hierarchy:** N/A (decorative band).
**Visual interest:** Dark band with marquee = the one dark sliver in 3-tier bg system. Works as a "stamp/seal" pause between Hero and Manifesto.
**Cohesion:** Good. White/80 text, coral accent dot, mono uppercase. Fits Aesop.
**Glitches:**
- 🟡 1.5s deferred mount (`requestIdleCallback`) — when it appears it pops in causing slight visual jolt. Reserve identical height already done, but the colour-fill change is noticeable.
- 🟢 Border-y `border-white/10` invisible on dark bg — could be `rgba(184,134,11,0.18)` gold hairline for the editorial seal touch.
**Improvements:**
- Add a subtle fade-out gradient at left/right edges (28px wide) so items don't hard-cut.
- Replace coral bullet with a tiny ✦ glyph in gold-soft for editorial consistency.

### 4. ManifestoStrip — `components/home/ManifestoStrip.tsx`
**Spacing:** PaddingBlock 64/80 is *tight* compared to Hero/HowItWorks (80–120). Section feels squeezed.
**Hierarchy:** Pull quote (26–44px italic serif) → body (15px) → 3 stats. Clean.
**Visual interest:** Photo 4:5 + italic pull quote + gold word "повертались" is signature Kinfolk. Best block on the page.
**Cohesion:** Excellent.
**Glitches:**
- 🟡 PaddingBlock asymmetric `64px 80px` — top should match bottom or be larger. Below Production-Ticker dark band the 64px feels cramped.
- 🟡 `OrnamentDivider` is rendered with `position: relative` + a `width: 72, height: 1, background: var(--gold)` — but `OrnamentDivider` is a component meant for cross-section dividers. Used here just as a gold line: 72px gold line above quote is fine but should be 56–64px for restraint.
- 🟡 Pull quote uses a hardcoded `<br/>` between "робота —" and "подбати," — on mobile this creates a too-short first line.
- 🟢 Stats grid `gap-8` borrowed from Hero pattern but visually competes with Hero stats — site has 4-stats and 3-stats blocks. Decide on one stat motif.
- 🟢 "4.9 оцінка партнерів" — where does the rating come from? No source/citation. Aesop adds context lines.
**Improvements:**
- Bump paddingBlock to `96 96` symmetric.
- Remove the `<br/>` in quote; let `text-wrap: balance` work.
- Add a hairline gold border-bottom under the photo OR a year stamp "Est. 2019" on photo bottom-right (mono caption) to echo Hero film-grain caption.
- Stats: add a tiny "за відгуками 73 кав'ярень 2024" line under 4.9.

### 5. MarginCalcSection — `components/home/MarginCalcSection.tsx`
**Spacing:** PaddingBlock `clamp(32px, 4vw, 56px)` is dramatically less than neighbouring sections (96–120). Section feels squashed between Manifesto and Showcase.
**Hierarchy:** Eyebrow → H2 (28–48px) → body → calc card. H2 smaller than Hero/HowItWorks (which max at 64–80px). Makes the calculator feel like a sidebar rather than a hero "earnings" moment.
**Visual interest:** Card with corner brackets + dark result panel + range chips is rich. The dark panel inside cream card creates a nice "receipt" feel.
**Cohesion:** Mixed. The calculator UI (sliders, pill chips, accent coral CTA "Поговорити з Оленою") reads more SaaS than Aesop. Aesop wouldn't put interactive widgets on a homepage — they'd link to a separate "calculate margin" page.
**Glitches:**
- 🔴 PaddingBlock far too small — 32–56px vs 96–120px standard. This is the clearest rhythm break on the page.
- 🟡 H2 fontSize cap 48px is too small relative to siblings (Hero 80, HowItWorks 72, Showcase 64). Should be at least 56–64.
- 🟡 The dark result panel `bg-dark` directly under a cream card breaks the 3-tier bg principle — adds a 2nd dark band on a page that's supposed to have only one (ProductionTicker).
- 🟡 Result CTA `bg-accent text-white` coral is visually loud against the gold-led palette. Aesop would use the gold or ink with hover-coral.
- 🟡 Range chips "30% → 62 400 ₴" are 4 chips of varying width creating ragged right edge — gridify them.
- 🟢 The `space-y-4` between sliders/result/chips is tight (16px); Aesop spacing of an 'inner card' typically 28–32.
**Improvements:**
- Boost paddingBlock to `clamp(80px, 9vw, 112px)` and let it breathe.
- Increase H2 to `clamp(36px, 5vw, 64px)`.
- Convert dark result panel to warm-cream with gold accents (no second dark band).
- Equalise range chip widths via `grid grid-cols-4`.
- Replace accent coral CTA with ink CTA (matches Hero language).

### 6. PopularShowcase — `components/home/PopularShowcase.tsx`
**Spacing:** PaddingBlock `clamp(24px, 3vw, 48px)` — same tightness problem as Calc. Below the calc and above Delivery, this feels like a too-thin band.
**Hierarchy:** Eyebrow with bracket ornament + H2 (34–64px) + CTA pill on right. Clean.
**Visual interest:** Auto-scroll marquee of 10 SKU cards is strong. Cards have HIT badge in coral.
**Cohesion:** Mostly. The eyebrow has `── ✦ Вітрина ✦ ──` (5 ornamental glyphs on one line) — too busy. Aesop uses just "Вітрина" with maybe one hairline.
**Glitches:**
- 🟡 PaddingBlock far too small (24–48 vs 96 standard).
- 🟡 Decorative eyebrow line with double-stars + double-hairlines (line 80–95) — overstyled.
- 🟡 Marquee speed `animationDuration: '70s'` — at 70s for 10 cards × 2 = 20 items, the visible scroll is quite fast on a 1440 viewport. Slowing to 100–120s would feel more editorial/контемплятивний.
- 🟡 Card `rounded-card` (typically 12–16px) clashes with cream Hero/HowItWorks corner-bracket cards (radius 6–8). Two different card languages.
- 🟢 HIT badge `bg-accent` coral pill — fine but jarring against gold-led page.
- 🟢 Card tagline `text-muted` reduces legibility under product name — could lift to ink/80.
**Improvements:**
- Bump paddingBlock to 80–96.
- Simplify eyebrow to "Вітрина · Топ 10" mono, one gold hairline left.
- Slow marquee to 110s.
- Unify card radius to `4` (Aesop uses crisp 2–4px radii on cards).
- Replace "ХІТ" coral badge with subtle gold-bordered uppercase mono in card corner.

### 7. DeliverySection — `components/home/DeliverySection.tsx`
**Spacing:** Generous `py-24 lg:py-32`. mb-20 lg:mb-28 between van block and map. OK.
**Hierarchy:** Eyebrow → H2 italic (32–56) → intro → van split → divider → secondary eyebrow → H3 italic (28–40) → mapsub → map+pledge → district chips. Two H-levels deep in one section — long.
**Visual interest:** Van photo with cinematic headlights effect is hero-tier. Map + pledge cards in `bg-surface/70 backdrop-blur-sm` are softly translucent — works.
**Cohesion:** Good warm/домашній.
**Glitches:**
- 🟡 Two H-tiers (h2 then h3) in one section make it read as two stacked mini-sections. Consider splitting into two real sections or merging headings.
- 🟡 Pledge title `font-body text-18 font-semibold` — uses body font (Inter) for a title in a serif-heavy site. Inconsistent: should be Fraunces.
- 🟡 District chips wrap in `flex flex-wrap gap-2` but the container has `overflow-x-auto` AND `flex-wrap` — these conflict; on touch devices it scrolls, on desktop it wraps creating two layouts.
- 🟡 Map+Pledge cards have `rounded-3xl` (24px radius) — yet other site cards are 4–8px. Inconsistent radius vocabulary.
- 🟡 District chip dot `h-1.5 w-1.5 rounded-pill bg-accent` coral — small but adds another coral usage; would prefer gold.
- 🟢 No alt text issue but the long div tree (Reveals inside Reveals) increases motion noise.
- 🟢 The "Section divider `my-16 h-px bg-ink/10`" is a plain line; could be a gold hairline OrnamentDivider for consistency.
**Improvements:**
- Convert `font-body` pledge title to `font-display` Fraunces.
- Use one card-radius across page (suggest 4–6px).
- Replace `rounded-3xl` map/pledge with `rounded-[6px]` and a 1px line border (cream Hero card pattern).
- Replace coral dot with gold dot in chips.
- Either remove `flex-wrap` (force horizontal scroll) or remove `overflow-x-auto` (force wrap). Pick one.
- Merge h2 + h3 into a single 2-line title or split into two sections with proper rhythm.

### 8. PartnersSection — `components/home/PartnersSection.tsx`
**Spacing:** `py-24 md:py-32` generous. `mb-12` heading-to-marquee — OK.
**Hierarchy:** Eyebrow → H2 (32–56). Standard.
**Visual interest:** Low. Pill-rounded cards with name + city in muted text. Reads as a budget logo wall.
**Cohesion:** Weakest section. `rounded-pill bg-surface border border-line` pills repeat 16x — feels like a tag cloud, not partner roster.
**Glitches:**
- 🟡 Partner items use plain text `Назва · Місто` — no logos, no photo backgrounds, no story. Most generic block in audit.
- 🟡 Eyebrow uses plain `text-14 uppercase tracking-widest text-muted` (line 37) — bypasses the `<Eyebrow>` component pattern used elsewhere → inconsistent.
- 🟡 H2 uses `t-display` (Tailwind class) without italic accent word — flat compared to other H2s on page.
- 🟢 Section repeats marquee pattern after Showcase marquee — two marquees within 1 viewport.
**Improvements:**
- Use `<Eyebrow>` component.
- Add italic gold accent in H2 (e.g., "Нам *довіряють* кав'ярні Харкова").
- Replace pill chips with editorial bordered tiles: 200×80, cream-warm bg, Fraunces serif name, mono micro-caption city under hairline.
- Vary card widths (some 200, some 260) for editorial rhythm — Aesop wall of names.
- If logos exist, use them; if not, treat names as letterpress-style labels.
- Consider replacing marquee with static 3×N grid — two marquees on one page (Showcase + Partners) is repetitive.

### 9. NextDrop — `components/NextDrop.tsx`
**Spacing:** `py-24 md:py-32` OK. `mb-12` heading→grid OK. Card grid `gap-6`.
**Hierarchy:** Eyebrow plain text (no `<Eyebrow>` component) → H2 → 3 cards (image 4:3 + status badge + title + sub + date).
**Visual interest:** Low-medium. Cards are plain `bg-surface rounded-card border border-line shadow-sm` SaaS pattern. Empty image area shows placeholder text "Очікуємо фото" — unfinished.
**Cohesion:** Weak. Status badge `text-accent font-bold uppercase` coral with bold weight reads loud.
**Glitches:**
- 🔴 Image placeholder "Очікуємо фото" visible to users — looks unfinished/draft.
- 🟡 Eyebrow uses `text-12` (smaller than other sections which use 11 in mono), and skips the `<Eyebrow>` component.
- 🟡 H3 uses `font-display text-22 font-semibold` — Fraunces semibold (700) is heavier than the editorial 500 used elsewhere.
- 🟡 No italic accent in H2 "Що вже на тестуванні і скоро у вітрині" — flat.
- 🟢 `aspect-[4/3]` doesn't match Showcase (4/5) or Manifesto (4/5) — third aspect ratio on page.
**Improvements:**
- Either ship real photos or hide section until photos exist.
- Use `<Eyebrow>`.
- Reduce H3 weight to 500, add italic gold accent.
- Switch aspect to 4/5 to match site language.
- Status pill: smaller, mono uppercase, gold border (no fill).

### 10. FAQ — `components/FAQ.tsx`
**Spacing:** `py-24 md:py-32`, `mb-12` heading→grid. Items in 2-col grid `gap-4`. OK.
**Hierarchy:** Eyebrow "FAQ" → H2 (32–56) → 6 cards 2-col with accordion.
**Visual interest:** Two-column FAQ is unusual; risks awkward open-state where one column's expanded item misaligns row baseline.
**Cohesion:** Reasonable. Number prefix "01." in serif italic accent is nice.
**Glitches:**
- 🟡 2-col FAQ + expand/collapse → when col-A item 1 is open and col-B item 1 is closed, row heights mismatch and col-B becomes visually orphaned. Single-column accordion (contacts page uses single-col) reads better.
- 🟡 Question text uses `font-semibold` (700) on Inter — site otherwise leans 500 weight. Bold reads SaaS.
- 🟡 "01." number is `text-accent` coral — should be `text-gold` to match counterparts.
- 🟡 Plus/cross icon SVG is correct, but `h-9 w-9` tap target inside a button with `px-6 py-5` — total tap area fine, but visually the plus is small (20px) relative to 32×32 question text height.
- 🟢 No subtle hover on closed-state question item — just `hover:bg-bg/50`.
**Improvements:**
- Use single column on lg (1100px max width), like contacts page FAQ pattern.
- Reduce question weight to 500.
- Number prefix → gold italic.
- Add a thin top hairline on each item using border-top (like contacts page) and drop `rounded-card`/`border-line` cards — editorial FAQs are top-bordered rows, not boxed cards.

### 11. ManagerSection — `components/home/ManagerSection.tsx`
**Spacing:** `py-24 md:py-32` consistent. Card `grid-cols-[6fr_4fr]` photo:contacts ratio.
**Hierarchy:** Eyebrow → H2 → full-bleed split card (photo left, contacts right).
**Visual interest:** High. Olena photo with dark gradient overlay + name overlaid + online ping pill is the most human/warm moment on the page. Right column with 3 large CTA buttons (Telegram, Phone, Email) all h-16 is generous.
**Cohesion:** Good. But name appears twice (overlay on photo AND in right column h3) — duplicate.
**Glitches:**
- 🟡 Name "Олена" printed twice — once over photo (32–40px white), once as h3 in right column (32–40px ink). Confusing.
- 🟡 Role text appears twice too. Right column repeats info already in photo overlay.
- 🟡 Telegram button `bg-accent text-white` coral — yet Hero uses ink button. Inconsistent primary CTA palette.
- 🟡 Phone & Email buttons are also h-16 (same as Telegram) — visual weight equal across 3 CTAs without indicating Telegram is primary.
- 🟡 The `<Eyebrow>` uses prop `{eyebrow}` from data — confirm it reads "Менеджер" or similar; if same as h2 prefix it's redundant.
- 🟢 No "online" status visible in right column (only over photo) — should mirror.
- 🟢 SLA "Олена відповідає до 30 хвилин" — confirm `sla` prop renders this; currently just `<p>{sla}</p>` without emphasis. Could be a quote or stamp.
**Improvements:**
- Remove duplicate name/role in right column header (keep only in photo overlay) OR remove from overlay.
- Differentiate CTAs: Telegram = primary ink-button h-12 with arrow; Phone/Email = secondary text-links with hairline underline (Aesop pattern).
- Style SLA "до 30 хвилин" with italic gold accent.
- Photo crop check: is Olena's face well-positioned? `object-center` may push face into the dark-gradient zone. Use `object-[50%_30%]` for face-up framing.

---

## Contacts page

### C1. Hero (dark) + Manager aside — `ContactsPageClient.tsx:104–319`
**Spacing:** PaddingBlock `112px 72px` asymmetric. Bottom too tight given the dark→cream transition that follows.
**Hierarchy:** Eyebrow → H1 italic serif (40–88px) → body → online pill → 2 CTAs → aside (manager card).
**Visual interest:** Dark hero with subtle coral + gold radial gradients + gold hairline at top + manager aside with brackets + circular Olena avatar + pull quote — very rich. Possibly the most editorial block in the project.
**Cohesion:** Excellent on dark; aside reads like a magazine ad.
**Glitches:**
- 🟡 Olena uses raw `<img>` (line 245) instead of `next/image` — explicit eslint-disable. Hurts LCP on contacts page.
- 🟡 H1 italic at 88px with hardcoded `<br/>` creates orphaned "не call-центр." line on mobile.
- 🟡 Aside `borderRadius: 14` — yet most site cards 4–8. Third radius vocabulary on this page alone.
- 🟡 Aside footer has "Підпис" label with "Олена" in gold italic 22px — clever but reads like a signature stamp; pairs awkwardly with phone number on left because both are size 15/22 ≈ same weight.
- 🟢 CTAs use `var(--gold)` background for primary — on home Hero primary is ink. Two different primary CTA languages between home + contacts.
- 🟢 Online ping uses emerald-400 — fine but emerald not in palette (palette is gold/coral/ink). Use a gold-soft for "online" instead.
**Improvements:**
- Swap raw `<img>` for `next/image` with `priority` since avatar is above the fold.
- Drop `<br/>` in H1; trust balance.
- Unify card-radius to 6.
- Move online-color from emerald to gold-soft.
- Restore primary CTA = ink (matches home).

### C2. Channels (4 cards) — `:322–452`
**Spacing:** `paddingBlock: 96`, `gap-[18px]` between cards. OK.
**Hierarchy:** H2 (36–64) with italic "канал зв'язку." + small mono right-aligned counter "04 способи написати нам" → 4 cards.
**Visual interest:** Cards are cream gradient + icon tile + label + value + meta — same vocabulary as HowItWorks cards (without giant outline number). Consistent.
**Cohesion:** Good.
**Glitches:**
- 🟡 Phone value uses `\n` newline `+38 050\n502 37 95` with `whiteSpace: 'pre-line'` — forces a hard line break that looks intentional but reads as broken on a wider card.
- 🟡 Email value `bakery24.ua@\ngmail.com` — splitting an email mid-address looks awkward and breaks copy-pastability cognitively.
- 🟡 Copy icon button has `opacity-0 group-hover:opacity-100` — invisible to touch users. Mobile users can't see the copy affordance.
- 🟡 Arrow `→` in top-right is only shown on non-copy cards (`{!c.copy && ...}`). Two cards have arrow, two have copy button. Asymmetric. Visual hierarchy unclear.
- 🟢 Card height fixed `minHeight: 220` — works but causes uneven gaps when content is short.
**Improvements:**
- Remove `\n` from phone/email values; let text wrap naturally OR show on a single line with size-adjust.
- Show copy icon at low opacity (0.4) always; full on hover. Touch-friendly.
- Decide on single tail-affordance per card: either always-arrow, always-copy-button, or icon-changes-on-hover.

### C3. Form + Workshop (right column) — `:456–669`
**Spacing:** `paddingBlock: 96`. Right column has map + 2×2 of cell cards `gap-4`. OK.
**Hierarchy:** Eyebrow → H2 (32–56) → body → form with bottom-line inputs → submit pill. Right: map with custom pin overlay + 4 cells (Address/City/Pickup/Route).
**Visual interest:** Bottom-line minimalist form fields (Aesop pattern) is excellent. Custom map pin "Майстерня Mocco" with gold ping is signature.
**Cohesion:** Excellent.
**Glitches:**
- 🔴 Map iframe is positioned `absolute inset:0` inside an `overflow-hidden` container, but the custom pin overlay (`top: 1/2, left: 1/2, -translate-x-1/2 -translate-y-full`) is rendered on top of the iframe — works only if Google Maps iframe centers on the same coordinates. If user pans the iframe, the custom pin stays put and *misaligns* with the actual address marker → misleading.
- 🟡 Submit button `var(--gold)` bg + coral nowhere — fine, but home uses coral/ink for primary, contacts uses gold. Decide.
- 🟡 The 2x2 grid below map has corner brackets on each cell (top-left + bottom-right only — diagonal). Other site cards have 4 corners. Inconsistent.
- 🟡 Privacy note "Натискаючи кнопку, ви погоджуєтесь..." at 10px mono uppercase is *too small* for accessibility (compounded by `max-width: 240` + 0.14em tracking).
- 🟡 Form fields use `borderBottom: 1px rgba(31,27,23,0.22)` but focus state uses `focus-visible:border-[var(--gold)]` — Tailwind class targets `border` but inline style sets `borderBottom`. Class won't override. Focus visual likely broken.
- 🟢 Time-of-day select has 4 options; "Зараз / якомога швидше" first — good. But options outside working hours not flagged (e.g., "Вечір · 14:00–18:00" is mislabeled — 14–18 is afternoon, not evening in UA).
**Improvements:**
- Disable iframe pan/zoom (use `&iwloc=&dg=opt` URL params or wrap in a click-to-activate overlay) so custom pin never misaligns.
- Use `border-b` Tailwind class + `focus-visible:border-b-[var(--gold)]` so focus works.
- Increase privacy note to 12px, remove uppercase + heavy tracking — make it humble body type.
- Fix time label "Вечір" → "День · 14:00–18:00" or split into 3 ranges.
- Add 4 corners to cell cards (or remove brackets entirely to match cleaner Aesop language).

### C4. FAQ (5 items) — `:671–745`
**Spacing:** PaddingBlock 96. 2-col layout `[0.7fr_1.3fr]` left intro + right accordion stack.
**Hierarchy:** Eyebrow → H2 (32–52) "Часті *питання*" → 5 details rows with top-border hairlines + `+` button → expanded body.
**Visual interest:** This is the right FAQ pattern — single column rows with top-border, plus-icon that rotates 45° and fills gold on open. Editorial.
**Cohesion:** Excellent.
**Glitches:**
- 🟡 The 0.7fr intro column is shorter than the 5-row accordion — leaves a tall empty space below intro paragraph.
- 🟡 Question font size 20px is fine; but uses `cursor-pointer` without `:focus-visible` outline styling — keyboard users can't see focus on `<summary>`.
- 🟢 `<details>`/`<summary>` native — good. But no smooth animation on open (native instant). Consider framer collapse.
**Improvements:**
- Sticky the left intro on lg (`position: sticky; top: 96px`) so it floats alongside scroll.
- Add a small "Не знайшли відповідь? → Напишіть Олені" CTA below intro to fill the empty space.
- Add `:focus-visible` ring on summary.

---

## Cross-page consistency issues

| Issue | Where |
|---|---|
| 🟡 Card radius inconsistency: 4, 6, 8, 12, 14, 24px all used | All sections |
| 🟡 Primary CTA palette inconsistent: ink (Hero), coral (Margin, Manager-TG), gold (Contacts) | Home + Contacts |
| 🟡 `<Eyebrow>` component used in some sections, raw `<p>` in others (Partners, NextDrop) | Home |
| 🟡 H2 size cap inconsistent: 48, 52, 56, 64, 72, 80 — no clear scale | All |
| 🟡 Stat groups: 4-stat (Hero), 3-stat (Manifesto) → pick one motif | Home |
| 🟡 Coral accent overused: HIT badge, FAQ "01.", Telegram CTA, district dot, MarginCalc CTA | Home |
| 🟢 Aspect ratios: 4/5 (Manifesto, Showcase), 4/3 (NextDrop), 5/4 (Contacts map) | All |

---

## Totals

- 🔴 Critical: 3
- 🟡 Polish: 60+
- 🟢 Nice-to-have: ~15

## Top 5 critical / highest-impact

1. 🔴 **MarginCalcSection paddingBlock 32–56px** — breaks page rhythm violently. Surrounded by 96–120 sections.
2. 🔴 **NextDrop placeholder "Очікуємо фото"** — visible to users, looks unfinished.
3. 🔴 **Contacts map custom pin can misalign with iframe pan** — misleading users about workshop location.
4. 🟡 **HowItWorks card decoration overload** (pill chip + giant outline number + ornament line + dashed border + 4 corner brackets) — breaks Aesop minimalism more than any other block.
5. 🟡 **ManagerSection duplicate name/role + coral primary CTA** — duplication + palette inconsistency in the most human moment.

## 1-line verdict per section

- **Hero** — Strong editorial bones, tame the `<br/>` orphan lines.
- **HowItWorks** — Beautiful intent, too many ornaments per card. Strip 2–3.
- **ProductionTicker** — Works as dark seal; add edge fades + swap coral dot for gold ✦.
- **ManifestoStrip** — Best block on page. Just unsquash the padding.
- **MarginCalcSection** — Tight padding + interactive widget feels SaaS in an editorial site. Major rework.
- **PopularShowcase** — Solid; slow marquee, simplify eyebrow, unify radius.
- **DeliverySection** — Rich; unify card radius, fix flex-wrap/scroll conflict, gold > coral chips.
- **PartnersSection** — Weakest. Pill-tag cloud → editorial named tiles.
- **NextDrop** — Either ship photos or hide. Reduce coral.
- **FAQ** — Move to single column with top-borders (mirror Contacts FAQ).
- **ManagerSection** — Remove duplicate name; differentiate CTA hierarchy.
- **Contacts Hero** — Editorial peak; swap raw `<img>` for next/image, unify CTA palette with home.
- **Channels** — Good; un-break newlines in phone/email values; show copy icon on touch.
- **Form + Workshop** — Fix focus-visible style (border-b mismatch); lock map pan so pin stays aligned.
- **Contacts FAQ** — Right pattern; sticky the intro column.
