# TON & Gram — Money that travels by message (Tiền đi bằng tin nhắn)

A scroll-driven, bilingual (EN/VI) explainer of the TON network and its coin Gram (called Toncoin until 15 June 2026), for people new to crypto, built to the series' shared design prompt. Part of the mi-a7k2x9 series.

**Live:** https://xuannphuoc007.github.io/mi-a7k2x9/ton/

Design (direction 1 of 3, chosen by the reviewer): the whole page is a chat. Each screen's picture is a short conversation that plays by itself (scrolling pushes it ahead): Vy and Phong send money like a message, grey pills are system notes, delivery ticks show what's done. The big figure on each screen pops in like a sent message; moving to the next screen slides a new chat in from the right; the chapter rail is a row of round chat avatars.

A cover plus 9 chapters × 3 screens: what TON is (and Gram, and Telegram), what runs inside the chat app, Vy sends Phong money, fees and the exchange memo, who runs it, the main history (SEC refund → community → Telegram's 2026 return), risks (DOGS outage, Durov, the frozen 1.08B unlocking in Feb 2027), the Gram coin and its price, in short.

Writing rule: words stay direct and everyday with no crypto jargon; a real name appears only in a small "On the wallet: …" tag when readers will meet it.

## Build

```bash
npm install
NEXT_PUBLIC_BASE_PATH=/mi-a7k2x9/ton npm run build   # static export in out/
```

Copy `out/` to `public/ton/` in the mi-a7k2x9 repo, then run `python scripts/inject_catalog.py` from the repo root.

## Content

- `src/data/story.ts` — every screen's text (EN/VI), chat name, scene key and wallpaper tone.
- `src/data/references.ts` — dated sources, shown in the footer (accessed 9 Dec 2026). Price: CoinMarketCap, 8 Dec 2026.
- `src/components/scenes.tsx` — one SVG conversation per screen (600 × 420).
- `public/ton-logo.png`, `public/telegram-logo.png` — the marks supplied by the reviewer, cropped to the round symbol.
