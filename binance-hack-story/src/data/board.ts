/**
 * The investigation board: one corkboard in a dark room, world units.
 * Nine chapter clusters (3 × 3, snaking left→right, right→left, left→right), each with an index card on top and
 * three polaroids, one per screen. A red string runs from pin to pin in story order.
 */
export const PW = 460; // polaroid width
export const PH = 540; // polaroid height
export const PHOTO = { x: 20, y: 20, w: 420, h: 400 };
const CW = 1720; // cluster column width
const RH = 1060; // cluster row height
const X0 = 220;
const Y0 = 420;
export const WORLD = { w: X0 * 2 + CW * 3 - 200, h: Y0 + RH * 3 };

const ROT = [-3, 2.2, -1.6, 2.8, -2.4, 1.4, -1.2, 3, -2.6];

/** chapter c (0..8) → cluster origin */
export function clusterAt(c: number) {
  const r = Math.floor(c / 3);
  let col = c % 3;
  if (r === 1) col = 2 - col;
  return { x: X0 + col * CW, y: Y0 + r * RH, rtl: r === 1 };
}

/** flat screen index (1..27) → polaroid top-left + rotation */
export function polaroidAt(flat: number) {
  const n = flat - 1;
  const c = Math.floor(n / 3);
  const s = n % 3;
  const cl = clusterAt(c);
  const ss = cl.rtl ? 2 - s : s;
  return { x: cl.x + ss * 530, y: cl.y + (ss === 1 ? 80 : 0), rot: ROT[n % ROT.length] };
}

export const pinOf = (flat: number) => {
  const p = polaroidAt(flat);
  return [p.x + PW / 2, p.y + 16] as [number, number];
};
export const centerOf = (flat: number) => {
  const p = polaroidAt(flat);
  return [p.x + PW / 2, p.y + PH / 2 - 10] as [number, number];
};
/** index card for chapter c */
export function cardAt(c: number) {
  const cl = clusterAt(c);
  return { x: cl.x + 380, y: cl.y - 260, w: 760, h: 170, rot: c % 2 ? 1.2 : -1 };
}
