# FTX — "Cửa sau" (The Back Door)

Scroll-driven explainer (event tab) about the collapse of the FTX exchange in November 2022.
Layout: an elevator ride down one building (its own engine, not the shared slide template). The cover is the roof
with the FTX sign; each chapter is a floor (6 → B3), stencilled on the wall with a giant outlined floor number.
Between floors the steel doors close, a seven-segment display counts down, and they open on the next floor; within a
floor the wall sign is swapped. The shaft column (left; a strip on phones) holds the display, two gauges (FTT price,
customer money moved to Alameda) and a brass button panel for jumping floors. Each screen: a glass wall onto the
room (the drawing) + a screwed-on wall sign + two linked labels (what was said, what was underneath).
Drawings keep the cutaway metaphor (FTX shopfront, customers' vault, hidden pipe to Alameda) and the FTT tower.
Character: chị Hà (illustrative). Font: Archivo.

Build: `NEXT_PUBLIC_BASE_PATH=/mi-a7k2x9/ftx npm run build`, then copy `out/` to `public/ftx/`.
Content: `src/data/story.ts` (VI/EN), sources: `src/data/references.ts`, drawings: `src/components/scenes.tsx`.
Images in `public/`: FTX logo, FTT logo, Alameda Research logo and the Sam Bankman-Fried illustration, supplied by the editor.
