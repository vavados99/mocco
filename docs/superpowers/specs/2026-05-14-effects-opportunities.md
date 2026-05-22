# Effects Opportunity Inventory
_Date: 2026-05-14 · Scope: home page (`app/page.tsx`) · Constraint: editorial Aesop × Kinfolk restraint_

Inventory only — no implementation. References to existing motion primitives are noted to encourage reuse over new code.

Existing primitives already in repo (reuse first):
- `components/motion/CountUp.tsx` (countup.js, lazy, IntersectionObserver, reduced-motion safe)
- `components/motion/Reveal.tsx` (framer fade-up, viewport-once, reduced-motion safe)
- `components/motion/MagneticButton.tsx` (cursor proximity translate, reduced-motion safe)
- `components/motion/DropCap.tsx` (Fraunces italic gold first letter)
- `components/motion/ScrollProgress.tsx` (1-line gold bar, top, already mounted via `DeferredOverlays`)
- `components/motion/CursorBlob.tsx` (radial 200px, soft-light, desktop+hover only — already mounted globally — see note in anti-patterns)
- `components/motion/SmoothScroll.tsx` (Lenis)
- `components/motion/Typewriter.tsx` (currently passthrough; reusable shell)
- `components/visual/OrnamentDivider.tsx`, `Grain.tsx`, `MeshBackground.tsx` (last is **declared but unused**)

---

## Must-have (🔴) — signature additions
| # | Section | Effect | Cost | Risk |
|---|---|---|---|---|
| 1 | Hero stats grid (137 / 25 / 7 / 04:00) | Numbers count-up on viewport entry; '04:00' stays static (time literal). Reuse `CountUp`. | small | low — already in StatsRibbon pattern |
| 2 | ManifestoStrip stats (7 / 137 / 4.9) | Same count-up on entry; decimals=1 for 4.9. Reuse `CountUp`. | small | low |
| 3 | HowItWorks 4 cards | Staggered entrance reveal — opacity+y, 80ms delay between cards. Reuse `Reveal` with `delay={i*0.08}` like `NextDrop`. | tiny | low |
| 4 | ManifestoStrip photo (4:5) | Slow Ken Burns: scale 1.00→1.06 over ~20s, paused while off-screen via IntersectionObserver. CSS-only animation + `animation-play-state`. | small | low — GPU transform |
| 5 | Global page | Back-to-top pill — fixed bottom-right, gold/ink, opacity fade-in after scrollY > 600, click → smooth Lenis scroll. Also accessibility win. | small | low |

## Nice (🟡) — restrained polish
| # | Section | Effect | Cost | Risk |
|---|---|---|---|---|
| 6 | Hero photo (`cafe-tram-window.jpg`) | Subtle vignette overlay (radial dark 0%→18% at edges) — already has bottom gradient; deepens cinematic feel. CSS only. | tiny | low |
| 7 | Hero H1 `<em>відвідувача</em>` | Italic accent slow drift — 6s ease-in-out infinite, ±1.5px translateX. Reduced-motion off. | tiny | low if amplitude tiny — risky if >2px |
| 8 | Primary "Каталог" CTA in Hero | Wrap in `MagneticButton` (already exists, unused on Hero) — current button only has chevron translate. | tiny | low — primitive already tested |
| 9 | ManifestoStrip body paragraph | Add `DropCap` (already exists, unused) on first letter «М». Editorial signal. | tiny | low |
| 10 | HowItWorks card hover | Soft lift: translateY -2px + shadow deepen over 500ms (already has transition); add micro gold corner-bracket fill on hover (currently static). | tiny | low |
| 11 | PopularShowcase card | Image Ken Burns on hover (scale 1.00→1.04 over 1.2s) inside fixed-aspect frame. Pause on mobile. | tiny | low |
| 12 | Hero CTA secondary "Дегустація" | Gold-line draw — underline animates left→right on hover (transform: scaleX origin-left). | tiny | low |
| 13 | Section reveals — Manifesto / DeliverySection / FAQ | Currently isolated `Reveal` calls; add a tiny gold scaleX divider (1px line) drawn at top of each section on viewport entry — visual "chapter beat". | small | low |
| 14 | Hero stats vertical/horizontal grid | Stagger-fade-in stats (after H1 mask reveal completes) — opacity 0→1, y 8→0, 80ms apart. | tiny | low |
| 15 | Manager card photo (Olena) | Focal-point shift on hover — object-position pans 50%→48% over 800ms. Subtle "alive" feel for portrait. | tiny | low |
| 16 | Page-numeral gutter (II / III / IV) | Aesop-style Roman numeral fixed in left gutter, opacity 35%, JetBrains Mono, switches per section via IntersectionObserver. Desktop ≥1280px only. | medium | medium — risk of clutter; needs A/B sanity |

