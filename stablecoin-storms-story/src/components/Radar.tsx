"use client";
/**
 * The radar map. Land is one big SVG moved by a camera (translate + scale). Storms, pins and tracks are drawn in
 * screen space on top, so their glow, labels and particles stay crisp at any zoom.
 */
import { memo } from "react";
import { asset } from "@/lib/asset";
import { places, type PlaceKey, type StormKind, type W, type L } from "@/data/story";

export const MAP_W = 3600;
export const MAP_H = 1800;
export const proj = (k: PlaceKey) => ({ X: (places[k].lon + 180) * 10, Y: (90 - places[k].lat) * 10 });

export type Cam = { X: number; Y: number; s: number };
export type Area = { top: number; w: number; h: number; cx: number; cy: number };
export type StormSpec = { at: PlaceKey; size: number; power: number; kind: StormKind; label: W; alpha: number; below?: boolean };
export type PinSpec = { at: PlaceKey; alpha: number };
export type TrackSpec = { from: PlaceKey; to: PlaceKey; alpha: number };

const toScreen = (k: PlaceKey, cam: Cam, a: Area) => {
  const p = proj(k);
  return { x: a.cx + (p.X - cam.X) * cam.s, y: a.cy + (p.Y - cam.Y) * cam.s };
};

const Land = memo(function Land({ small }: { small: boolean }) {
  const grat: string[] = [];
  for (let lon = -180; lon <= 180; lon += 15) grat.push(`M${(lon + 180) * 10},0V${MAP_H}`);
  for (let lat = -75; lat <= 75; lat += 15) grat.push(`M0,${(90 - lat) * 10}H${MAP_W}`);
  return (
    <div style={{ position: "relative", width: MAP_W, height: MAP_H, WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 7%, #000 88%, transparent 100%)", maskImage: "linear-gradient(to bottom, transparent 0%, #000 7%, #000 88%, transparent 100%)" }}>
      {/* NASA Blue Marble, equirectangular: the same projection as the storms and pins */}
      <img src={asset(small ? "/earth-sm.webp" : "/earth.webp")} alt="" width={MAP_W} height={MAP_H} style={{ position: "absolute", inset: 0, width: MAP_W, height: MAP_H, filter: "saturate(1.15) contrast(1.08) brightness(0.9)" }} />
      <svg width={MAP_W} height={MAP_H} viewBox={`0 0 ${MAP_W} ${MAP_H}`} aria-hidden style={{ position: "absolute", inset: 0 }}>
        <path d={grat.join("")} stroke="rgba(200,230,255,0.13)" strokeWidth={1} vectorEffect="non-scaling-stroke" fill="none" />
      </svg>
    </div>
  );
});

/** spiral arms of a storm, drawn once in a -100..100 box */
function arms(n: number, turn: number, r0: number, r1: number, wMax: number, phase: number) {
  const out: string[] = [];
  for (let j = 0; j < n; j++) {
    const phi = phase + (j * 2 * Math.PI) / n;
    const outer: string[] = [];
    const inner: string[] = [];
    const steps = 36;
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const th = phi + u * turn;
      const r = r0 + (r1 - r0) * u;
      const w = 2 + wMax * Math.sin(Math.PI * Math.min(1, u * 1.15));
      outer.push(`${((r + w / 2) * Math.cos(th)).toFixed(1)},${((r + w / 2) * Math.sin(th)).toFixed(1)}`);
      inner.unshift(`${((r - w / 2) * Math.cos(th + 0.12)).toFixed(1)},${((r - w / 2) * Math.sin(th + 0.12)).toFixed(1)}`);
    }
    out.push(`M${outer.join("L")}L${inner.join("L")}Z`);
  }
  return out.join("");
}
const ARMS_A = arms(4, Math.PI * 1.25, 10, 94, 30, 0);
const ARMS_B = arms(3, Math.PI * 1.0, 8, 66, 22, 0.9);

/** the radar colour painted over the cloud core: how severe the storm is */
function core(kind: StormKind, p: number) {
  if (kind === "ice") return { c: ["#b9e6ff", "#6cc2ff", "#3d95dc"], glow: "rgba(140,210,255,0.55)", label: "ice" };
  if (kind === "hail") return { c: ["#ff7ad9", "#c06bff", "#8a4dff"], glow: "rgba(190,100,255,0.5)", label: "hail" };
  if (p > 0.72) return { c: ["#ff2a3a", "#ff7a1a", "#ffd23a"], glow: "rgba(255,70,40,0.45)", label: "red" };
  if (p > 0.45) return { c: ["#ff7a1a", "#ffb02e", "#ffe066"], glow: "rgba(255,150,40,0.4)", label: "orange" };
  return { c: ["#ffc93a", "#ffe066", "#7ee0a6"], glow: "rgba(255,210,80,0.35)", label: "yellow" };
}

const BITS = [
  [0.18, 0.12, 0.0], [0.42, 0.05, 0.6], [0.7, 0.15, 1.3], [0.28, 0.35, 1.9], [0.62, 0.32, 0.9],
  [0.82, 0.4, 2.2], [0.12, 0.5, 1.5], [0.5, 0.55, 0.3], [0.35, 0.68, 2.6], [0.75, 0.62, 1.1],
];

function StormView({ s, x, y, d, lang, reduced }: { s: StormSpec; x: number; y: number; d: number; lang: L; reduced: boolean }) {
  const k = core(s.kind, s.power);
  const spd = s.kind === "ice" ? 30 - s.power * 8 : 18 - s.power * 8;
  const showBits = (s.kind === "hail" || s.kind === "ice") && !reduced && d > 120;
  const id = `w${s.at}${s.kind}`;
  const big = d > 110;
  const cloud = (suffix: string) => (
    <radialGradient id={id + suffix} cx="0" cy="0" r="98" gradientUnits="userSpaceOnUse">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="0.45" stopColor="#f6f9fd" />
      <stop offset="0.75" stopColor="#dfe7f2" stopOpacity="0.9" />
      <stop offset="1" stopColor="#c9d5e6" stopOpacity="0" />
    </radialGradient>
  );
  const tint = s.kind === "ice" ? "rgba(225,244,255,0.5)" : "rgba(255,255,255,0.35)";
  return (
    <div style={{ position: "absolute", left: x - d / 2, top: y - d / 2, width: d, height: d, opacity: s.alpha, pointerEvents: "none" }}>
      {/* shadow of the cloud mass on the sea */}
      <div style={{ position: "absolute", inset: "-8%", borderRadius: "50%", background: "radial-gradient(circle, rgba(0,10,30,0.35) 0%, transparent 65%)", transform: "translate(4%, 6%)" }} />
      <div style={{ position: "absolute", inset: "-26%", borderRadius: "50%", background: `radial-gradient(circle, ${k.glow} 0%, transparent 58%)` }} />
      <div className="breathe" style={{ position: "absolute", inset: 0 }}>
        <div style={{ position: "absolute", inset: "8%", borderRadius: "50%", background: `radial-gradient(circle, ${tint} 0%, rgba(255,255,255,0.12) 55%, transparent 72%)`, filter: big ? "blur(6px)" : "blur(2px)" }} />
        <div className="spin" style={{ position: "absolute", inset: 0, ["--spd" as string]: `${spd}s` }}>
          <svg viewBox="-100 -100 200 200" width={d} height={d} style={{ display: "block", overflow: "visible", filter: big ? "blur(2.6px)" : "blur(0.8px)" }}>
            <defs>{cloud("a")}</defs>
            <path d={ARMS_A} fill={`url(#${id}a)`} opacity="0.92" />
          </svg>
        </div>
        <div className="spin" style={{ position: "absolute", inset: "6%", ["--spd" as string]: `${spd * 0.7}s` }}>
          <svg viewBox="-100 -100 200 200" width={d * 0.88} height={d * 0.88} style={{ display: "block", overflow: "visible", filter: big ? "blur(1.6px)" : undefined }}>
            <defs>{cloud("b")}</defs>
            <path d={ARMS_B} fill={`url(#${id}b)`} opacity="0.95" />
          </svg>
        </div>
        {/* radar colours over the dense core */}
        <div
          style={{
            position: "absolute",
            inset: "30%",
            borderRadius: "50%",
            background: `radial-gradient(circle, ${k.c[0]} 0%, ${k.c[0]} 22%, ${k.c[1]} 45%, ${k.c[2]}aa 66%, transparent 74%)`,
            mixBlendMode: "multiply",
            opacity: 0.92,
            filter: big ? "blur(6px)" : "blur(1.5px)",
          }}
        />
        {/* the eye */}
        <div style={{ position: "absolute", left: "46.5%", top: "46.5%", width: "7%", height: "7%", borderRadius: "50%", background: "radial-gradient(circle, #0a2a4a 0%, #123a5e 45%, rgba(18,58,94,0) 100%)", boxShadow: "0 0 6px rgba(255,255,255,0.9)" }} />
      </div>
      {showBits &&
        BITS.map(([bx, by, delay], i) =>
          s.kind === "hail" ? (
            <div key={i} className="fall" style={{ position: "absolute", left: `${bx * 100}%`, top: `${by * 100}%`, width: 14, height: 18, borderRadius: 2, background: "#fff", boxShadow: "0 1px 4px rgba(0,0,0,0.35)", animationDelay: `${delay}s`, ["--spd" as string]: "2.8s" }}>
              <div style={{ margin: "4px 3px 0", height: 2, background: "#ff5fd2" }} />
              <div style={{ margin: "3px 3px 0", height: 2, background: "#c9c9d6" }} />
              <div style={{ margin: "3px 3px 0", height: 2, width: 5, background: "#c9c9d6" }} />
            </div>
          ) : (
            <div key={i} className="fall" style={{ position: "absolute", left: `${bx * 100}%`, top: `${by * 100}%`, width: 7, height: 7, borderRadius: "50%", background: "#fff", boxShadow: "0 0 8px rgba(200,235,255,0.9)", animationDelay: `${delay}s`, ["--spd" as string]: "4.2s" }} />
          ),
        )}
      {d > 64 && (
        <div style={{ position: "absolute", left: "50%", top: s.below ? d + 4 : d > 200 ? "8%" : -4, transform: s.below ? "translate(-50%, 0)" : "translate(-50%, -100%)", whiteSpace: "nowrap" }}>
          <span
            className="cond"
            style={{
              display: "inline-block",
              padding: "4px 9px",
              borderRadius: 6,
              fontWeight: 900,
              fontSize: d > 220 ? 15 : 12.5,
              letterSpacing: "0.04em",
              background: s.kind === "ice" ? "linear-gradient(135deg,#e6f6ff,#9fd6ff)" : s.kind === "hail" ? "#7b3fe4" : s.power > 0.72 ? "#ff3b30" : "#ff8a1f",
              color: s.kind === "ice" ? "#0b2a5a" : "#fff",
              boxShadow: "0 4px 14px rgba(0,0,0,0.35)",
            }}
          >
            {s.label[lang]}
          </span>
        </div>
      )}
    </div>
  );
}

function PinView({ x, y, label, alpha, right }: { x: number; y: number; label?: string; alpha: number; right: boolean }) {
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: alpha, pointerEvents: "none" }}>
      <div className="ping" style={{ position: "absolute", left: -9, top: -9, width: 18, height: 18, borderRadius: "50%", background: "#ffd54a" }} />
      <div style={{ position: "absolute", left: -6, top: -6, width: 12, height: 12, borderRadius: "50%", background: "#fff", border: "3px solid #ffb400", boxSizing: "border-box" }} />
      {label && (
        <div
          style={{ position: "absolute", top: -12, [right ? "left" : "right"]: 12, whiteSpace: "nowrap", background: "rgba(255,255,255,0.95)", color: "#0b1d4d", borderRadius: 6, padding: "3px 8px", fontSize: 12.5, fontWeight: 700, boxShadow: "0 4px 12px rgba(0,0,0,0.3)" }}
        >
          {label}
        </div>
      )}
    </div>
  );
}

