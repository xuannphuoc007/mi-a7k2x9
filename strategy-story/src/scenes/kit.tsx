"use client";
import type { ReactNode } from "react";
import { useI18n } from "@/lib/i18n";
import { asset } from "@/lib/asset";

/** Explainer drawings: 760×560 frames, ink outline + flat colour, numbers on the picture. */
export const C = { ink: "#17132b", paper: "#fffaf0", orange: "#fa660f", gold: "#ffb52e", blue: "#2f6fe0", violet: "#7d4fe0", teal: "#12a091", green: "#1c9c5b", red: "#dc2f28", mute: "#8c839a", sand: "#f3e4c6" };
export function T({ x, y, vi, en, s = 32, c = C.ink, a = "middle", w = 700 }: { x: number; y: number; vi: string; en?: string; s?: number; c?: string; a?: "start" | "middle" | "end"; w?: number }) {
  const { lang } = useI18n();
  return <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} fontWeight={w} fontFamily="Oswald, 'Be Vietnam Pro', sans-serif">{lang === "vi" ? vi : en ?? vi}</text>;
}
export const Box = ({ x, y, w, h, f = C.paper, r = 10, sw = 5, children }: { x: number; y: number; w: number; h: number; f?: string; r?: number; sw?: number; children?: ReactNode }) => <g><rect x={x} y={y} width={w} height={h} rx={r} fill={f} stroke={C.ink} strokeWidth={sw} />{children}</g>;
export const Logo = ({ x, y, w }: { x: number; y: number; w: number }) => <image href={asset("/logo.png")} x={x} y={y} width={w} height={w * 0.2695} />;
export const Coin = ({ x, y, r, off }: { x: number; y: number; r: number; off?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 50})`}><circle r="50" fill={off ? "#e9dcc0" : C.gold} stroke={off ? "#c5b697" : C.ink} strokeWidth={off ? 5 : 6} />{!off && <circle r="38" fill="none" stroke="#d9820c" strokeWidth="4" />}
    <path d="M-13 -26H7Q22 -26 22 -13Q22 -3 12 -1Q25 2 25 14Q25 28 8 28H-13ZM-3 -17V-5H4Q11 -5 11 -11Q11 -17 4 -17ZM-3 4V19H5Q14 19 14 11.5Q14 4 5 4Z M-9 -35H-3V-26H-9ZM3 -35H9V-26H3ZM-9 28H-3V37H-9ZM3 28H9V37H3Z" fill={off ? "#c5b697" : C.ink} fillRule="evenodd" /></g>
);
export const CoinRow = ({ x, y, n, w = 110 }: { x: number; y: number; n: number; w?: number }) => <g>{Array.from({ length: n }, (_, i) => <g key={i}><rect x={x - w / 2} y={y - (i + 1) * 26} width={w} height="26" rx="8" fill={i % 2 ? "#ffc65c" : C.gold} stroke={C.ink} strokeWidth="4.500" /><path d={`M${x - w / 2 + 20} ${y - i * 26 - 20}v13m16 -13v13m16 -13v13`} stroke="#d9820c" strokeWidth="4" /></g>)}</g>;
export const Note = ({ x, y, w = 150, v = "100", f = "#bfe6c3" }: { x: number; y: number; w?: number; v?: string; f?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${w / 150})`}><rect x="-75" y="-38" width="150" height="76" rx="7" fill={f} stroke={C.ink} strokeWidth="5" /><circle r="25" fill={C.paper} stroke={C.green} strokeWidth="4" /><text y="12" textAnchor="middle" fontSize="33" fontWeight="700" fontFamily="Oswald" fill={C.ink}>{v}</text><path d="M-60 -22h14M46 22h14" stroke={C.green} strokeWidth="5" /></g>
);
export const Share = ({ x, y, w = 170, c = C.teal, children }: { x: number; y: number; w?: number; c?: string; children?: ReactNode }) => (
  <g transform={`translate(${x} ${y}) scale(${w / 170})`}><rect x="-85" y="-60" width="170" height="120" rx="7" fill={C.paper} stroke={C.ink} strokeWidth="5" /><rect x="-73" y="-48" width="146" height="96" rx="3" fill="none" stroke={c} strokeWidth="4" /><text y="2" textAnchor="middle" fontSize="42" fontWeight="700" fontFamily="Oswald" fill={C.ink}>MSTR</text><path d="M-50 20H20" stroke={C.mute} strokeWidth="5" /><circle cx="48" cy="24" r="12" fill={c} />{children}</g>
);
export const Arr = ({ d, c = C.ink, w = 8, dash, end }: { d: string; c?: string; w?: number; dash?: boolean; end: [number, number, number] }) => <g><path className={dash ? "flow" : "draw"} pathLength={dash ? undefined : 1} d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash ? "14 14" : undefined} /><path transform={`translate(${end[0]} ${end[1]}) rotate(${end[2]})`} d="M8 0L-16 -15V15Z" fill={c} /></g>;
export const Tag = ({ x, y, vi, en, f = C.ink, c = "#fff", s = 32, w }: { x: number; y: number; vi: string; en?: string; f?: string; c?: string; s?: number; w: number }) => <g><rect x={x - w / 2} y={y - s * 0.95} width={w} height={s * 1.5} rx="7" fill={f} stroke={C.ink} strokeWidth="4" /><T x={x} y={y + s * 0.13} vi={vi} en={en} s={s} c={c} /></g>;
/** solid column that grows from its base */
export const Bar = ({ x, y, w, h, f }: { x: number; y: number; w: number; h: number; f: string }) => <rect className="grow" x={x} y={y - h} width={w} height={h} rx={h > 12 ? 5 : 2} fill={f} stroke={C.ink} strokeWidth="5" style={{ transformOrigin: `${x}px ${y}px` }} />;
export const Safe = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => <g><path d={`M${x + 26} ${y + h}v20h34v-20M${x + w - 60} ${y + h}v20h34v-20`} fill={C.ink} /><rect x={x} y={y} width={w} height={h} rx="16" fill="#54617e" stroke={C.ink} strokeWidth="6" /><rect x={x + 24} y={y + 24} width={w - 48} height={h - 48} rx="8" fill="#e8edf6" stroke={C.ink} strokeWidth="5" /></g>;
