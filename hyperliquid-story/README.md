# Hyperliquid — the rope & the cliff (Sợi dây & vách đá)

A scroll-driven, bilingual (EN/VI) explainer of Hyperliquid and HYPE for people new to crypto, built to the series' shared design prompt. Part of the mi-a7k2x9 series.

**Live:** https://xuannphuoc007.github.io/mi-a7k2x9/hyperliquid/

Design: the price is a mountain trail, a bet is a climber on a rope, borrowing more (leverage) brings the cliff (liquidation) closer, and the HLP fund is the safety net. A split-flap scoreboard shows the big numbers.

A cover plus 8 chapters × 3 screens (what it is, why it's busy, versus Binance, who runs it, history, risks, the HYPE coin, summary). The page is one fixed stage: each screen stands still for one screen of scrolling while its scene plays, then the trail "walks on" to the next one. The strip at the bottom shows the journey (one camp per chapter).

## Build

```bash
npm install
NEXT_PUBLIC_BASE_PATH=/mi-a7k2x9/hyperliquid npm run build   # static export in out/
```

Copy `out/` to `public/hyperliquid/` in the mi-a7k2x9 repo, then run `python scripts/inject_catalog.py` from the repo root.

## Content

- Text (EN/VI): `src/data/story.ts`; scenes: `src/components/scenes.tsx`; layout and scroll engine: `src/components/Stage.tsx`, `src/components/App.tsx`.
- Sources: `src/data/references.ts` (accessed 9 Dec 2026), shown in the footer.
- Hyperliquid mark redrawn from the brand identity for illustration.

Educational content, not investment advice.
