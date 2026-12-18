"use client";
/**
 * The long card table. Region 0 is the entrance (cover); region r = chapter r-1. Each region is a column of clusters
 * (one per screen) under a printed felt marking with the chapter name and a satirical "house rule".
 */
import { memo } from "react";
import { useI18n, type L } from "@/lib/i18n";
import { chapters, cover, type Prop } from "@/data/story";
import { ArrowLayer, Deco, PropView, type DecoKind, type Phase } from "./Props";

export const CW = 1500; // region width
export const CH = 800; // cluster pitch
export const TOPY = 420; // first cluster top
export const CLW = 1000;
export const CLH = 640;
export const REGIONS = chapters.length + 1;
export const WORLD_W = REGIONS * CW;
export const WORLD_H = TOPY + Math.max(...chapters.map((c) => c.screens.length)) * CH + 60;

export function clusterOrigin(region: number, s: number) {
  return { x: region * CW + 250 + (s % 2 ? 100 : -40), y: TOPY + s * CH };
}

/* ---------------------------------------------------------------- */
function FeltPrint({ region, title, rule }: { region: number; title: string; rule: string }) {
  const big = region === 0;
  const w = 1400;
  return (
    <svg
      width={w}
      height={360}
      viewBox={`0 0 ${w} 360`}
      style={{ position: "absolute", left: region * CW + (CW - w) / 2, top: 30, overflow: "visible", pointerEvents: "none" }}
      aria-hidden
    >
      <defs>
        <path id={`arc${region}`} d={`M90,300 Q700,${big ? -20 : 30} 1310,300`} />
      </defs>
      <path d={`M60,318 Q700,${big ? 0 : 50} 1340,318`} fill="none" stroke="rgba(230,196,87,0.28)" strokeWidth={4} />
      <path d={`M60,330 Q700,${big ? 12 : 62} 1340,330`} fill="none" stroke="rgba(230,196,87,0.18)" strokeWidth={2} />
      <text fill="rgba(240,206,110,0.34)" fontFamily="Playfair Display, serif" fontWeight={900} fontSize={big ? 104 : 86} letterSpacing={big ? 6 : 8}>
        <textPath href={`#arc${region}`} startOffset="50%" textAnchor="middle">
          {title}
        </textPath>
      </text>
      <text x={700} y={262} textAnchor="middle" fill="rgba(240,206,110,0.32)" fontFamily="JetBrains Mono, monospace" fontWeight={800} fontSize={30} letterSpacing={6}>
        {rule.toUpperCase()}
      </text>
    </svg>
  );
}

/* deterministic scatter of small objects around a cluster */
const DECO_SLOTS: [number, number][] = [
  [-190, 60],
  [1030, 40],
  [-170, 470],
  [1040, 470],
];
const KINDS: DecoKind[] = ["chip", "glass", "cards", "dice", "cigar", "chip"];
function decoFor(idx: number) {
  const out: { kind: DecoKind; x: number; y: number; r: number }[] = [];
  for (let j = 0; j < 4; j++) {
    if ((idx * 7 + j * 3) % 5 === 0) continue;
    const [x, y] = DECO_SLOTS[j];
    out.push({ kind: KINDS[(idx * 3 + j * 5) % KINDS.length], x, y: y + ((idx * 37 + j * 19) % 60), r: ((idx * 53 + j * 31) % 70) - 35 });
  }
  return out;
}

type ClusterProps = { idx: number; props: Prop[]; ox: number; oy: number; phase: Phase; k: number };
const Cluster = memo(function Cluster({ idx, props, ox, oy, phase, k }: ClusterProps) {
  return (
    <div style={{ position: "absolute", left: ox, top: oy, width: CLW, height: CLH }}>
      {decoFor(idx).map((d, i) => (
        <Deco key={i} {...d} />
      ))}
      {props.map((p, i) => (
        <PropView key={i} p={p} phase={phase} k={k} />
      ))}
      <ArrowLayer props={props} phase={phase} k={k} />
    </div>
  );
});

/* list of all clusters in reading order (cover first) */
export type Stop = { region: number; s: number; props: Prop[]; box: [number, number, number, number]; mbox: [number, number, number, number] };
export const STOPS: Stop[] = [
  { region: 0, s: 0, props: cover.props, box: [0, 0, CLW, CLH], mbox: cover.mbox },
  ...chapters.flatMap((c, ci) =>
    c.screens.map((sc, si) => ({
      region: ci + 1,
      s: si,
      props: sc.props,
      box: sc.box ?? ([0, 0, CLW, CLH] as [number, number, number, number]),
      mbox: sc.mbox ?? sc.box ?? ([0, 0, CLW, CLH] as [number, number, number, number]),
    })),
  ),
];

export default function Table({ shownIdx, k }: { shownIdx: number; k: number }) {
  const { lang } = useI18n();
  const T = (x: L) => x[lang];
  return (
    <>
      {/* the padded rail around the felt, and the dark room beyond it */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          left: -150,
          top: -150,
          width: WORLD_W + 300,
          height: WORLD_H + 300,
          borderRadius: 260,
          border: "110px solid #3b2113",
          boxShadow: "0 0 0 5000px #050e0a, inset 0 0 0 7px #b8912f, inset 0 0 90px rgba(0,0,0,0.55), 0 0 0 4px #1b0d06",
          background: "transparent",
          pointerEvents: "none",
        }}
      />
      <FeltPrint region={0} title={T(cover.title).toUpperCase()} rule={lang === "vi" ? "Chủ sòng: D. J. Trump · Mở cửa 17/1/2025" : "Proprietor: D. J. Trump · Open since Jan 17, 2025"} />
      {chapters.map((c, ci) => (
        <FeltPrint key={c.id} region={ci + 1} title={T(c.name).toUpperCase()} rule={T(c.rule)} />
      ))}
      {STOPS.map((st, i) => {
        const o = clusterOrigin(st.region, st.s);
        const phase: Phase = i < shownIdx ? "past" : i === shownIdx ? "on" : "future";
        return <Cluster key={i} idx={i} props={st.props} ox={o.x} oy={o.y} phase={phase} k={phase === "on" ? k : 0} />;
      })}
    </>
  );
}
