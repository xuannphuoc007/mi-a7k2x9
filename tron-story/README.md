# TRON — the dollar road (Con đường của đô la số) · poster edition

A scroll-driven, bilingual (EN/VI) explainer of TRON and TRX for people new to crypto, built to the series' shared design prompt (bold posters, plain words). Part of the mi-a7k2x9 series.

**Live:** https://xuannphuoc007.github.io/mi-a7k2x9/tron/

A cover plus 8 chapters × 3 full-screen posters. Each poster has one giant word or number, a one-line headline and a short plain-language line. Posters are sticky, so each new one slides over the last like turning a page.

## Build

```bash
npm install
NEXT_PUBLIC_BASE_PATH=/mi-a7k2x9/tron npm run build   # static export in out/
```

Copy `out/` to `public/tron/` in the mi-a7k2x9 repo. The shared catalog menu loads from `/mi-a7k2x9/catalog/catalog.js`.

## Content

- Poster text (EN/VI): `src/data/coins/tron/posters.ts`; graphics: `src/components/poster/Deco.tsx`; layout: `src/components/poster/Posters.tsx`.
- Sources: `src/data/coins/tron/references.ts` (accessed 9 Dec 2026), shown in the footer.
- Coin icon: cryptocurrency-icons 0.18.1 (CC0).

Educational content, not investment advice.