## Polish-only (🟢) — only if budget remains
| # | Section | Effect | Cost | Risk |
|---|---|---|---|---|
| 17 | Global body | Paper-grain texture overlay — second very-low-opacity (3%) SVG noise tile, layered with existing Grain at fixed scale (mimics Aesop print stock). | tiny | low |
| 18 | Hero | Reintroduce `MeshBackground` (already in repo, unused) behind text column at **opacity 5%**, masked off the photo. Pure decoration. | tiny | medium — only if it doesn't compete with photo |
| 19 | Hero H1 | Letter-spacing breathing — `letter-spacing: -0.022em ↔ -0.020em` over 8s. Imperceptibly alive. | tiny | medium — must be invisible-subtle or feels "broken" |
| 20 | ProductionTicker (dark) | Soft scroll-linked horizontal-light wash (linear gradient passes left→right with scroll position). Only on dark sections. | medium | medium — RAF cost; perf if not throttled |
| 21 | FAQ accordion | Chevron rotates with spring; add hairline gold underline grow on open. | tiny | low |
| 22 | DeliverySection map | Pulsing dot per district, staggered, 4s loop. Already has VanHeadlights — risk of competing motion. | small | medium — motion budget |
| 23 | Hero photo caption (mono caps) | Caret-cursor blink at end of "пров. Ярмарковий · Харків" — subtle film-set vibe. | tiny | low |
| 24 | ManagerSection | Live "next delivery window" countdown chip (e.g. "Наступна доставка — Ср, 4:00 · через 17 год"). Reuse existing `online()` helper pattern. | medium | low |
| 25 | Global page | Section IDs already exist (`#advantages`, `#delivery`, `#manager`, `#faq`); ensure Lenis intercepts hash links for smooth anchor scroll (currently SmoothScroll mounts but anchor behaviour not verified). | tiny | low |
| 26 | Hero | Photo-curtain reveal on first paint — gold line sweeps left→right over 600ms unveiling the photo. Once-per-session via sessionStorage. | small | medium — may compete with H1 mask reveal; test sequence |
| 27 | Skip-link a11y | Already present in `layout.tsx` ("До основного контенту") — verify `:focus-visible` styling looks editorial (gold ink underline). Audit-only. | tiny | n/a |

---

## Anti-patterns to avoid
- **CursorBlob on bright sections** — currently `CursorBlob` mounts globally via `DeferredOverlays`. The brief says "dark sections only (Ticker + Contacts hero), opacity 8%". Today it runs everywhere at 18% alpha with `mix-blend-soft-light` — too visible on the cream `--bg`. **Action: scope it to dark backgrounds** (data-attribute on section root + check on rAF tick), not duplicate.
- Scroll-jacking — never override native scroll velocity; Lenis OK because it preserves direction & momentum.
- Parallax >8% or >40px translate — current Hero is 40px max, fine. Don't add more.
- Cursor confetti, sparkles on click, tilt cards beyond 3°.
- Heavy filter chains (`blur` > 24px, multiple `backdrop-filter` stacked) — already one in header, don't multiply.
- Letter-by-letter manifesto quote reveal — too theatrical for Aesop tone; H1 mask reveal already covers that beat.
- Auto-playing audio/video — none planned, keep it that way.
- Lottie / R3F / GSAP — explicitly forbidden per constraints.
- "Live now" badges flashing — manager online dot already pulses; one motion source is enough.
- Drop-cap on every paragraph — only the manifesto opener (#9), not body text everywhere.

---

## Prioritized top-5 ship list
1. **Hero stats count-up** (#1) — biggest "premium feel" lift; reuses `CountUp`; zero new deps; tied to existing scroll-in beat.
2. **HowItWorks card stagger reveal** (#3) — single `Reveal` wrap per card; cards currently slam in cold; the most visible "missing motion" on the page.
3. **Manifesto Ken Burns + drop-cap** (#4 + #9) — pairs editorial-print signal (drop-cap) with cinematic photo breath; together they signal "this is curated, not template".
4. **Back-to-top pill** (#5) — UX win + Aesop-style minimal pill; one new tiny component; respects long page.
5. **CursorBlob scoping fix** (anti-pattern #1 above) — small change, big restraint win; today the blob is too loud on cream sections. Add `data-tone="dark"` opt-in, render only over those.

Honourable mentions for v2: Magnetic Hero CTA (#8), Manifesto stats count-up (#2), HowItWorks card hover bracket-fill (#10).

---

## Estimated cost roll-up
- Bundle JS: top-5 ships add **~0 KB net** (CountUp/Reveal/MagneticButton/Lenis already shipped; back-to-top ≈ 0.6 KB; Ken Burns is CSS-only).
- LCP impact: **none** — all opportunities are below-the-fold or non-critical-path. Hero H1 / hero photo paths untouched.
- INP / motion budget: stays under typical 16ms frame budget; the heaviest item (#20 scroll-linked gradient) is intentionally Polish-only and would be throttled to one rAF/frame.
- A11y: all items must read `prefers-reduced-motion` (existing primitives already do).
- Bundling note: `countup.js` is dynamic-imported inside `CountUp` — adopting #1 and #2 does **not** grow the main chunk.

## Counts
- 🔴 Must-have: **5**
- 🟡 Nice: **11**
- 🟢 Polish-only: **11**
- Total: **27 opportunities**
