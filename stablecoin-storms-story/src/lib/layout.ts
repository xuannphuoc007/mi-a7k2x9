import type { StormKind } from "@/data/story";
import type { Area } from "@/components/Radar";

export const TOP_H = 52;
export const TICK_H = 40;

export type Geo = { mobile: boolean; compact: boolean; vw: number; vh: number; panelW: number; mapH: number; area: Area; z0: number };

export const accentOf = (kind: StormKind | undefined, power = 0) =>
  kind === "hail" ? "#7b3fe4" : kind === "ice" ? "#1677c9" : kind === "storm" ? (power > 0.72 ? "#e0291f" : "#e06a00") : "#0b1d4d";