export default function Radar({
  area,
  cam,
  storms,
  pins,
  tracks,
  lang,
  reduced,
  focusPin,
}: {
  area: Area;
  cam: Cam;
  storms: StormSpec[];
  pins: PinSpec[];
  tracks: TrackSpec[];
  lang: L;
  reduced: boolean;
  focusPin: boolean;
}) {
  const tx = area.cx - cam.X * cam.s;
  const ty = area.cy - cam.Y * cam.s;
  const base = area.w / MAP_W; // px per map unit at "whole world"
  return (
    <div aria-hidden style={{ position: "fixed", left: 0, top: area.top, width: area.w, height: area.h, overflow: "hidden", background: "radial-gradient(ellipse at 40% 45%, #0f2d55 0%, #0a1f40 55%, #061430 100%)" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: MAP_W, height: MAP_H, transformOrigin: "0 0", transform: `translate3d(${tx}px, ${ty}px, 0) scale(${cam.s})`, willChange: "transform" }}>
        <Land small={area.w < 900} />
      </div>

      {/* radar sweep around the focus point */}
      <div
        className="sweep"
        style={{
          position: "absolute",
          left: area.cx,
          top: area.cy,
          width: Math.max(area.w, area.h) * 1.8,
          height: Math.max(area.w, area.h) * 1.8,
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          background: "conic-gradient(from 0deg, transparent 0deg, transparent 300deg, rgba(90,255,180,0.10) 345deg, rgba(120,255,200,0.28) 360deg)",
          pointerEvents: "none",
        }}
      />
      {/* range rings */}
      {[0.22, 0.42, 0.62].map((r, i) => (
        <div key={i} style={{ position: "absolute", left: area.cx, top: area.cy, width: Math.max(area.w, area.h) * r * 2, height: Math.max(area.w, area.h) * r * 2, transform: "translate(-50%, -50%)", borderRadius: "50%", border: "1px solid rgba(140,255,210,0.10)", pointerEvents: "none" }} />
      ))}

      {tracks.map((t, i) => {
        const a = toScreen(t.from, cam, area);
        const b = toScreen(t.to, cam, area);
        const mx = (a.x + b.x) / 2;
        const my = Math.min(a.y, b.y) - Math.abs(a.x - b.x) * 0.25;
        return (
          <svg key={i} width={area.w} height={area.h} style={{ position: "absolute", left: 0, top: 0, opacity: t.alpha, pointerEvents: "none", overflow: "visible" }}>
            <path d={`M${a.x},${a.y} Q${mx},${my} ${b.x},${b.y}`} fill="none" stroke="#fff" strokeOpacity={0.85} strokeWidth={2.5} strokeDasharray="10 10" className="dash" />
          </svg>
        );
      })}

      {storms.map((s, i) => {
        if (s.alpha <= 0.01) return null;
        const p = toScreen(s.at, cam, area);
        const d = Math.max(36, s.size * 10 * Math.max(cam.s, base) * 2.2);
        return <StormView key={`${s.at}-${s.kind}-${i}`} s={s} x={p.x} y={p.y} d={d} lang={lang} reduced={reduced} />;
      })}

      {pins.map((p, i) => {
        if (p.alpha <= 0.01) return null;
        const q = toScreen(p.at, cam, area);
        const label = places[p.at].label?.[lang];
        const lw = label ? label.length * 7.4 + 24 : 0;
        return <PinView key={`${p.at}-${i}`} x={q.x} y={q.y} label={focusPin && pins.length <= 2 && cam.s > base * 1.6 ? label : undefined} alpha={p.alpha} right={q.x + 14 + lw < area.w - 8 || q.x - 14 - lw < 8} />;
      })}

      {/* vignette + scanlines */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(ellipse at center, transparent 55%, rgba(4,12,32,0.55) 100%)" }} />
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.05, background: "repeating-linear-gradient(0deg, #fff 0 1px, transparent 1px 3px)" }} />
    </div>
  );
}
