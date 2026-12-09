# NEAR — The Pay Envelope (Phong bì lương)

A scroll-driven, bilingual (EN/VI) explainer of NEAR Protocol and the NEAR coin for people new to crypto, built to the series' shared design prompt. Part of the mi-a7k2x9 series.

**Live:** https://xuannphuoc007.github.io/mi-a7k2x9/near/

Design (direction 2 of 3, chosen by the reviewer): an editorial, magazine look on ivory paper with Fraunces display type. In 2018 an AI start-up couldn't get wages to students abroad — the pay envelope was refused by bank after bank — so the founders built their own post office for money. Money is a letter in an envelope; wallet names are addresses (vy.near); the shared ledger is the post office's logbook; each new page is a postmark; NEAR Intents is the counter that forwards letters to 35 other networks; AI assistants are couriers who pay the postage. Big figures land like rubber stamps over a postmark wave; each new screen is a sheet of paper laid on top; a dashed postal route with one postmark per chapter shows reading progress.

A cover plus 9 chapters × 3 screens (what it is, how NEAR began, Vy sends money to Phong, fees and mistakes, swapping between networks, NEAR and AI, who decides, risks, the NEAR coin in short).

Writing rule (Dec 2026 revision): the envelope/post-office image lives in the pictures only; the words say things directly in everyday language, with no crypto jargon. Pictures follow what Vy and Phong actually do, step by step, instead of charts.

## Build

```bash
npm install
NEXT_PUBLIC_BASE_PATH=/mi-a7k2x9/near npm run build   # static export in out/
```

Copy `out/` to `public/near/` in the mi-a7k2x9 repo, then run `python scripts/inject_catalog.py` from the repo root.

## Content

- `src/data/story.ts` — every screen's text (EN/VI), scene key and paper tone.
- `src/data/references.ts` — dated sources, shown in the footer (accessed 9 Dec 2026).
- `src/components/scenes.tsx` — one SVG illustration per screen (600 × 420, labels ≥ 26 units).
- The NEAR logo in `public/` is the image supplied by the reviewer, made transparent.
