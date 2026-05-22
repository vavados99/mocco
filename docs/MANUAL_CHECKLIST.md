# Mocco — Plan 1 manual checklist

Run `npm run dev` and verify each item.

## Visuals
- [ ] Cursor bean visible on desktop, follows mouse smoothly
- [ ] Cursor magnetic-snaps to nav links, CTAs, best-seller cards
- [ ] Hero 3D dessert renders (GLB or torus knot fallback) and rotates slowly
- [ ] Hero counters tween from 0 to target on load (6 / 48+ / 1200+)
- [ ] Hero LiquidChocolate shader visible bottom-right, animating
- [ ] Sugar particles drift around hero dessert
- [ ] Manifesto kinetic heading reveals line-by-line on scroll-in
- [ ] Manifesto headline weight increases as it scrolls past viewport
- [ ] Best-sellers reel scrolls horizontally on desktop ≥1024px
- [ ] Best-sellers stacks vertically on mobile
- [ ] Margin calc updates result live on slider/input change
- [ ] Honest teaser counter years tween in (2026/2027/2028)
- [ ] Care strip renders 6 gestures with icons
- [ ] Logistics 3 day cards show Пн/Ср/Пт
- [ ] FinalCTA shows kinetic "Випікаємо для вашого меню."
- [ ] Footer shows phone +38 050 502 37 95, email bakery24.ua@gmail.com, address пров. Ярмарковий, 3
- [ ] Footer cert badges visible: HACCP / ISO 22000 / БЕЗ ГМО / MOCCO HONEST
- [ ] Header transparent over hero, becomes solid + smaller after scroll

## Behavior
- [ ] All buttons have visible focus ring on Tab navigation
- [ ] Skip-link visible on first Tab press
- [ ] Mobile (375px viewport): no horizontal scroll, hero stacks vertically, no broken layouts
- [ ] `prefers-reduced-motion`: all animations stop, content visible in final state
- [ ] Slow connection (DevTools throttle 3G + 4× CPU): page still usable, shaders/3D fall back to static

## Deferred (out of Plan 1 scope — covered in Plans 2-6)
- [ ] Catalog page — Plan 2
- [ ] Product page — Plan 2
- [ ] Quote/cart — Plan 3
- [ ] About / Honest full page — Plan 4
- [ ] Logistics full page — Plan 5
- [ ] Contacts — Plan 5
- [ ] B2B portal — Plan 6
- [ ] Real GLB hero dessert model — pending artwork
- [ ] Real photos for partner interior shots — pending photo session
- [ ] Real PP Editorial New + Söhne fonts — pending license decision
