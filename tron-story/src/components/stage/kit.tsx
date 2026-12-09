"use client";
/**
 * Drawing kit for the TRON stage (viewBox 640 × 560): coins, phones, network nodes,
 * meters, a flame, a padlock, a clock, a ballot box, labels and small helpers.
 */
import { createContext, useContext, type ReactNode } from "react";
import { C } from "@/data/coins/tron/chapters";
import { asset } from "@/lib/asset";

export const VW = 640;
export const VH = 560;

/** on phones the stage is drawn at ~60% scale, so small labels get a little bigger */
export const Boost = createContext(1);
const useSize = (size: number) => {
  const k = useContext(Boost);
  return size <= 13.5 ? Math.min(size * k, 15) : size;
};

export const vis = (on: boolean, extra = "") => `pv ${on ? "" : "pv-hide"} ${extra}`;

export function Defs() {
  return (
    <defs>
      <linearGradient id="gRed" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ff3b55" />
        <stop offset="1" stopColor={C.deep} />
      </linearGradient>
      <linearGradient id="gCard" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="#fdf9f7" />
      </linearGradient>
      <linearGradient id="gFire" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stopColor={C.red} />
        <stop offset="0.6" stopColor={C.fire} />
        <stop offset="1" stopColor="#ffd24a" />
      </linearGradient>
      <linearGradient id="gEnergy" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#5b8ef0" />
        <stop offset="1" stopColor={C.blue} />
      </linearGradient>
      <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="8" height="8" fill="#fde3e7" />
        <rect width="3" height="8" fill={C.warn} opacity="0.5" />
      </pattern>
      <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#7a1020" floodOpacity="0.12" />
      </filter>
      <filter id="glow" x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="4" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
  );
}

/** faint triangle lattice — TRON's motif — behind a scene */
export function Lattice({ op = 0.5 }: { op?: number }) {
  const rows = [];
  for (let r = 0; r < 9; r++)
    for (let c = 0; c < 12; c++) {
      const x = c * 56 + (r % 2) * 28;
      const y = r * 64 + 20;
      rows.push(<path key={`${r}-${c}`} d={`M${x} ${y} l14 24 l-28 0 z`} fill="none" stroke="#f1dcd8" strokeWidth={1} />);
    }
  return <g opacity={op}>{rows}</g>;
}

/** a coin drawn from an icon file (TRX / USDT / ETH) */
export function Coin({ x, y, r = 26, kind = "trx", ring }: { x: number; y: number; r?: number; kind?: "trx" | "usdt" | "eth"; ring?: string }) {
  return (
    <g filter="url(#soft)">
      {ring && <circle cx={x} cy={y} r={r + 5} fill="none" stroke={ring} strokeWidth={2.5} strokeDasharray="5 4" />}
      <circle cx={x} cy={y} r={r} fill="#fff" />
      <image href={asset(`/img/${kind}.svg`)} x={x - r} y={y - r} width={r * 2} height={r * 2} />
    </g>
  );
}

/** a coin that travels along a path, forever */
export function Mover({ path, dur = 2.4, delay = 0, kind = "usdt", r = 11 }: { path: string; dur?: number; delay?: number; kind?: "trx" | "usdt"; r?: number }) {
  return (
    <g>
      <image href={asset(`/img/${kind}.svg`)} x={-r} y={-r} width={r * 2} height={r * 2}>
        <animateMotion dur={`${dur}s`} begin={`${delay}s`} repeatCount="indefinite" path={path} />
      </image>
    </g>
  );
}

/** a network computer (node) */
export function Node({ x, y, s = 1, color = C.red, lit, dim, label }: { x: number; y: number; s?: number; color?: string; lit?: boolean; dim?: boolean; label?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={dim ? 0.35 : 1}>
      {lit && <circle r={26} fill={color} opacity={0.18} filter="url(#glow)" />}
      <rect x={-16} y={-16} width={32} height={32} rx={8} fill={lit ? color : "#fff"} stroke={color} strokeWidth={2.2} filter="url(#soft)" />
      {[-6, 0, 6].map((dy) => (
        <g key={dy}>
          <rect x={-10} y={dy - 2} width={13} height={4} rx={1.5} fill={lit ? "#fff" : C.rose} opacity={lit ? 0.85 : 1} />
          <circle cx={8} cy={dy} r={1.8} fill={lit ? "#fff" : color} />
        </g>
      ))}
      {label && (
        <text y={32} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.ink}>
          {label}
        </text>
      )}
    </g>
  );
}

