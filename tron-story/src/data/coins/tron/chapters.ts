/**
 * TRON for beginners — chapter layout. `beats` are fractions of the chapter's scroll
 * where a new text card lands and the stage moves to its next step.
 */
export type ChapterConfig = { id: string; act: number; color: string; beats: number[]; height: number };

const THREE = [0.0, 0.25, 0.5];

/** palette: TRON red + charcoal on warm paper, with a few state accents */
export const C = {
  red: "#ef0027",
  deep: "#b8001e", // readable red for text
  rose: "#ffe3e8",
  ink: "#1d1b22",
  char: "#2e2b35",
  mute: "#6d6873",
  line: "#ece4df",
  paper: "#fbf6f2",
  teal: "#26a17b", // USDT green
  tealD: "#14805f",
  blue: "#2f6fe0",
  amber: "#f0a020",
  fire: "#ff6a2b",
  violet: "#7b4bd6",
  ok: "#1b9e6a",
  warn: "#d6403a",
};

export const chapters: ChapterConfig[] = [
  { id: "what", act: 0, color: C.red, beats: THREE, height: 3.4 },
  { id: "send", act: 0, color: C.teal, beats: THREE, height: 3.4 },
  { id: "fuel", act: 1, color: C.fire, beats: THREE, height: 3.4 },
  { id: "stake", act: 1, color: C.blue, beats: THREE, height: 3.4 },
  { id: "sr", act: 1, color: C.violet, beats: THREE, height: 3.4 },
  { id: "usdt", act: 2, color: C.tealD, beats: THREE, height: 3.4 },
  { id: "sun", act: 2, color: C.deep, beats: THREE, height: 3.4 },
  { id: "risks", act: 3, color: C.warn, beats: THREE, height: 3.4 },
  { id: "trx", act: 4, color: C.red, beats: THREE, height: 3.4 },
  { id: "verdict", act: 4, color: C.ok, beats: THREE, height: 3.4 },
];

export const CHAPTER_COUNT = chapters.length;
export const FINALE = CHAPTER_COUNT - 1;

export function chapterIndex(id: string) {
  return chapters.findIndex((c) => c.id === id);
}

/** current chapter, beat and in-chapter progress for a story coordinate g */
export function beatAt(g: number) {
  const gg = Math.max(0, Math.min(CHAPTER_COUNT - 1e-6, g));
  const ch = Math.floor(gg);
  const p = gg - ch;
  const bs = chapters[ch].beats;
  let beat = 0;
  for (let i = 0; i < bs.length; i++) if (p >= bs[i] - 0.02) beat = i;
  return { ch, beat, p };
}
