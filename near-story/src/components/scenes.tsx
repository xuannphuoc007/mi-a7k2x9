"use client";
/**
 * Scenes for every screen, drawn in one 600 × 420 SVG space inside a postcard.
 * p = progress while the screen is held (0 → 1, driven by scroll); e = entry tween (time, 0 → 1).
 * One metaphor throughout: money is a letter in an envelope; NEAR is the post office and its logbook;
 * Intents is the counter that forwards letters to other networks; AI assistants are couriers who pay the postage.
 * Labels are never smaller than 26 units so they stay ≥14px on a 390px phone.
 */
import type { ReactNode } from "react";
import type { SceneKey, Tone } from "@/data/story";
import type { Lang } from "@/lib/i18n";
import { asset } from "@/lib/asset";
import { useClock, seg, lerp, smooth } from "@/hooks/useTime";

const W = 600;
const H = 420;
const INK = "#1a1a1a";
const SOFT = "#4d4a42";
const KRAFT = "#efe4cf";
const KRAFT_D = "#c9b48a";
const GREEN = "#00744c";
const NEARG = "#00ec97";
const MINT = "#c9f0dc";
const RED = "#b8402a";
const RED_S = "#f6d3c6";
const AMBER = "#9a6500";
const AMBER_S = "#f3e2b0";
const GREY = "#8a857a";
const PAPER = "#fbf8f1";

type P = { p: number; e: number; lang: Lang; reduced: boolean; active: boolean; tone: Tone };
const L = (lang: Lang, vi: string, en: string) => (lang === "vi" ? vi : en);
const SERIF = { fontFamily: "var(--font-serif)" };

/* ---------------- primitives ---------------- */

function T({ x, y, children, s = 26, w = 700, fill = INK, a = "start", op = 1, serif = false }: { x: number; y: number; children: ReactNode; s?: number; w?: number; fill?: string; a?: "start" | "middle" | "end"; op?: number; serif?: boolean }) {
  return (
    <text x={x} y={y} fontSize={s} fontWeight={w} fill={fill} textAnchor={a} opacity={op} style={serif ? SERIF : undefined}>
      {children}
    </text>
  );
}

/** square-cornered label box (editorial, not a pill) */
function Tag({ x, y, text, bg = INK, fg = "#fff", s = 26, a = "middle", op = 1, border }: { x: number; y: number; text: string; bg?: string; fg?: string; s?: number; a?: "start" | "middle" | "end"; op?: number; border?: string }) {
  const w = [...text].reduce((n, ch) => n + (/[A-ZĐÂÊÔƠƯÁÀẢÃẠ0-9]/.test(ch) ? 0.68 : /[\s.,·]/.test(ch) ? 0.3 : 0.56), 0) * s + s * 0.9;
  const x0 = a === "middle" ? x - w / 2 : a === "end" ? x - w : x;
  return (
    <g opacity={op}>
      <rect x={x0} y={y - s * 1.02} width={w} height={s * 1.45} fill={bg} stroke={border} strokeWidth={border ? 2.5 : 0} />
      <text x={x0 + w / 2} y={y} fontSize={s} fontWeight={700} fill={fg} textAnchor="middle">
        {text}
      </text>
    </g>
  );
}

/** an envelope with its top-left corner at (x, y) */
function Env({ x, y, w = 120, fill = KRAFT, stroke = INK, sw = 2.5, op = 1, children }: { x: number; y: number; w?: number; fill?: string; stroke?: string; sw?: number; op?: number; children?: ReactNode }) {
  const h = w * 0.64;
  return (
    <g opacity={op}>
      <rect x={x} y={y} width={w} height={h} fill={fill} stroke={stroke} strokeWidth={sw} />
      <path d={`M${x} ${y} L${x + w / 2} ${y + h * 0.55} L${x + w} ${y}`} fill="none" stroke={stroke} strokeWidth={sw} />
      {children}
    </g>
  );
}