/** a white rounded card */
export function Card({ x, y, w, h, stroke = C.line, children, fill = "url(#gCard)", r = 16 }: { x: number; y: number; w: number; h: number; stroke?: string; children?: ReactNode; fill?: string; r?: number }) {
  return (
    <g filter="url(#soft)">
      <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={stroke} strokeWidth={1.6} />
      {children}
    </g>
  );
}

export function Pill({ x, y, text, color = C.red, fill = "#fff", size: size0 = 13, anchor = "middle", bold = true }: { x: number; y: number; text: string; color?: string; fill?: string; size?: number; anchor?: "middle" | "start" | "end"; bold?: boolean }) {
  const size = useSize(size0);
  const w = text.length * size * 0.56 + 18;
  const x0 = anchor === "middle" ? x - w / 2 : anchor === "start" ? x : x - w;
  return (
    <g>
      <rect x={x0} y={y - size * 0.95} width={w} height={size * 1.75} rx={size * 0.87} fill={fill} stroke={color} strokeWidth="1.6" />
      <text x={x0 + w / 2} y={y + size * 0.3} textAnchor="middle" fontSize={size} fontWeight={bold ? 700 : 500} fill={fill === "#fff" ? color : "#fff"}>
        {text}
      </text>
    </g>
  );
}

export function T({ x, y, children, size: size0 = 14, color = C.ink, weight = 600, anchor = "middle", className }: { x: number; y: number; children: ReactNode; size?: number; color?: string; weight?: number; anchor?: "middle" | "start" | "end"; className?: string }) {
  const size = useSize(size0);
  return (
    <text x={x} y={y} fontSize={size} fontWeight={weight} fill={color} textAnchor={anchor} className={className}>
      {children}
    </text>
  );
}

