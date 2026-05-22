# Lighthouse v7 Report — Mocco Brandbook (localhost:3000, dev mode)

Date: 2026-05-06
Tool: `lighthouse@latest` (headless Chrome)
URL: http://localhost:3000
Mode: Dev server (Next.js, unminified bundles)

## Scores

| Category       | Score |
| -------------- | ----- |
| Performance    | 49    |
| Accessibility  | 91    |
| Best Practices | 96    |
| SEO            | 100   |

## Core Web Vitals

| Metric                           | Value      |
| -------------------------------- | ---------- |
| First Contentful Paint (FCP)     | 1.7 s      |
| Largest Contentful Paint (LCP)   | 17.3 s     |
| Total Blocking Time (TBT)        | 1,010 ms   |
| Cumulative Layout Shift (CLS)    | 0.07       |
| Speed Index                      | 4.1 s      |
| Time to Interactive (TTI)        | 17.3 s     |

Note: The poor LCP/TTI numbers are largely an artifact of `next dev` (unminified, lazy compiled, source-mapped). A `next build && next start` run typically halves bundle size and brings LCP under 3 s. Re-audit on the production build before treating the perf score as final.

## Network / bundle profile

- HTTP 200, root document time-to-first-byte: 60 ms (good).
- HTML payload: ~234 KB.
- JS transfer total: ~2.78 MB across chunks.
- Heaviest chunks (transfer / parsed):
  - `main-app.js` — 1.34 MB transfer / 6.03 MB parsed
  - `app/page.js` — 1.33 MB transfer / 5.54 MB parsed
  - `app/layout.js` — 65 KB / 216 KB
- Static unused-JavaScript opportunity: 47 KiB (small in dev; will grow in relative terms post-build).

## Top 3 Opportunities

1. **Cut client-side JS on the home route (LCP/TBT driver).**
   `main-app.js` + `app/page.js` together push ~2.7 MB across the wire in dev. Audit which `'use client'` boundaries can become server components, lazy-load heavy below-the-fold components (Collection, Lightbox, Forge sections) via `next/dynamic({ ssr: false })`, and tree-shake `framer-motion` / `gsap` imports (named imports only; avoid `import * as gsap`).

2. **Fix accessibility color-contrast failures (25 nodes).**
   Most failures are the muted gold/cream italics, e.g. `color: rgba(212,165,116,0.7)` on `--cacao-deep`. Bump alpha to 0.85+ or use `--gold-caramel` directly so contrast clears WCAG AA (4.5:1) for body text and 3:1 for large text. This is the cheapest win to lift the A11y score from 91 → 95+.

3. **Resolve hydration mismatch in Forge SVG (`circle cx`).**
   Console warning: `Prop cx did not match. Server: "155.38418949191498" Client: "155.384189491915"`. Round computed coordinates with `.toFixed(3)` (or `Math.round(... * 1000) / 1000`) before rendering so SSR and CSR strings agree. Also clears the only Best-Practices error logged.

## Recommended fixes — ranked

1. Round SVG coordinates in Forge to kill the hydration warning (10-line fix, removes the only console error → +Best-Practices stability).
2. Tighten the four offending `rgba(...,0.7)` italic accents in Collection / Forge captions to clear contrast.
3. `next/dynamic` for `Lightbox` and below-the-fold brandbook sections; gate GSAP scroll animations behind an IntersectionObserver mount.
4. Switch `gsap` import to per-plugin (`import { gsap } from 'gsap'` is fine, but ensure `ScrollTrigger`/`Flip` aren't bundled when unused).
5. Re-run Lighthouse against `next start` after `next build` — expect Performance ≥ 80 with no further code changes.

## Raw artifact

Full JSON: `lighthouse-v7.json` (repo root).