/** a rubber stamp: rotated box of text that lands (k: 0 → 1) */
function Stamp({ x, y, text, color = RED, k = 1, rot = -8, s = 26 }: { x: number; y: number; text: string; color?: string; k?: number; rot?: number; s?: number }) {
  const w = text.length * s * 0.62 + s * 1.2;
  const sc = 1.5 - 0.5 * smooth(k);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${sc})`} opacity={smooth(k)}>
      <rect x={-w / 2} y={-s * 0.95} width={w} height={s * 1.7} fill="rgba(255,255,255,.82)" stroke={color} strokeWidth={4} />
      <text x={0} y={s * 0.38} fontSize={s} fontWeight={800} fill={color} textAnchor="middle" letterSpacing={1.5}>
        {text}
      </text>
    </g>
  );
}

function Check({ x, y, r = 22, c = GREEN, op = 1 }: { x: number; y: number; r?: number; c?: string; op?: number }) {
  return (
    <g opacity={op}>
      <circle cx={x} cy={y} r={r} fill={c} />
      <path d={`M${x - r * 0.45} ${y} L${x - r * 0.1} ${y + r * 0.38} L${x + r * 0.5} ${y - r * 0.38}`} fill="none" stroke="#fff" strokeWidth={r * 0.2} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function Cross({ x, y, r = 22, c = RED, op = 1 }: { x: number; y: number; r?: number; c?: string; op?: number }) {
  return (
    <g opacity={op}>
      <circle cx={x} cy={y} r={r} fill={c} />
      <path d={`M${x - r * 0.38} ${y - r * 0.38} L${x + r * 0.38} ${y + r * 0.38} M${x + r * 0.38} ${y - r * 0.38} L${x - r * 0.38} ${y + r * 0.38}`} stroke="#fff" strokeWidth={r * 0.2} strokeLinecap="round" />
    </g>
  );
}

function Person({ x, y, c = INK, s = 1, fill = "none" }: { x: number; y: number; c?: string; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx={0} cy={-34} r={14} fill={fill} stroke={c} strokeWidth={3.5} />
      <path d="M-24 14 C-24 -10 24 -10 24 14" fill={fill} stroke={c} strokeWidth={3.5} />
    </g>
  );
}

function Computer({ x, y, s = 1, c = INK, on = false }: { x: number; y: number; s?: number; c?: string; on?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-18} y={-14} width={36} height={24} fill={on ? MINT : "#fff"} stroke={c} strokeWidth={2.5} />
      <path d="M-10 16 H10 M0 10 V16" stroke={c} strokeWidth={2.5} />
    </g>
  );
}

/** a coin with the NEAR mark */
function Coin({ x, y, r = 40, op = 1 }: { x: number; y: number; r?: number; op?: number }) {
  return (
    <g opacity={op}>
      <circle cx={x} cy={y} r={r} fill="#fff" stroke={INK} strokeWidth={Math.max(2.5, r * 0.07)} />
      <circle cx={x} cy={y} r={r * 0.82} fill="none" stroke={INK} strokeWidth={1.5} />
      <image href={asset("/near-logo.png")} x={x - r * 0.5} y={y - r * 0.5} width={r} height={r} />
    </g>
  );
}

/** an open logbook */
function Ledger({ x, y, w = 260, h = 160, rows = [] }: { x: number; y: number; w?: number; h?: number; rows?: { a: string; b: string; op?: number }[] }) {
  return (
    <g>
      <path d={`M${x} ${y + 8} L${x + w / 2} ${y} L${x + w} ${y + 8} V${y + h} L${x + w / 2} ${y + h - 8} L${x} ${y + h} Z`} fill="#fff" stroke={INK} strokeWidth={3} />
      <path d={`M${x + w / 2} ${y} V${y + h - 8}`} stroke={INK} strokeWidth={2} />
      {rows.map((r, i) => (
        <g key={i} opacity={r.op ?? 1}>
          <text x={x + 14} y={y + 46 + i * 38} fontSize={26} fontWeight={700} fill={INK}>{r.a}</text>
          <text x={x + w - 14} y={y + 46 + i * 38} fontSize={26} fontWeight={700} fill={GREEN} textAnchor="end">{r.b}</text>
        </g>
      ))}
    </g>
  );
}

function Arrow({ x1, y1, x2, y2, c = INK, sw = 4, k = 1, dash }: { x1: number; y1: number; x2: number; y2: number; c?: string; sw?: number; k?: number; dash?: string }) {
  const xe = lerp(x1, x2, k);
  const ye = lerp(y1, y2, k);
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const hx = (d: number, a: number) => xe - d * Math.cos(ang + a);
  const hy = (d: number, a: number) => ye - d * Math.sin(ang + a);
  return (
    <g opacity={k > 0.02 ? 1 : 0}>
      <path d={`M${x1} ${y1} L${xe} ${ye}`} stroke={c} strokeWidth={sw} strokeDasharray={dash} />
      <path d={`M${hx(16, 0.5)} ${hy(16, 0.5)} L${xe} ${ye} L${hx(16, -0.5)} ${hy(16, -0.5)}`} fill="none" stroke={c} strokeWidth={sw} strokeLinejoin="round" />
    </g>
  );
}

/* ---------------- chapter 1 ---------------- */

function OfficeScene({ p, e, lang }: P) {
  const ring = Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2 + Math.PI / 10;
    return { x: 300 + Math.cos(a) * 250, y: 222 + Math.sin(a) * 160 };
  });
  return (
    <g>
      {ring.map((c, i) => {
        const k = smooth(seg(e, i * 0.05, 0.5 + i * 0.05));
        return (
          <g key={i}>
            <path d={`M${c.x} ${c.y} L300 222`} stroke={GREY} strokeWidth={1.5} strokeDasharray="5 6" opacity={k * 0.8} />
            <g opacity={k}>
              <Computer x={c.x} y={c.y} s={1.15} on={seg(p, 0.2 + i * 0.05, 0.3 + i * 0.05) > 0.5} />
            </g>
          </g>
        );
      })}
      <Ledger
        x={160}
        y={140}
        w={280}
        h={164}
        rows={[
          { a: "vy.near", b: "12", op: smooth(seg(p, 0.1, 0.35)) },
          { a: "phong.near", b: "5", op: smooth(seg(p, 0.35, 0.6)) },
          { a: "an.near", b: "30", op: smooth(seg(p, 0.6, 0.85)) },
        ]}
      />
      <Tag x={300} y={122} text={L(lang, "CUỐN SỔ CHUNG", "SHARED LOGBOOK")} s={26} />
    </g>
  );
}

function NamesScene({ p, e, lang }: P) {
  const strike = smooth(seg(p, 0.1, 0.45));
  const show = smooth(seg(p, 0.35, 0.65));
  const sub = smooth(seg(p, 0.65, 0.95));
  return (
    <g>
      <Env x={30} y={28} w={290} op={1 - show * 0.45}>
        <text x={46} y={140} fontSize={26} fontWeight={600} fill={SOFT} fontFamily="ui-monospace, Menlo, monospace">0x7a3f9c41…e91c</text>
        <path d={`M42 132 H${42 + strike * 248}`} stroke={RED} strokeWidth={5} />
      </Env>
      <Cross x={310} y={40} r={22} op={strike} />
      <T x={340} y={110} s={26} fill={SOFT} op={1 - show}>{L(lang, "dễ chép sai", "easy to miscopy")}</T>
      <g transform={`translate(${lerp(120, 250, show)} ${lerp(230, 190, show)})`} opacity={show}>
        <Env x={0} y={0} w={310}>
          <text x={22} y={168} fontSize={50} fontWeight={800} fill={INK} style={SERIF}>vy.near</text>
        </Env>
        <Check x={300} y={14} r={24} />
      </g>
      <g opacity={sub}>
        <path d="M250 330 C220 330 220 350 200 350" fill="none" stroke={GREEN} strokeWidth={3} strokeDasharray="6 6" />
        <Tag x={14} y={360} a="start" text={L(lang, "luong.vy.near", "pay.vy.near")} bg="#fff" fg={GREEN} border={GREEN} s={26} />
      </g>
    </g>
  );
}

function ThreeScene({ p, lang }: P) {
  const items = [
    { t1: L(lang, "Mạng", "The"), t2: "NEAR", sub: L(lang, "bưu điện", "post office"), icon: "book" },
    { t1: "NEAR", t2: "Intents", sub: L(lang, "quầy chuyển", "the counter"), icon: "swap" },
    { t1: "NEAR", t2: "AI", sub: L(lang, "trợ lý AI", "assistants"), icon: "chip" },
  ];
  return (
    <g>
      <path d="M40 96 L300 30 L560 96" fill="none" stroke={INK} strokeWidth={3} />
      <rect x={40} y={96} width={520} height={10} fill={INK} />
      {items.map((it, i) => {
        const k = smooth(seg(p, 0.05 + i * 0.22, 0.3 + i * 0.22));
        const x = 46 + i * 176;
        return (
          <g key={i} opacity={0.15 + 0.85 * k} transform={`translate(0 ${(1 - k) * 16})`}>
            <rect x={x} y={124} width={164} height={264} fill={i === 0 ? "#fff" : i === 1 ? MINT : KRAFT} stroke={INK} strokeWidth={3} />
            {it.icon === "book" && (
              <g>
                <path d={`M${x + 42} 170 h80 v56 h-80z M${x + 82} 170 v56`} fill="#fff" stroke={INK} strokeWidth={3} />
              </g>
            )}
            {it.icon === "swap" && (
              <g>
                <Arrow x1={x + 42} y1={180} x2={x + 122} y2={180} sw={4} />
                <Arrow x1={x + 122} y1={214} x2={x + 42} y2={214} sw={4} c={GREEN} />
              </g>
            )}
            {it.icon === "chip" && (
              <g>
                <rect x={x + 54} y={166} width={56} height={56} fill="#fff" stroke={INK} strokeWidth={3} />
                <path d={`M${x + 64} 160 v-8 M${x + 82} 160 v-8 M${x + 100} 160 v-8 M${x + 64} 228 v8 M${x + 82} 228 v8 M${x + 100} 228 v8`} stroke={INK} strokeWidth={3} />
                <T x={x + 82} y={203} a="middle" s={26} w={800}>AI</T>
              </g>
            )}
            <T x={x + 82} y={282} a="middle" s={28} w={800} serif>{it.t1}</T>
            <T x={x + 82} y={316} a="middle" s={28} w={800} serif>{it.t2}</T>
            <T x={x + 82} y={364} a="middle" s={26} w={600} fill={SOFT}>{it.sub}</T>
          </g>
        );
      })}
    </g>
  );
}

/* ---------------- chapter 2 ---------------- */

function PayrollScene({ p, e, lang }: P) {
  const who = [L(lang, "Ukraine", "Ukraine"), L(lang, "Trung Quốc", "China"), L(lang, "Ba Lan", "Poland"), L(lang, "Nga", "Russia")];
  return (
    <g>
      {/* the office */}
      <rect x={30} y={150} width={120} height={120} fill={KRAFT} stroke={INK} strokeWidth={3} />
      <path d="M30 150 L90 108 L150 150" fill="none" stroke={INK} strokeWidth={3} />
      <T x={90} y={222} a="middle" s={28} w={800}>{L(lang, "Mỹ", "US")}</T>
      <T x={90} y={310} a="middle" s={26} w={600} fill={SOFT}>NEAR.ai</T>
      {/* the bank in the middle */}
      <g>
        <T x={328} y={58} a="middle" s={26} w={700}>{L(lang, "Ngân hàng", "Banks")}</T>
        <path d="M280 148 L328 120 L376 148 Z" fill="#fff" stroke={INK} strokeWidth={3} />
        <rect x={284} y={148} width={88} height={10} fill={INK} />
        {[294, 318, 342].map((x) => (
          <rect key={x} x={x} y={162} width={14} height={120} fill="#fff" stroke={INK} strokeWidth={2.5} />
        ))}
        <rect x={280} y={282} width={96} height={12} fill={INK} />
      </g>
      {who.map((w, i) => {
        const y = 96 + i * 84;
        const k = smooth(seg(p, 0.05 + i * 0.12, 0.35 + i * 0.12));
        const stop = seg(p, 0.3 + i * 0.12, 0.4 + i * 0.12);
        return (
          <g key={i}>
            <path d={`M150 210 C200 210 210 ${y} 280 ${y}`} fill="none" stroke={RED} strokeWidth={2.5} strokeDasharray="7 7" opacity={0.6} />
            <path d={`M376 ${y} H392`} stroke={GREY} strokeWidth={2.5} strokeDasharray="7 7" opacity={0.5} />
            <Person x={410} y={y + 22} s={0.8} />
            <T x={436} y={y + 12} s={26} w={700}>{w}</T>
            <g transform={`translate(${lerp(150, 220, k)} ${lerp(196, y - 14, k)})`} opacity={seg(e, 0.2, 0.5)}>
              <Env x={0} y={0} w={44} sw={2} />
            </g>
            <Cross x={246} y={y - 22} r={15} op={stop} />
          </g>
        );
      })}
    </g>
  );
}

/** rough price path (USD) used by two scenes; only the labelled points are exact */
const PRICE: [number, number][] = [
  [2020.8, 0.6], [2021.2, 3], [2021.4, 6], [2021.7, 4], [2021.9, 9], [2022.04, 20.44], [2022.4, 6], [2022.8, 3], [2023.2, 1.8],
  [2023.8, 1.3], [2024.2, 7.5], [2024.6, 4], [2024.95, 7], [2025.4, 2.5], [2025.8, 2.4], [2026.1, 0.86], [2026.72, 5.96], [2026.93, 2.56],
];
const px = (yr: number) => 60 + ((yr - 2020.6) / 7.0) * 470;
const py = (v: number) => 360 - (v / 22) * 290;

function pricePath(upTo = 1) {
  const n = Math.max(2, Math.ceil(PRICE.length * upTo));
  return PRICE.slice(0, n)
    .map(([x, v], i) => `${i ? "L" : "M"}${px(x).toFixed(1)} ${py(v).toFixed(1)}`)
    .join(" ");
}

function Axes({ lang }: { lang: Lang }) {
  return (
    <g>
      <path d="M60 360 H570" stroke={INK} strokeWidth={2.5} />
      {[2023, 2025].map((y) => (
        <T key={y} x={px(y)} y={396} a="middle" s={26} w={600} fill={SOFT}>{y}</T>
      ))}
      <T x={px(2026.9)} y={396} a="middle" s={26} w={700} fill={INK}>2026</T>
      <T x={60} y={40} s={26} w={600} fill={SOFT}>{L(lang, "USD / đồng", "USD / coin")}</T>
    </g>
  );
}

function PeakScene({ p, lang }: P) {
  const k = smooth(seg(p, 0.02, 0.85));
  return (
    <g>
      <Axes lang={lang} />
      <path d={pricePath(1)} fill="none" stroke={INK} strokeWidth={4} strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - k} />
      <g opacity={seg(p, 0.3, 0.45)}>
        <circle cx={px(2022.04)} cy={py(20.44)} r={8} fill={GREEN} />
        <Tag x={px(2022.04) + 18} y={py(20.44) + 10} a="start" text={L(lang, "20,44 · 1/2022", "20.44 · Jan 2022")} bg={GREEN} />
      </g>
      <T x={px(2020.8)} y={396} a="start" s={26} w={600} fill={SOFT}>2020</T>
      <g opacity={seg(p, 0.75, 0.9)}>
        <circle cx={px(2026.1)} cy={py(0.86)} r={7} fill={RED} />
        <T x={px(2026.1)} y={py(0.86) - 22} a="middle" s={26} w={700} fill={RED}>{L(lang, "0,86", "0.86")}</T>
      </g>
    </g>
  );
}

function ComebackScene({ p, lang }: P) {
  const k = smooth(seg(p, 0.1, 0.8));
  const h1 = 10;
  const h2 = 270 * k;
  return (
    <g>
      <path d="M60 350 H560" stroke={INK} strokeWidth={2.5} />
      <rect x={110} y={350 - h1} width={130} height={h1} fill={KRAFT_D} stroke={INK} strokeWidth={2.5} />
      <T x={175} y={322} a="middle" s={28} w={800} serif>{L(lang, "< 1 tỷ", "< $1B")}</T>
      <T x={175} y={392} a="middle" s={26} w={600} fill={SOFT}>9/2025</T>
      <rect x={340} y={350 - h2} width={130} height={h2} fill={NEARG} stroke={INK} strokeWidth={2.5} />
      {Array.from({ length: Math.floor(h2 / 30) }, (_, i) => (
        <path key={i} d={`M340 ${350 - (i + 1) * 30} H470`} stroke={INK} strokeWidth={1.2} opacity={0.35} />
      ))}
      <T x={405} y={340 - h2} a="middle" s={30} w={800} serif op={seg(p, 0.5, 0.8)}>{L(lang, "> 32 tỷ USD", "> $32B")}</T>
      <T x={405} y={392} a="middle" s={26} w={700}>9/2026</T>
      <Stamp x={175} y={150} text={L(lang, "ETF · 29/9/2026", "ETF · 29 SEP 2026")} color={GREEN} k={seg(p, 0.75, 0.95)} rot={-8} s={26} />
    </g>
  );
}

/* ---------------- chapter 3 ---------------- */

function SendScene({ p, e, lang }: P) {
  const name = "phong.near";
  const typed = name.slice(0, Math.round(name.length * smooth(seg(p, 0.05, 0.4))));
  const fly = smooth(seg(p, 0.6, 0.9));
  return (
    <g>
      {/* phone */}
      <rect x={60} y={20} width={230} height={380} rx={26} fill="#fff" stroke={INK} strokeWidth={4} />
      <T x={84} y={70} s={26} w={800}>{L(lang, "Gửi NEAR", "Send NEAR")}</T>
      <T x={84} y={118} s={26} w={600} fill={SOFT}>{L(lang, "Tới", "To")}</T>
      <rect x={80} y={128} width={190} height={46} fill={PAPER} stroke={INK} strokeWidth={2} />
      <T x={92} y={160} s={26} w={700}>{typed}</T>
      <T x={84} y={214} s={26} w={600} fill={SOFT}>{L(lang, "Số tiền", "Amount")}</T>
      <rect x={80} y={224} width={190} height={46} fill={PAPER} stroke={INK} strokeWidth={2} />
      <T x={92} y={256} s={26} w={700} op={seg(p, 0.4, 0.5)}>5 NEAR</T>
      <rect x={80} y={310} width={190} height={54} fill={seg(p, 0.55, 0.6) > 0.5 ? GREEN : INK} />
      <T x={175} y={346} a="middle" s={26} w={800} fill="#fff">{L(lang, "Gửi", "Send")}</T>
      {/* the letter flies to Phong */}
      <g transform={`translate(${lerp(190, 400, fly)} ${lerp(320, 150, fly)}) scale(${0.6 + 0.4 * fly})`} opacity={seg(p, 0.58, 0.62)}>
        <Env x={0} y={0} w={90} />
      </g>
      <Person x={500} y={250} s={1.3} fill={MINT} />
      <T x={500} y={310} a="middle" s={26} w={700}>Phong</T>
      <Check x={540} y={170} r={22} op={seg(p, 0.88, 0.95)} />
      <g opacity={seg(e, 0.3, 0.6)}>
        <T x={500} y={360} a="middle" s={26} w={600} fill={SOFT}>phong.near</T>
      </g>
    </g>
  );
}

function ClockScene({ p, lang, active, reduced }: P) {
  const t = useClock(active, reduced);
  const sweep = reduced ? 0.6 : (t % 2.4) / 2.4;
  const pages = [0.2, 0.45];
  const final = seg(p, 0.65, 0.8);
  return (
    <g>
      {/* timeline */}
      <path d="M50 330 H560" stroke={INK} strokeWidth={3} />
      {[0, 0.6, 1.2].map((s, i) => (
        <g key={i}>
          <path d={`M${80 + i * 200} 318 V342`} stroke={INK} strokeWidth={3} />
          <T x={80 + i * 200} y={384} a="middle" s={26} w={700}>{L(lang, `${String(s).replace(".", ",")} giây`, `${s} s`)}</T>
        </g>
      ))}
      {/* logbook pages appearing every 0.6 s */}
      {pages.map((a, i) => {
        const k = smooth(seg(p, a, a + 0.15));
        const x = 236 + i * 200;
        return (
          <g key={i} opacity={k} transform={`translate(0 ${(1 - k) * -30})`}>
            <rect x={x} y={160} width={90} height={124} fill="#fff" stroke={INK} strokeWidth={3} />
            {[0, 1, 2, 3].map((r) => (
              <path key={r} d={`M${x + 14} ${190 + r * 22} H${x + 76}`} stroke={GREY} strokeWidth={3} />
            ))}
            <T x={x + 45} y={146} a="middle" s={26} w={700}>{L(lang, `trang ${i + 1}`, `page ${i + 1}`)}</T>
          </g>
        );
      })}
      {/* the clock */}
      <circle cx={100} cy={200} r={70} fill="#fff" stroke={INK} strokeWidth={4} />
      <path d={`M100 200 L${100 + 52 * Math.sin(sweep * Math.PI * 2)} ${200 - 52 * Math.cos(sweep * Math.PI * 2)}`} stroke={GREEN} strokeWidth={5} strokeLinecap="round" />
      <circle cx={100} cy={200} r={6} fill={INK} />
      <Stamp x={430} y={90} text={L(lang, "ĐÃ CHỐT", "FINAL")} color={GREEN} k={final} rot={-6} s={30} />
    </g>
  );
}

function ExchangeScene({ p, lang }: P) {
  const rows = [
    { t: "NEAR Protocol", ok: true },
    { t: "BNB Smart Chain (BEP20)", ok: false },
    { t: "Ethereum (ERC20)", ok: false },
  ];
  const pick = smooth(seg(p, 0.35, 0.6));
  return (
    <g>
      <rect x={40} y={24} width={520} height={372} fill="#fff" stroke={INK} strokeWidth={3} />
      <T x={64} y={70} s={28} w={800}>{L(lang, "Rút NEAR", "Withdraw NEAR")}</T>
      <T x={64} y={116} s={26} w={600} fill={SOFT}>{L(lang, "Chọn mạng", "Choose network")}</T>
      {rows.map((r, i) => {
        const y = 136 + i * 74;
        const k = smooth(seg(p, 0.05 + i * 0.08, 0.25 + i * 0.08));
        const on = r.ok && pick > 0.5;
        return (
          <g key={i} opacity={k}>
            <rect x={64} y={y} width={472} height={58} fill={on ? MINT : PAPER} stroke={on ? GREEN : INK} strokeWidth={on ? 4 : 2} />
            <T x={84} y={y + 38} s={26} w={700}>{r.t}</T>
            {r.ok ? <Check x={508} y={y + 29} r={17} op={pick} /> : <Cross x={508} y={y + 29} r={17} op={seg(p, 0.6, 0.8)} />}
          </g>
        );
      })}
      <T x={64} y={378} s={26} w={700} fill={GREEN} op={seg(p, 0.7, 0.9)}>{L(lang, "Tới: phong.near", "To: phong.near")}</T>
    </g>
  );
}

/* ---------------- chapter 4 ---------------- */

function FeeScene({ p, lang }: P) {
  const k1 = smooth(seg(p, 0.05, 0.3));
  const k2 = smooth(seg(p, 0.3, 0.55));
  const eq = seg(p, 0.55, 0.75);
  const PostStamp = ({ x, y, k }: { x: number; y: number; k: number }) => (
    <g opacity={k} transform={`translate(${x} ${y}) rotate(${(1 - k) * 12})`}>
      <rect x={-82} y={-38} width={164} height={76} fill="#fff" stroke={GREEN} strokeWidth={3} strokeDasharray="5 4" />
      <T x={0} y={-2} a="middle" s={26} w={800} fill={GREEN}>{lang === "vi" ? "0,000045" : "0.000045"}</T>
      <T x={0} y={28} a="middle" s={26} w={700} fill={GREEN}>NEAR</T>
    </g>
  );
  return (
    <g>
      <g opacity={k1}>
        <Env x={30} y={110} w={230} />
        <T x={145} y={300} a="middle" s={34} w={800} serif>1 NEAR</T>
        <PostStamp x={170} y={160} k={k1} />
      </g>
      <T x={300} y={230} a="middle" s={60} w={800} op={eq}>=</T>
      <g opacity={k2}>
        <Env x={340} y={110} w={230} />
        <T x={455} y={300} a="middle" s={34} w={800} serif>1.000 NEAR</T>
        <PostStamp x={480} y={160} k={k2} />
      </g>
      <T x={300} y={370} a="middle" s={26} w={700} fill={GREEN} op={eq}>{L(lang, "phí như nhau · < 0,001 USD", "same fee · < $0.001")}</T>
    </g>
  );
}

function StorageScene({ p, lang }: P) {
  const n = Math.round(lerp(1, 4, smooth(seg(p, 0.05, 0.6))));
  const back = smooth(seg(p, 0.7, 0.95));
  return (
    <g>
      <path d="M40 330 H560 M40 330 V370 M560 330 V370" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 4 }, (_, i) => {
        const on = i < n;
        const removed = i === 3 && back > 0.05;
        const x = 60 + i * 126;
        return (
          <g key={i} opacity={on ? (removed ? 1 - back : 1) : 0.15}>
            <rect x={x} y={180} width={106} height={150} fill={KRAFT} stroke={INK} strokeWidth={3} />
            <T x={x + 53} y={246} a="middle" s={26} w={800}>100 KB</T>
            {/* padlock + coin */}
            <rect x={x + 33} y={272} width={40} height={32} fill={AMBER_S} stroke={INK} strokeWidth={2.5} />
            <path d={`M${x + 41} 272 v-10 a12 12 0 0 1 24 0 v10`} fill="none" stroke={INK} strokeWidth={2.5} />
          </g>
        );
      })}
      <T x={300} y={110} a="middle" s={30} w={800} serif>{L(lang, `${n} × 100 KB = ${n} NEAR`, `${n} × 100 KB = ${n} NEAR`)}</T>
      <T x={300} y={150} a="middle" s={26} w={600} fill={SOFT}>{L(lang, "đang bị khoá làm tiền cọc", "locked as a deposit")}</T>
      <g opacity={back} transform={`translate(${lerp(0, 40, back)} ${lerp(0, -150, back)})`}>
        <Coin x={490} y={300} r={30} />
      </g>
      <T x={560} y={400} a="end" s={26} w={700} fill={GREEN} op={back}>{L(lang, "xoá dữ liệu → nhận lại", "delete data → get it back")}</T>
    </g>
  );
}

function MistakesScene({ p, lang }: P) {
  const rows = [
    { a: "vy.near", b: "vi.near", t: L(lang, "sai một chữ", "one letter off") },
    { a: "NEAR", b: "BEP20", t: L(lang, "nhầm mạng", "wrong network") },
    { a: L(lang, "Cấp quyền?", "Approve?"), b: "", t: L(lang, "trang lạ", "strange site") },
  ];
  return (
    <g>
      {rows.map((r, i) => {
        const y = 30 + i * 128;
        const k = smooth(seg(p, 0.05 + i * 0.22, 0.25 + i * 0.22));
        return (
          <g key={i} opacity={0.2 + 0.8 * k}>
            <rect x={40} y={y} width={520} height={108} fill="#fff" stroke={INK} strokeWidth={3} />
            <T x={70} y={y + 50} s={32} w={800} serif>{r.a}</T>
            {r.b && <T x={70 + r.a.length * 17 + 18} y={y + 50} s={32} w={800} fill={RED}>≠ {r.b}</T>}
            <T x={70} y={y + 88} s={26} w={600} fill={SOFT}>{r.t}</T>
            <Cross x={510} y={y + 54} r={26} op={k} />
          </g>
        );
      })}
    </g>
  );
}

/* ---------------- chapter 5 ---------------- */

function CounterScene({ p, lang }: P) {
  const bids = [
    { n: "A", w: 0.92 },
    { n: "B", w: 0.76 },
    { n: "C", w: 0.6 },
  ];
  const race = smooth(seg(p, 0.15, 0.55));
  const win = seg(p, 0.6, 0.75);
  const go = smooth(seg(p, 0.72, 0.95));
  return (
    <g>
      {/* Vy's request slip */}
      <g transform="rotate(-3 130 120)">
        <rect x={30} y={30} width={210} height={190} fill="#fff" stroke={INK} strokeWidth={3} />
        <T x={48} y={70} s={26} w={800}>{L(lang, "Phiếu của Vy", "Vy's slip")}</T>
        <T x={48} y={114} s={26} w={700}>USDT · TRON</T>
        <T x={48} y={150} s={26} w={800} fill={GREEN}>↓</T>
        <T x={48} y={192} s={26} w={700}>SOL · Solana</T>
      </g>
      {/* bids */}
      {bids.map((b, i) => {
        const y = 260 + i * 52;
        return (
          <g key={i}>
            <T x={40} y={y + 26} s={26} w={800}>{b.n}</T>
            <rect x={78} y={y + 4} width={300} height={28} fill={PAPER} stroke={INK} strokeWidth={2} />
            <rect x={78} y={y + 4} width={300 * b.w * race} height={28} fill={i === 0 ? INK : GREY} />
          </g>
        );
      })}
      <Stamp x={440} y={170} text={L(lang, "A NHẬN VIỆC", "A WINS")} color={GREEN} k={win} rot={-8} s={26} />
      {/* the coin arrives */}
      <Arrow x1={400} y1={300} x2={470} y2={300} c={GREEN} sw={5} k={go} />
      <g opacity={go}>
        <circle cx={530} cy={300} r={44} fill={NEARG} stroke={INK} strokeWidth={3} />
        <T x={530} y={310} a="middle" s={28} w={800}>SOL</T>
      </g>
    </g>
  );
}

function GrowthScene({ p, lang }: P) {
  const bars = [
    { v: 5, d: L(lang, "11/25", "11/25") },
    { v: 10, d: L(lang, "1/26", "1/26") },
    { v: 20, d: L(lang, "6/26", "6/26") },
    { v: 40, d: L(lang, "11/26", "11/26") },
  ];
  return (
    <g>
      <path d="M40 350 H570" stroke={INK} strokeWidth={2.5} />
      {bars.map((b, i) => {
        const k = smooth(seg(p, 0.05 + i * 0.18, 0.3 + i * 0.18));
        const h = (b.v / 40) * 240 * k;
        const x = 70 + i * 128;
        return (
          <g key={i}>
            <rect x={x} y={350 - h} width={92} height={h} fill={i === 3 ? NEARG : KRAFT} stroke={INK} strokeWidth={2.5} />
            {Array.from({ length: Math.floor(h / 26) }, (_, r) => (
              <path key={r} d={`M${x} ${350 - (r + 1) * 26} H${x + 92}`} stroke={INK} strokeWidth={1} opacity={0.3} />
            ))}
            <T x={x + 46} y={340 - h} a="middle" s={28} w={800} serif op={k}>{L(lang, `${b.v} tỷ`, `$${b.v}B`)}</T>
            <T x={x + 46} y={390} a="middle" s={26} w={600} fill={SOFT}>{b.d}</T>
          </g>
        );
      })}
    </g>
  );
}

function BuybackScene({ p, lang, active, reduced }: P) {
  const t = useClock(active, reduced);
  const fill = smooth(seg(p, 0.1, 0.9));
  return (
    <g>
      {/* the counter */}
      <rect x={30} y={70} width={200} height={130} fill={MINT} stroke={INK} strokeWidth={3} />
      <T x={130} y={128} a="middle" s={26} w={800}>NEAR</T>
      <T x={130} y={162} a="middle" s={26} w={800}>Intents</T>
      <T x={130} y={240} a="middle" s={26} w={600} fill={SOFT}>{L(lang, "thu phí", "collects fees")}</T>
      {/* coins falling into the jar */}
      {[0, 1, 2].map((i) => {
        const ph = reduced ? 0.5 : ((t * 0.6 + i / 3) % 1);
        const x = lerp(240, 400, ph);
        const y = 130 + Math.sin(ph * Math.PI) * -60 + ph * 120;
        return <Coin key={i} x={x} y={y} r={18} op={fill > 0.05 ? 1 - Math.max(0, ph - 0.85) * 6 : 0} />;
      })}
      {/* the jar */}
      <path d="M380 150 V370 H560 V150" fill="none" stroke={INK} strokeWidth={4} />
      <rect x={382} y={370 - 216 * fill} width={176} height={216 * fill} fill={NEARG} opacity={0.75} />
      <T x={470} y={140} a="middle" s={26} w={800}>{L(lang, "Mua lại NEAR", "NEAR buyback")}</T>
      <T x={470} y={300} a="middle" s={30} w={800} serif op={seg(p, 0.6, 0.85)}>{L(lang, "> 8 triệu", "> $8M")}</T>
      <T x={470} y={340} a="middle" s={26} w={700} op={seg(p, 0.6, 0.85)}>{L(lang, "USD", "")}</T>
      <T x={40} y={400} s={26} w={600} fill={SOFT}>{L(lang, "từ 2/2026", "since Feb 2026")}</T>
    </g>
  );
}

/* ---------------- chapter 6 ---------------- */

function PaperScene({ p, lang }: P) {
  const hi = seg(p, 0.25, 0.4);
  const out = smooth(seg(p, 0.5, 0.85));
  return (
    <g>
      <rect x={40} y={24} width={290} height={372} fill="#fff" stroke={INK} strokeWidth={3} />
      <T x={185} y={70} a="middle" s={26} w={800} serif>Attention Is</T>
      <T x={185} y={102} a="middle" s={26} w={800} serif>All You Need</T>
      <T x={185} y={140} a="middle" s={26} w={600} fill={SOFT}>Google · 2017</T>
      {Array.from({ length: 8 }, (_, i) => {
        const x = 78 + (i % 4) * 72;
        const y = 196 + Math.floor(i / 4) * 70;
        const me = i === 5;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={20} fill={me && hi > 0.5 ? NEARG : "#fff"} stroke={INK} strokeWidth={2.5} />
          </g>
        );
      })}
      <g opacity={hi}>
        <path d="M222 286 L222 322" stroke={GREEN} strokeWidth={3} />
        <T x={185} y={352} a="middle" s={26} w={800} fill={GREEN}>Illia Polosukhin</T>
      </g>
      <Arrow x1={344} y1={210} x2={404} y2={210} k={out} sw={5} />
      {["ChatGPT", "Gemini", "Claude"].map((n, i) => (
        <g key={n} opacity={seg(p, 0.6 + i * 0.1, 0.75 + i * 0.1)}>
          <rect x={420} y={110 + i * 74} width={150} height={56} fill={KRAFT} stroke={INK} strokeWidth={2.5} />
          <T x={495} y={148 + i * 74} a="middle" s={26} w={800}>{n}</T>
        </g>
      ))}
      <T x={495} y={360} a="middle" s={26} w={600} fill={SOFT} op={out}>{L(lang, "AI ngày nay", "AI today")}</T>
    </g>
  );
}

function AgentpayScene({ p, lang }: P) {
  const walk = smooth(seg(p, 0.05, 0.9));
  const x = lerp(70, 520, walk);
  const paid = seg(p, 0.42, 0.55);
  const limit = 1 - 0.25 * paid;
  return (
    <g>
      <path d="M40 300 H570" stroke={INK} strokeWidth={3} />
      {[1, 2, 3].map((s, i) => (
        <g key={s}>
          <rect x={120 + i * 170} y={276} width={48} height={48} fill={i === 1 ? AMBER_S : "#fff"} stroke={INK} strokeWidth={2.5} />
          <T x={144 + i * 170} y={310} a="middle" s={26} w={800}>{s}</T>
        </g>
      ))}
      <T x={314} y={368} a="middle" s={26} w={700} fill={AMBER}>{L(lang, "dữ liệu tính phí", "paid data")}</T>
      {/* the toll gate at step 2 */}
      <path d={`M290 ${paid > 0.5 ? 150 : 236} L290 250`} stroke={paid > 0.5 ? GREEN : RED} strokeWidth={6} />
      {/* the courier */}
      <g transform={`translate(${x} 0)`}>
        <rect x={-30} y={176} width={60} height={56} fill="#fff" stroke={INK} strokeWidth={3} />
        <circle cx={-12} cy={202} r={5} fill={INK} />
        <circle cx={12} cy={202} r={5} fill={INK} />
        <path d="M0 176 V160" stroke={INK} strokeWidth={3} />
        <circle cx={0} cy={156} r={6} fill={NEARG} stroke={INK} strokeWidth={2} />
        <path d="M-18 232 V262 M18 232 V262" stroke={INK} strokeWidth={4} />
      </g>
      <g opacity={paid} transform={`translate(0 ${(1 - paid) * 20})`}>
        <Coin x={290} y={110} r={26} />
        <T x={330} y={118} s={26} w={700} fill={GREEN}>{L(lang, "tự trả qua Intents", "pays via Intents")}</T>
      </g>
      {/* spending limit */}
      <T x={40} y={56} s={26} w={700}>{L(lang, "Hạn mức", "Limit")}</T>
      <rect x={40} y={70} width={170} height={20} fill={PAPER} stroke={INK} strokeWidth={2} />
      <rect x={40} y={70} width={170 * limit} height={20} fill={GREEN} />
    </g>
  );
}

function SealedScene({ p, lang }: P) {
  const seal = smooth(seg(p, 0.15, 0.4));
  const eye = seg(p, 0.5, 0.7);
  return (
    <g>
      <Env x={40} y={80} w={320}>
        <T x={200} y={260} a="middle" s={26} w={600} fill={SOFT} op={1 - seal}>{L(lang, "câu hỏi của bạn", "your question")}</T>
      </Env>
      <g opacity={seal} transform={`translate(200 190) scale(${1.4 - 0.4 * seal})`}>
        <circle cx={0} cy={0} r={46} fill={RED} />
        <circle cx={0} cy={0} r={34} fill="none" stroke="#fff" strokeWidth={3} />
        <image href={asset("/near-logo-white.png")} x={-22} y={-22} width={44} height={44} />
      </g>
      {/* the server that can't look in */}
      <rect x={420} y={110} width={140} height={190} fill="#fff" stroke={INK} strokeWidth={3} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <path d={`M436 ${150 + i * 50} H544`} stroke={INK} strokeWidth={2} />
          <circle cx={530} cy={132 + i * 50} r={5} fill={GREEN} />
        </g>
      ))}
      <g opacity={eye}>
        <path d="M440 352 Q490 318 540 352 Q490 386 440 352 Z" fill="#fff" stroke={INK} strokeWidth={3} />
        <circle cx={490} cy={352} r={10} fill={INK} />
        <path d="M444 380 L536 324" stroke={RED} strokeWidth={6} />
      </g>
      <T x={490} y={90} a="middle" s={26} w={700}>{L(lang, "máy chủ", "server")}</T>
    </g>
  );
}

/* ---------------- chapter 7 ---------------- */

function KeepersScene({ p, lang }: P) {
  const k = smooth(seg(p, 0.2, 0.75));
  return (
    <g>
      {Array.from({ length: 30 }, (_, i) => {
        const x = 70 + (i % 10) * 51;
        const y = 64 + Math.floor(i / 10) * 64;
        const big = i < 3;
        return <Computer key={i} x={x} y={y} s={big ? 1.25 : 1} on={big && seg(p, 0.75, 0.9) > 0.5} c={INK} />;
      })}
      <T x={300} y={258} a="middle" s={26} w={600} fill={SOFT}>{L(lang, "mỗi máy = khoảng 13 máy thật", "each = about 13 real ones")}</T>
      {/* share of NEAR locked */}
      <rect x={40} y={290} width={520} height={44} fill={PAPER} stroke={INK} strokeWidth={2.5} />
      <rect x={40} y={290} width={520 * 0.44 * k} height={44} fill={NEARG} />
      <T x={52} y={322} s={26} w={800}>{L(lang, `${Math.round(44 * k)}% NEAR đang khoá`, `${Math.round(44 * k)}% of NEAR locked`)}</T>
      <T x={40} y={392} s={26} w={700} fill={GREEN} op={seg(p, 0.75, 0.9)}>{L(lang, "vài máy lớn nhất nắm > 1/3", "a few biggest hold > 1/3")}</T>
    </g>
  );
}

function VoteScene({ p, lang }: P) {
  const fillK = smooth(seg(p, 0.1, 0.5));
  const stamp = seg(p, 0.65, 0.85);
  const X = (v: number) => 50 + v * 5;
  return (
    <g>
      <T x={50} y={60} s={28} w={800}>{L(lang, "Phiếu đồng ý (6–8/2025)", "Yes votes (Jun–Aug 2025)")}</T>
      <rect x={50} y={110} width={500} height={60} fill={PAPER} stroke={INK} strokeWidth={3} />
      <rect x={50} y={110} width={500 * 0.45 * fillK} height={60} fill={RED_S} stroke={RED} strokeWidth={fillK > 0.02 ? 2 : 0} />
      <T x={62} y={152} s={30} w={800} fill={RED} serif>{`${Math.round(45 * fillK)}%`}</T>
      <path d={`M${X(66.67)} 92 V188`} stroke={INK} strokeWidth={4} strokeDasharray="8 6" />
      <T x={X(66.67)} y={220} a="middle" s={26} w={800}>{L(lang, "cần 66,67%", "needs 66.67%")}</T>
      <T x={50} y={296} s={32} w={800} serif>{L(lang, "In thêm tối đa: 5% → 2,5%", "Max printing: 5% → 2.5%")}</T>
      <Stamp x={300} y={360} text={L(lang, "VẪN ÁP DỤNG · 30/10/2025", "APPLIED ANYWAY · 30 OCT 2025")} color={RED} k={stamp} rot={-4} s={26} />
    </g>
  );
}

function HouseScene({ p, lang }: P) {
  const k = smooth(seg(p, 0.05, 0.85));
  const X = (yr: number) => 70 + ((yr - 2024.5) / (2029 - 2024.5)) * 480;
  const Y = (v: number) => 330 - (v / 5.5) * 260;
  const pts: [number, number][] = [[2024.5, 5], [2025.83, 5], [2025.83, 2.5], [2026.9, 2.5], [2028.9, 1.6], [2029, 1.6]];
  const d = pts.map(([x, v], i) => `${i ? "L" : "M"}${X(x)} ${Y(v)}`).join(" ");
  return (
    <g>
      <path d="M70 330 H560" stroke={INK} strokeWidth={2.5} />
      {[2025, 2026, 2027, 2028].map((y) => (
        <T key={y} x={X(y)} y={372} a="middle" s={26} w={600} fill={SOFT}>{y}</T>
      ))}
      <path d={d} fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - k} />
      <T x={X(2024.6)} y={Y(5) - 16} s={28} w={800} serif>5%</T>
      <T x={X(2026) - 8} y={Y(2.5) - 16} s={28} w={800} serif op={seg(p, 0.35, 0.5)}>{L(lang, "2,5%", "2.5%")}</T>
      <g opacity={seg(p, 0.7, 0.9)}>
        <circle cx={X(2028.9)} cy={Y(1.6)} r={8} fill={GREEN} />
        <T x={X(2028.9)} y={Y(1.6) - 20} a="end" s={30} w={800} fill={GREEN} serif>{L(lang, "1,6%", "1.6%")}</T>
      </g>
      <Stamp x={400} y={66} text={L(lang, "99,96% ĐỒNG Ý", "99.96% YES")} color={GREEN} k={seg(p, 0.5, 0.7)} rot={-6} s={26} />
      <T x={70} y={410} s={26} w={600} fill={SOFT}>{L(lang, "mức in thêm tối đa mỗi năm", "max new coins per year")}</T>
    </g>
  );
}

/* ---------------- chapter 8 ---------------- */

function HackScene({ p, lang }: P) {
  const down = smooth(seg(p, 0.05, 0.3));
  const up = smooth(seg(p, 0.55, 0.8));
  const shutter = down * (1 - up * 0.85);
  return (
    <g>
      <rect x={30} y={40} width={270} height={40} fill={INK} />
      <T x={165} y={70} a="middle" s={26} w={800} fill="#fff">NEAR Intents</T>
      <rect x={30} y={80} width={270} height={250} fill={MINT} stroke={INK} strokeWidth={3} />
      <rect x={30} y={80} width={270} height={250 * shutter} fill="#d9d4c7" stroke={INK} strokeWidth={3} />
      {Array.from({ length: Math.floor((250 * shutter) / 22) }, (_, i) => (
        <path key={i} d={`M30 ${80 + (i + 1) * 22} H300`} stroke={INK} strokeWidth={1.5} opacity={0.5} />
      ))}
      <Stamp x={165} y={200} text={L(lang, "TẠM ĐÓNG", "CLOSED")} color={RED} k={seg(p, 0.2, 0.35) * (1 - up)} rot={-8} s={30} />
      {/* status board */}
      {[
        { t: L(lang, "Dừng", "Halted"), c: RED, k: seg(p, 0.15, 0.3) },
        { t: L(lang, "~1 giờ: chạy lại", "~1 h: back"), c: GREEN, k: seg(p, 0.55, 0.7) },
        { t: L(lang, "~12 giờ: 11 mạng", "~12 h: 11 nets"), c: AMBER, k: seg(p, 0.75, 0.9) },
      ].map((r, i) => (
        <g key={i} opacity={r.k}>
          <rect x={318} y={100 + i * 76} width={20} height={20} fill={r.c} />
          <T x={348} y={118 + i * 76} s={26} w={700}>{r.t}</T>
        </g>
      ))}
      <T x={30} y={384} s={26} w={700} fill={RED}>{L(lang, "1/10/2026 · ~3,8 triệu USD", "1 Oct 2026 · ~$3.8M")}</T>
    </g>
  );
}

function DropScene({ p, lang }: P) {
  const k = smooth(seg(p, 0.05, 0.6));
  const arrow = smooth(seg(p, 0.6, 0.85));
  return (
    <g>
      <Axes lang={lang} />
      <path d={pricePath(1)} fill="none" stroke={INK} strokeWidth={3} opacity={0.35} />
      <path d={pricePath(1)} fill="none" stroke={RED} strokeWidth={4} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - k} />
      <circle cx={px(2022.04)} cy={py(20.44)} r={8} fill={INK} />
      <T x={px(2022.04) + 14} y={py(20.44) + 8} s={26} w={800}>{L(lang, "20,44", "20.44")}</T>
      <circle cx={px(2026.93)} cy={py(2.56)} r={8} fill={RED} opacity={k} />
      <T x={px(2026.93) + 14} y={py(2.56) + 9} s={26} w={800} fill={RED} op={k}>{L(lang, "2,56", "2.56")}</T>
      <Arrow x1={px(2022.04) + 120} y1={py(20.44)} x2={px(2022.04) + 120} y2={py(3)} c={RED} sw={5} k={arrow} />
      <T x={px(2022.04) + 140} y={py(11)} s={40} w={800} fill={RED} serif op={arrow}>−87%</T>
    </g>
  );
}

function LeanScene({ p, lang }: P) {
  const k = smooth(seg(p, 0.05, 0.6));
  const a = 0.85 * k * Math.PI * 2;
  const cx = 170;
  const cy = 210;
  const r = 130;
  const ex = cx + r * Math.sin(a);
  const ey = cy - r * Math.cos(a);
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={KRAFT} stroke={INK} strokeWidth={3} />
      {k > 0.01 && <path d={`M${cx} ${cy} L${cx} ${cy - r} A${r} ${r} 0 ${a > Math.PI ? 1 : 0} 1 ${ex} ${ey} Z`} fill={NEARG} stroke={INK} strokeWidth={3} />}
      <T x={cx} y={cy + 12} a="middle" s={44} w={800} serif>{`${Math.round(85 * k)}%`}</T>
      <g opacity={seg(p, 0.5, 0.7)}>
        <rect x={340} y={110} width={24} height={24} fill={NEARG} stroke={INK} strokeWidth={2} />
        <T x={376} y={132} s={26} w={700}>{L(lang, "quầy Intents", "Intents")}</T>
        <rect x={340} y={160} width={24} height={24} fill={KRAFT} stroke={INK} strokeWidth={2} />
        <T x={376} y={182} s={26} w={700}>{L(lang, "còn lại", "the rest")}</T>
      </g>
      <g opacity={seg(p, 0.7, 0.9)}>
        <T x={340} y={270} s={26} w={800}>{L(lang, "Q1/2026:", "Q1 2026:")}</T>
        <T x={340} y={306} s={26} w={600}>{L(lang, "78% giao dịch", "78% of txs had")}</T>
        <T x={340} y={340} s={26} w={600}>{L(lang, "được trả phí hộ", "fees paid by apps")}</T>
      </g>
    </g>
  );
}

/* ---------------- chapter 9 ---------------- */

function CoinScene({ p, lang, active, reduced }: P) {
  const t = useClock(active, reduced);
  const spin = reduced ? 1 : Math.abs(Math.cos(t * 0.9));
  const tag = smooth(seg(p, 0.2, 0.5));
  return (
    <g>
      <g transform={`translate(190 210) scale(${0.25 + 0.75 * spin} 1)`}>
        <Coin x={0} y={0} r={130} />
      </g>
      <g opacity={tag} transform={`translate(${(1 - tag) * 30} 0)`}>
        <path d="M330 150 H560 V250 H330 L300 200 Z" fill={MINT} stroke={INK} strokeWidth={3} />
        <circle cx={326} cy={200} r={7} fill={INK} />
        <T x={445} y={196} a="middle" s={34} w={800} serif>{L(lang, "≈ 2,56 USD", "≈ $2.56")}</T>
        <T x={445} y={234} a="middle" s={26} w={600} fill={SOFT}>{L(lang, "5/12/2026", "5 Dec 2026")}</T>
      </g>
      <T x={445} y={320} a="middle" s={26} w={700} op={seg(p, 0.5, 0.7)}>{L(lang, "~1,31 tỷ đồng", "~1.31B coins")}</T>
      <T x={445} y={356} a="middle" s={26} w={600} fill={SOFT} op={seg(p, 0.6, 0.8)}>{L(lang, "không có trần cố định", "no fixed cap")}</T>
    </g>
  );
}

function ListScene({ p, items, good }: { p: number; items: { big: string; t: string }[]; good: boolean }) {
  return (
    <g>
      {items.map((it, i) => {
        const y = 28 + i * 128;
        const k = smooth(seg(p, 0.05 + i * 0.22, 0.25 + i * 0.22));
        return (
          <g key={i} opacity={0.2 + 0.8 * k} transform={`translate(${(1 - k) * 20} 0)`}>
            <rect x={40} y={y} width={520} height={110} fill={good ? MINT : RED_S} stroke={INK} strokeWidth={3} />
            <T x={70} y={y + 66} s={40} w={800} serif>{it.big}</T>
            <T x={250} y={y + 64} s={26} w={700}>{it.t}</T>
            {good ? <Check x={520} y={y + 55} r={24} op={k} /> : <Cross x={520} y={y + 55} r={24} op={k} />}
          </g>
        );
      })}
    </g>
  );
}

function PlusScene({ p, lang }: P) {
  return (
    <ListScene
      p={p}
      good
      items={[
        { big: "vy.near", t: L(lang, "gửi bằng tên", "send by name") },
        { big: L(lang, "~1 giây", "~1 s"), t: L(lang, "là chốt hẳn", "and it's final") },
        { big: L(lang, "40 tỷ", "$40B"), t: L(lang, "qua quầy Intents", "via Intents") },
      ]}
    />
  );
}

function MinusScene({ p, lang }: P) {
  return (
    <ListScene
      p={p}
      good={false}
      items={[
        { big: "−87%", t: L(lang, "so với đỉnh 2022", "from the 2022 peak") },
        { big: "85%", t: L(lang, "thu từ một quầy", "income from one counter") },
        { big: L(lang, "3,8 tr", "$3.8M"), t: L(lang, "USD bị lấy", "stolen") },
      ]}
    />
  );
}

/* ---------------- registry ---------------- */

const MAP: Record<SceneKey, (p: P) => ReactNode> = {
  office: OfficeScene,
  names: NamesScene,
  three: ThreeScene,
  payroll: PayrollScene,
  peak: PeakScene,
  comeback: ComebackScene,
  send: SendScene,
  clock: ClockScene,
  exchange: ExchangeScene,
  fee: FeeScene,
  storage: StorageScene,
  mistakes: MistakesScene,
  counter: CounterScene,
  growth: GrowthScene,
  buyback: BuybackScene,
  paper: PaperScene,
  agentpay: AgentpayScene,
  sealed: SealedScene,
  keepers: KeepersScene,
  vote: VoteScene,
  house: HouseScene,
  hack: HackScene,
  drop: DropScene,
  lean: LeanScene,
  coin: CoinScene,
  plus: PlusScene,
  minus: MinusScene,
};

export default function Scene({ k, ...rest }: { k: SceneKey } & P) {
  const C = MAP[k];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" preserveAspectRatio="xMidYMid meet" role="img" aria-label={k} style={{ fontFamily: "var(--font-sans)" }}>
      <C {...rest} />
    </svg>
  );
}