export function Check({ x, y, r = 10, color = C.ok }: { x: number; y: number; r?: number; color?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={color} />
      <path d={`M${x - r * 0.45} ${y} l${r * 0.32} ${r * 0.34} l${r * 0.6} -${r * 0.66}`} stroke="#fff" strokeWidth={r * 0.26} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

export function Cross({ x, y, r = 10, color = C.warn }: { x: number; y: number; r?: number; color?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={color} />
      <path d={`M${x - r * 0.38} ${y - r * 0.38} l${r * 0.76} ${r * 0.76} m0 -${r * 0.76} l-${r * 0.76} ${r * 0.76}`} stroke="#fff" strokeWidth={r * 0.24} strokeLinecap="round" />
    </g>
  );
}

/** a phone frame; children are drawn inside the screen (origin at the screen's top-left) */
export function Phone({ x, y, w = 150, h = 270, label, color = C.char, children }: { x: number; y: number; w?: number; h?: number; label?: string; color?: string; children?: ReactNode }) {
  return (
    <g filter="url(#soft)">
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={22} fill="#fff" stroke={color} strokeWidth={3} />
      <rect x={x - 18} y={y - h / 2 + 9} width={36} height={6} rx={3} fill={C.line} />
      <g transform={`translate(${x - w / 2 + 10} ${y - h / 2 + 24})`}>{children}</g>
      {label && (
        <text x={x} y={y + h / 2 + 24} textAnchor="middle" fontSize={15} fontWeight={800} fill={C.ink}>
          {label}
        </text>
      )}
    </g>
  );
}

/** a horizontal meter with a fill fraction and optional marker */
export function Meter({ x, y, w, v, color = C.blue, h = 18, marks = [] }: { x: number; y: number; w: number; v: number; color?: string; h?: number; marks?: { at: number; label: string; color?: string }[] }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={h / 2} fill="#f3ece8" stroke={C.line} />
      <rect x={x} y={y} width={Math.max(0, Math.min(1, v)) * w} height={h} rx={h / 2} fill={color} className="pv" style={{ transition: "width .8s ease" }} />
      {marks.map((m, i) => (
        <g key={i}>
          <line x1={x + m.at * w} y1={y - 6} x2={x + m.at * w} y2={y + h + 6} stroke={m.color ?? C.ink} strokeWidth={2} strokeDasharray="3 3" />
          <text x={x + m.at * w} y={y + h + 22} textAnchor={m.at > 0.8 ? "end" : m.at < 0.2 ? "start" : "middle"} fontSize={11.5} fontWeight={700} fill={m.color ?? C.ink}>
            {m.label}
          </text>
        </g>
      ))}
    </g>
  );
}

/** a flickering flame */
export function Flame({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 -38 C 14 -20, 22 -8, 18 6 C 14 20, -14 20, -18 6 C -22 -8, -10 -16, -6 -28 C -2 -20, 4 -18, 0 -38 Z" fill="url(#gFire)" className="flicker" />
      <path d="M0 -12 C 6 -4, 9 2, 7 8 C 5 14, -5 14, -7 8 C -9 2, -4 -2, 0 -12 Z" fill="#fff4c2" />
    </g>
  );
}

/** a padlock */
export function Lock({ x, y, s = 1, color = C.blue, open }: { x: number; y: number; s?: number; color?: string; open?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#soft)">
      <path d={open ? "M-14 -6 L-14 -22 A14 14 0 0 1 14 -22 L14 -30" : "M-14 -6 L-14 -22 A14 14 0 0 1 14 -22 L14 -6"} fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" />
      <rect x={-24} y={-8} width={48} height={40} rx={9} fill={color} />
      <circle cy={8} r={5} fill="#fff" />
      <rect x={-2} y={10} width={4} height={10} rx={2} fill="#fff" />
    </g>
  );
}

/** a clock face with an arc filled to `v` (0–1) */
export function Clock({ x, y, r = 46, v, color = C.blue, label }: { x: number; y: number; r?: number; v: number; color?: string; label?: string }) {
  const a = Math.max(0.001, Math.min(0.999, v)) * Math.PI * 2;
  const ex = x + r * Math.sin(a), ey = y - r * Math.cos(a);
  return (
    <g filter="url(#soft)">
      <circle cx={x} cy={y} r={r} fill="#fff" stroke={C.line} strokeWidth={2} />
      <path d={`M${x} ${y} L${x} ${y - r} A${r} ${r} 0 ${a > Math.PI ? 1 : 0} 1 ${ex} ${ey} Z`} fill={color} opacity={0.22} />
      {Array.from({ length: 12 }, (_, i) => {
        const t = (i / 12) * Math.PI * 2;
        return <line key={i} x1={x + (r - 6) * Math.sin(t)} y1={y - (r - 6) * Math.cos(t)} x2={x + (r - 1) * Math.sin(t)} y2={y - (r - 1) * Math.cos(t)} stroke={C.mute} strokeWidth={1.5} />;
      })}
      <line x1={x} y1={y} x2={ex * 0.75 + x * 0.25} y2={ey * 0.75 + y * 0.25} stroke={color} strokeWidth={3} strokeLinecap="round" />
      <circle cx={x} cy={y} r={3.5} fill={color} />
      {label && (
        <text x={x} y={y + r + 22} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
          {label}
        </text>
      )}
    </g>
  );
}

/** a ballot box with a slot */
export function Ballot({ x, y, color = C.violet }: { x: number; y: number; color?: string }) {
  return (
    <g filter="url(#soft)">
      <rect x={x - 46} y={y - 30} width={92} height={64} rx={8} fill="#fff" stroke={color} strokeWidth={2.4} />
      <rect x={x - 22} y={y - 34} width={44} height={8} rx={3} fill={color} />
      <path d={`M${x - 10} ${y + 2} l7 7 l14 -14`} stroke={color} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

/** a little person (head + shoulders) */
export function Person({ x, y, color = C.char, s = 1 }: { x: number; y: number; color?: string; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cy={-14} r={9} fill={color} />
      <path d="M-15 12 C -15 -2, 15 -2, 15 12 Z" fill={color} />
    </g>
  );
}
