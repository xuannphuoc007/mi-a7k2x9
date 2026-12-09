# TRON — the dollar road (Con đường của đô la số)

A scroll-driven, bilingual (EN/VI) explainer of TRON and TRX for people new to crypto. Part of the mi-a7k2x9 series of crypto explainer sites.

**Live:** https://xuannphuoc007.github.io/mi-a7k2x9/tron/

Ten chapters, three steps each: what TRON is, Vy sends 100 USDT to Phong, bandwidth and energy, locking TRX, the 27 elected block producers, why so much USDT runs on TRON, Justin Sun's timeline, the risks, the TRX coin and a one-line verdict. A flat 2D stage (no 3D) sits on the left on desktop and on top on phones; text cards scroll on the right / below.

## Build

```bash
npm install
NEXT_PUBLIC_BASE_PATH=/mi-a7k2x9/tron npm run build   # static export in out/
```

Copy `out/` to `public/tron/` in the mi-a7k2x9 repo. The shared catalog menu loads from `/mi-a7k2x9/catalog/catalog.js` (script tag in `src/app/layout.tsx`).

## Content

- Story text: `src/data/coins/tron/story.ts`; scene labels and UI: `translations.ts`; chapter timing and colours: `chapters.ts`.
- Sources: `src/data/coins/tron/references.ts` (all accessed 9 Dec 2026).
- Coin icons: cryptocurrency-icons 0.18.1 (CC0).

Educational content, not investment advice.
