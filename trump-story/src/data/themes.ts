/** Each chapter is its own room in the casino: felt colour, accent, and an ambient decoration layer. */
export type Deco = "suits" | "chipsfall" | "bokeh" | "dust" | "rings" | "stars" | "spotlight" | "golddust" | "rays";

export type Theme = { f: [string, string, string]; accent: string; deco: Deco };

export const themes: Record<string, Theme> = {
  cover: { f: ["#11543f", "#0b3d2e", "#052019"], accent: "#d4af37", deco: "suits" },
  open: { f: ["#11543f", "#0b3d2e", "#052019"], accent: "#d4af37", deco: "suits" },
  meme: { f: ["#5d1322", "#3a0a11", "#1c0407"], accent: "#ff8d7e", deco: "chipsfall" },
  vip: { f: ["#4d1532", "#2e0b1d", "#14040d"], accent: "#f1b25c", deco: "bokeh" },
  rules: { f: ["#3b311d", "#26210e", "#110c05"], accent: "#e8c766", deco: "dust" },
  vault: { f: ["#0e4046", "#09282c", "#041415"], accent: "#8fd8c8", deco: "rings" },
  elon: { f: ["#182552", "#0e1533", "#060918"], accent: "#9db9ff", deco: "stars" },
  loudspeaker: { f: ["#262e1a", "#141b0f", "#080b05"], accent: "#ff5a4e", deco: "spotlight" },
  count: { f: ["#2e240c", "#1b1407", "#0b0802"], accent: "#f1d27a", deco: "golddust" },
  cashout: { f: ["#166353", "#0d4236", "#06211b"], accent: "#9fe0ba", deco: "rays" },
};
