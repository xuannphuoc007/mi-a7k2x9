# SUI — The Water Network (Giọt nước)

A scroll-driven, bilingual (EN/VI) explainer of Sui and the SUI coin for people new to crypto, built to the series' shared design prompt. Part of the mi-a7k2x9 series.

**Live:** https://xuannphuoc007.github.io/mi-a7k2x9/sui/

Design: "sui" (水) means water. Every amount of money is a drop with its owner's name; older networks push every drop through one pipe, Sui lets drops that belong to different people flow in their own streams. Shared things (a swap counter) are pools where drops still queue. An outage is water that stops flowing; the Cetus case is a pool that was frozen. Big numbers fill with water from the bottom; each new screen rises in like a tide; a water gauge shows reading progress.

A cover plus 9 chapters × 3 screens (what it is, why it's fast, try it once, fees and mistakes, who runs it, history, risks, the SUI coin, in short).

## Build

```bash
npm install
NEXT_PUBLIC_BASE_PATH=/mi-a7k2x9/sui npm run build   # static export in out/
```

Copy `out/` to `public/sui/` in the mi-a7k2x9 repo, then run `python scripts/inject_catalog.py` from the repo root.

## Content

- Text (EN/VI): `src/data/story.ts`; scenes: `src/components/scenes.tsx`; layout and scroll engine: `src/components/Stage.tsx`, `src/components/App.tsx`.
- Sources: `src/data/references.ts` (accessed 9 Dec 2026), shown in the footer.
- Sui droplet mark redrawn from the brand identity for illustration.

Educational content, not investment advice.
