/** The blueprint world: one floor plan of an imaginary "Binance building", in world units (2400 × 1500). */
export const WORLD = { w: 2400, h: 1500 };

export type Rect = { x: number; y: number; w: number; h: number };
export type RoomKey = "A" | "C" | "AI" | "B" | "SAFU" | "SIGN" | "VAULT";

export const BUILDING: Rect = { x: 340, y: 80, w: 1700, h: 1320 };

export const ROOMS: Record<RoomKey, Rect & { vi: string; en: string }> = {
  A: { x: 420, y: 150, w: 420, h: 360, vi: "KỸ SƯ A · NHÓM VÍ", en: "ENGINEER A · WALLETS" },
  C: { x: 920, y: 150, w: 420, h: 300, vi: "KỸ SƯ C", en: "ENGINEER C" },
  AI: { x: 920, y: 560, w: 420, h: 300, vi: "TRỢ LÝ AI NỘI BỘ", en: "INTERNAL AI HUB" },
  B: { x: 420, y: 880, w: 420, h: 420, vi: "KỸ SƯ B", en: "ENGINEER B" },
  SAFU: { x: 920, y: 980, w: 420, h: 320, vi: "QUỸ SAFU", en: "SAFU FUND" },
  SIGN: { x: 1420, y: 150, w: 440, h: 400, vi: "PHÒNG MÁY KÝ", en: "SIGNING ROOM" },
  VAULT: { x: 1420, y: 680, w: 560, h: 620, vi: "KÉT VÍ NÓNG", en: "HOT-WALLET VAULT" },
};

/** outside the building */
export const AD: Rect = { x: 30, y: 180, w: 250, h: 160 };
export const JOB: Rect = { x: 30, y: 960, w: 250, h: 180 };
export const WANTED: Rect = { x: 2090, y: 110, w: 270, h: 380 };

/** the ten exit doors on the vault's right wall, top to bottom */
export const CHAINS = ["XRP", "Solana", "Optimism", "Bitcoin", "Tron", "Ethereum", "Arbitrum", "Base", "Avalanche", "Polygon"];
export const doorY = (i: number) => 730 + i * 56;
export const DOOR_X = 1980;
/** lanes where digital dollars ran and got caught in the nets */
export const NET_LANES = [1, 4, 5];
export const NET_X = 2235;

/** the customers' withdrawal gate, bottom wall */
export const GATE = { x: 1640, y: 1400 };

/**
 * Cameras: (cx, cy) is the point the flashlight is held on; vw is how many world units should fill the map pane.
 * On phones the pane is smaller, so cameras zoom in a bit more (see Stage).
 */
export type Cam = { cx: number; cy: number; vw: number };
export const CAMS = {
  all: { cx: 1200, cy: 760, vw: 2480 },
  vault: { cx: 1700, cy: 990, vw: 980 },
  sign: { cx: 1640, cy: 350, vw: 760 },
  people: { cx: 880, cy: 730, vw: 1460 },
  ad: { cx: 420, cy: 320, vw: 1000 },
  A: { cx: 630, cy: 330, vw: 720 },
  Amap: { cx: 880, cy: 500, vw: 1220 },
  job: { cx: 330, cy: 1040, vw: 900 },
  jobB: { cx: 450, cy: 1070, vw: 1080 },
  B: { cx: 630, cy: 1090, vw: 720 },
  AI: { cx: 880, cy: 660, vw: 1300 },
  C: { cx: 1130, cy: 300, vw: 760 },
  signVault: { cx: 1700, cy: 720, vw: 1150 },
  doors: { cx: 1960, cy: 990, vw: 900 },
  lanes: { cx: 2090, cy: 990, vw: 1080 },
  nets: { cx: 2150, cy: 990, vw: 880 },
  safu: { cx: 1300, cy: 1100, vw: 1100 },
  gates: { cx: 1640, cy: 1220, vw: 1000 },
  wanted: { cx: 2200, cy: 330, vw: 760 },
  fog: { cx: 2230, cy: 980, vw: 960 },
  back: { cx: 1950, cy: 1000, vw: 1200 },
} satisfies Record<string, Cam>;
export type CamKey = keyof typeof CAMS;

/** the thief's trail, as polylines revealed at a given screen (flat index: cover = 0, chapter c screen s = 1 + 3c + s) */
export const at = (c: number, s: number) => 1 + 3 * c + s;
export const TRAIL: { from: number; pts: [number, number][] }[] = [
  { from: at(1, 0), pts: [[155, 340], [155, 420], [380, 420], [380, 330], [600, 330]] },
  { from: at(2, 0), pts: [[155, 1140], [155, 1200], [380, 1200], [380, 1090], [600, 1100]] },
  { from: at(3, 1), pts: [[620, 1100], [880, 1100], [880, 710], [1130, 710]] },
  { from: at(3, 1), pts: [[1130, 710], [880, 710], [880, 400], [640, 360]] },
  { from: at(3, 1), pts: [[1130, 710], [1130, 330]] },
  { from: at(4, 1), pts: [[1130, 300], [1380, 300], [1380, 350], [1620, 350]] },
  { from: at(4, 2), pts: [[1640, 400], [1640, 620], [1700, 620], [1700, 880]] },
];

/** where the faceless shadow stands on each screen (null = nowhere to be seen) */
export const SHADOW: Record<number, [number, number] | null> = {};
(() => {
  const s = (c: number, i: number, p: [number, number] | null) => (SHADOW[at(c, i)] = p);
  s(0, 0, null); s(0, 1, null); s(0, 2, [290, 720]);
  s(1, 0, [215, 580]); s(1, 1, [295, 640]); s(1, 2, [295, 640]);
  s(2, 0, [300, 1345]); s(2, 1, [300, 1345]); s(2, 2, [790, 1290]);
  s(3, 0, [790, 1290]); s(3, 1, [980, 850]); s(3, 2, [480, 500]);
  s(4, 0, [990, 440]); s(4, 1, [1470, 540]); s(4, 2, [1500, 650]);
  s(5, 0, [2060, 690]); s(5, 1, [2250, 1290]); s(5, 2, [2250, 1290]);
  s(6, 0, [2300, 900]); s(6, 1, [2300, 900]); s(6, 2, [2300, 900]);
  s(7, 0, null); s(7, 1, [2370, 1010]); s(7, 2, [2370, 1010]);
  s(8, 0, [2370, 1010]); s(8, 1, [2370, 1010]); s(8, 2, [2370, 1010]);
})();
