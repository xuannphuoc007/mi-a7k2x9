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

/* ---------------- people & props for story pictures ---------------- */

const SKIN = "#f1d2b4";

/** a person drawn from the chest up; (x, y) is the centre of the head */
function Who({ x, y, s = 1, who = "vy", shirt, label, op = 1 }: { x: number; y: number; s?: number; who?: "vy" | "phong" | "man" | "woman"; shirt?: string; label?: string; op?: number }) {
  const sh = shirt ?? (who === "vy" ? NEARG : who === "phong" ? KRAFT_D : who === "woman" ? AMBER_S : "#d9d4c7");
  return (
    <g opacity={op}>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M-40 78 C-40 44 -26 34 0 34 C26 34 40 44 40 78 Z" fill={sh} stroke={INK} strokeWidth={3} />
        {(who === "vy" || who === "woman") && <path d="M-26 6 C-30 -30 30 -30 26 6 L26 26 L-26 26 Z" fill={INK} />}
        <circle cx={0} cy={0} r={22} fill={SKIN} stroke={INK} strokeWidth={3} />
        {who === "vy" && <circle cx={0} cy={-30} r={10} fill={INK} />}
        {(who === "vy" || who === "woman") && <path d="M-22 -4 C-18 -24 18 -24 22 -4 C10 -12 -6 -14 -22 -4 Z" fill={INK} />}
        {(who === "phong" || who === "man") && <path d="M-22 -2 C-24 -26 24 -26 22 -2 L16 -10 L6 -4 L-4 -10 L-14 -4 Z" fill={INK} />}
        <circle cx={-8} cy={2} r={2.6} fill={INK} />
        <circle cx={8} cy={2} r={2.6} fill={INK} />
        <path d="M-6 11 Q0 15 6 11" fill="none" stroke={INK} strokeWidth={2.2} strokeLinecap="round" />
      </g>
      {label && <T x={x} y={y + 78 * s + 30} a="middle" s={26} w={700}>{label}</T>}
    </g>
  );
}

/** a phone with a screen; children are drawn in the phone's own coordinates (0,0 = top-left of the screen) */
function Phone({ x, y, w = 150, h = 230, children }: { x: number; y: number; w?: number; h?: number; children?: ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={20} fill={INK} />
      <rect x={x + 8} y={y + 16} width={w - 16} height={h - 32} rx={8} fill="#fff" />
      <g transform={`translate(${x + 8} ${y + 16})`}>{children}</g>
    </g>
  );
}

/** speech bubble with a small tail pointing down-left or down-right */
function Bubble({ x, y, w, h, text, tail = "left", fill = "#fff", color = INK, op = 1, s = 26 }: { x: number; y: number; w: number; h: number; text: string; tail?: "left" | "right"; fill?: string; color?: string; op?: number; s?: number }) {
  const tx = tail === "left" ? x + 26 : x + w - 26;
  return (
    <g opacity={op}>
      <path d={`M${tx - 10} ${y + h - 2} L${tx + (tail === "left" ? -14 : 14)} ${y + h + 20} L${tx + 12} ${y + h - 2}`} fill={fill} stroke={INK} strokeWidth={2.5} />
      <rect x={x} y={y} width={w} height={h} rx={14} fill={fill} stroke={INK} strokeWidth={2.5} />
      <path d={`M${tx - 9} ${y + h - 1.5} L${tx + 11} ${y + h - 1.5}`} stroke={fill} strokeWidth={4} />
      <T x={x + w / 2} y={y + h / 2 + s * 0.36} a="middle" s={s} w={700} fill={color}>{text}</T>
    </g>
  );
}

/** a desktop monitor with a line of the shared record on it */
function Monitor({ x, y, w = 160, on = 0, text }: { x: number; y: number; w?: number; on?: number; text: string }) {
  const h = w * 0.56;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#fff" stroke={INK} strokeWidth={3} />
      <path d={`M${x + w / 2 - 18} ${y + h + 18} H${x + w / 2 + 18} M${x + w / 2} ${y + h} V${y + h + 18}`} stroke={INK} strokeWidth={3} />
      <rect x={x + 8} y={y + h / 2 - 20} width={(w - 16) * on} height={40} fill={MINT} />
      <T x={x + w / 2} y={y + h / 2 + 9} a="middle" s={26} w={800} op={on > 0.05 ? 1 : 0}>{text}</T>
    </g>
  );
}

/* ---------------- chapter 1 ---------------- */

function OfficeScene({ p, lang }: P) {
  const sync = smooth(seg(p, 0.15, 0.7));
  const mons = [
    { x: 250, y: 28 },
    { x: 430, y: 28 },
    { x: 250, y: 178 },
    { x: 430, y: 178 },
  ];
  return (
    <g>
      <Phone x={40} y={60} w={150} h={220}>
        <T x={67} y={44} a="middle" s={26} w={800}>vy.near</T>
        <T x={67} y={110} a="middle" s={40} w={800} serif>12</T>
        <T x={67} y={146} a="middle" s={26} w={700} fill={GREEN}>NEAR</T>
      </Phone>
      <Who x={115} y={330} s={0.62} who="vy" />
      {mons.map((m, i) => (
        <Monitor key={i} x={m.x} y={m.y} w={150} on={smooth(seg(sync, i * 0.15, 0.4 + i * 0.15))} text="vy.near 12" />
      ))}
      <path d="M195 170 C220 170 225 80 250 80" fill="none" stroke={GREY} strokeWidth={2.5} strokeDasharray="6 6" />
      <path d="M195 170 C220 170 225 230 250 230" fill="none" stroke={GREY} strokeWidth={2.5} strokeDasharray="6 6" />
      <Tag x={420} y={395} text={L(lang, "máy nào cũng ghi y hệt", "every computer shows the same")} bg={GREEN} s={26} op={seg(p, 0.7, 0.85)} />
    </g>
  );
}

function ThreeScene({ p, lang }: P) {
  const items = [
    { name: L(lang, "Mạng NEAR", "NEAR network"), sub: L(lang, "giữ & gửi tiền", "keep & send") },
    { name: "NEAR Intents", sub: L(lang, "đổi tiền", "swap money") },
    { name: "NEAR AI", sub: L(lang, "trợ lý AI", "AI assistant") },
  ];
  return (
    <g>
      {items.map((it, i) => {
        const k = smooth(seg(p, 0.08 + i * 0.22, 0.3 + i * 0.22));
        const x = 18 + i * 194;
        return (
          <g key={i} opacity={0.15 + 0.85 * k} transform={`translate(0 ${(1 - k) * 14})`}>
            <rect x={x} y={20} width={180} height={190} fill={i === 0 ? "#fff" : i === 1 ? MINT : AMBER_S} stroke={INK} strokeWidth={3} />
            {i === 0 && (
              <g>
                <rect x={x + 62} y={42} width={56} height={84} rx={10} fill={INK} />
                <rect x={x + 67} y={52} width={46} height={64} fill="#fff" />
                <T x={x + 90} y={94} a="middle" s={26} w={800} fill={GREEN}>N</T>
              </g>
            )}
            {i === 1 && (
              <g>
                <Arrow x1={x + 40} y1={66} x2={x + 140} y2={66} sw={5} />
                <Arrow x1={x + 140} y1={104} x2={x + 40} y2={104} sw={5} c={GREEN} />
              </g>
            )}
            {i === 2 && (
              <g>
                <rect x={x + 58} y={44} width={64} height={56} rx={10} fill="#fff" stroke={INK} strokeWidth={3} />
                <circle cx={x + 78} cy={70} r={5} fill={INK} />
                <circle cx={x + 102} cy={70} r={5} fill={INK} />
                <path d={`M${x + 90} 44 V30`} stroke={INK} strokeWidth={3} />
                <circle cx={x + 90} cy={28} r={6} fill={NEARG} stroke={INK} strokeWidth={2} />
                <path d={`M${x + 70} 100 v18 M${x + 110} 100 v18`} stroke={INK} strokeWidth={4} />
              </g>
            )}
            <T x={x + 90} y={162} a="middle" s={26} w={800}>{it.name}</T>
            <T x={x + 90} y={196} a="middle" s={26} w={600} fill={SOFT}>{it.sub}</T>
            <path d={`M${x + 90} 210 L300 296`} stroke={GREY} strokeWidth={2.5} strokeDasharray="6 6" opacity={k} />
          </g>
        );
      })}
      <Who x={300} y={330} s={0.7} who="vy" />
      <Bubble x={360} y={290} w={110} h={52} text="NEAR?" tail="left" op={seg(p, 0, 0.1) + 0.0001} />
    </g>
  );
}

/* ---------------- chapter 2 ---------------- */

function PeakScene({ p, lang }: P) {
  const a = smooth(seg(p, 0.05, 0.3));
  const b = smooth(seg(p, 0.3, 0.6));
  const c = smooth(seg(p, 0.6, 0.9));
  const ground = 350;
  const pole = (x: number, h: number, k: number, label: string, col: string) => (
    <g opacity={k}>
      <rect x={x - 6} y={ground - h * k} width={12} height={h * k} fill={INK} />
      <g transform={`translate(0 ${-h * k})`}>
        <Coin x={x} y={ground - 40} r={36} />
      </g>
      <Tag x={x} y={ground - h * k - 96} text={label} bg={col} s={26} />
    </g>
  );
  return (
    <g>
      <path d={`M20 ${ground} H580`} stroke={INK} strokeWidth={3} />
      {/* 2020: the door opens */}
      <g opacity={a}>
        <rect x={50} y={190} width={110} height={160} fill={KRAFT} stroke={INK} strokeWidth={3} />
        <path d={`M105 190 V350`} stroke={INK} strokeWidth={2} />
        <path d={`M105 190 L${105 - 50 * a} 206 L${105 - 50 * a} 334 L105 350 Z`} fill="#fff" stroke={INK} strokeWidth={3} />
        <Tag x={105} y={160} text={L(lang, "MỞ CỬA", "OPEN")} bg={GREEN} s={26} />
      </g>
      {pole(300, 200, b, L(lang, "20,44 USD", "$20.44"), GREEN)}
      {pole(480, 20, c, L(lang, "0,86 USD", "$0.86"), RED)}
      <T x={105} y={392} a="middle" s={26} w={700}>10/2020</T>
      <T x={300} y={392} a="middle" s={26} w={700} op={b}>1/2022</T>
      <T x={480} y={392} a="middle" s={26} w={700} op={c}>2/2026</T>
    </g>
  );
}

function ComebackScene({ p, lang }: P) {
  const n = Math.round(lerp(1, 7, smooth(seg(p, 0.1, 0.75))));
  const robot = seg(p, 0.7, 0.85);
  return (
    <g>
      {/* the swap service's shop */}
      <rect x={30} y={70} width={170} height={260} fill="#fff" stroke={INK} strokeWidth={3} />
      <path d="M24 70 L206 70 L196 30 L34 30 Z" fill={NEARG} stroke={INK} strokeWidth={3} />
      <T x={115} y={60} a="middle" s={26} w={800}>Intents</T>
      <rect x={60} y={180} width={110} height={150} fill={MINT} stroke={INK} strokeWidth={3} />
      {/* the queue */}
      {Array.from({ length: 7 }, (_, i) => (
        <Who key={i} x={250 + i * 46} y={250 + (i % 2) * 6} s={0.46} who={i % 3 === 0 ? "vy" : i % 3 === 1 ? "man" : "woman"} op={i < n ? 1 : 0} />
      ))}
      <g opacity={robot} transform="translate(560 248)">
        <rect x={-22} y={-24} width={44} height={40} fill="#fff" stroke={INK} strokeWidth={3} />
        <circle cx={-8} cy={-4} r={4} fill={INK} />
        <circle cx={8} cy={-4} r={4} fill={INK} />
        <path d="M0 -24 V-36" stroke={INK} strokeWidth={3} />
        <circle cx={0} cy={-38} r={5} fill={NEARG} stroke={INK} strokeWidth={2} />
        <T x={0} y={44} a="middle" s={26} w={800}>AI</T>
      </g>
      <T x={240} y={110} s={26} w={700} fill={SOFT}>{L(lang, "9/2025: dưới 1 tỷ USD", "Sep 2025: under $1B")}</T>
      <T x={240} y={152} s={30} w={800} serif op={seg(p, 0.6, 0.8)}>{L(lang, "9/2026: hơn 32 tỷ USD", "Sep 2026: over $32B")}</T>
      <path d="M220 330 H590" stroke={INK} strokeWidth={3} />
      <Stamp x={400} y={385} text={L(lang, "QUỸ ETF Ở MỸ · 29/9/2026", "US ETF · 29 SEP 2026")} color={GREEN} k={seg(p, 0.82, 0.97)} rot={-3} s={24} />
    </g>
  );
}

/* ---------------- chapter 3 ---------------- */

function ClockScene({ p, lang }: P) {
  const sec = 1.2 * smooth(seg(p, 0.15, 0.75));
  const sent = seg(p, 0.08, 0.18);
  const got = seg(p, 0.72, 0.82);
  const fly = smooth(seg(p, 0.15, 0.75));
  return (
    <g>
      <Phone x={10} y={30} w={180} h={240}>
        <T x={82} y={44} a="middle" s={26} w={800}>vy.near</T>
        <rect x={14} y={120} width={136} height={50} fill={sent > 0.5 ? GREEN : INK} />
        <T x={82} y={154} a="middle" s={26} w={800} fill="#fff">{sent > 0.5 ? L(lang, "Đã gửi", "Sent") : L(lang, "Gửi", "Send")}</T>
      </Phone>
      <Phone x={410} y={30} w={180} h={240}>
        <T x={82} y={44} a="middle" s={26} w={800}>phong.near</T>
        <g opacity={got}>
          <T x={82} y={116} a="middle" s={34} w={800} fill={GREEN} serif>+5</T>
          <T x={82} y={150} a="middle" s={26} w={700} fill={GREEN}>NEAR</T>
          <Check x={82} y={182} r={18} />
        </g>
      </Phone>
      <g transform={`translate(${lerp(196, 344, fly)} ${130 - Math.sin(fly * Math.PI) * 50})`} opacity={fly > 0.02 && fly < 0.98 ? 1 : 0}>
        <Env x={0} y={0} w={60} sw={2} />
      </g>
      {/* stopwatch */}
      <circle cx={300} cy={300} r={54} fill="#fff" stroke={INK} strokeWidth={4} />
      <rect x={290} y={234} width={20} height={12} fill={INK} />
      <path d={`M300 300 L${300 + 40 * Math.sin((sec / 1.2) * Math.PI * 2)} ${300 - 40 * Math.cos((sec / 1.2) * Math.PI * 2)}`} stroke={GREEN} strokeWidth={5} strokeLinecap="round" />
      <T x={300} y={400} a="middle" s={30} w={800} serif>{L(lang, `${sec.toFixed(1).replace(".", ",")} giây`, `${sec.toFixed(1)} s`)}</T>
    </g>
  );
}

/* ---------------- chapter 4 ---------------- */

function StorageScene({ p, lang }: P) {
  const tap = seg(p, 0.35, 0.45);
  const warn = seg(p, 0.5, 0.65);
  const hi = seg(p, 0.7, 0.85);
  return (
    <g>
      <Phone x={30} y={20} w={250} h={380}>
        <T x={117} y={44} a="middle" s={26} w={800}>vy.near</T>
        <T x={117} y={104} a="middle" s={44} w={800} serif>10 NEAR</T>
        <rect x={16} y={128} width={202} height={50} fill={tap > 0.5 ? RED : INK} />
        <T x={117} y={162} a="middle" s={26} w={800} fill="#fff">{L(lang, "Gửi hết 10", "Send all 10")}</T>
        <g opacity={warn}>
          <rect x={10} y={196} width={214} height={110} fill={RED_S} stroke={RED} strokeWidth={3} />
          <T x={117} y={238} a="middle" s={26} w={800} fill={RED}>{L(lang, "Không gửi được", "Can't send")}</T>
          <T x={117} y={278} a="middle" s={26} w={600} fill={RED}>{L(lang, "phải chừa lại", "must keep some")}</T>
        </g>
      </Phone>
      {/* the wallet with a small pocket kept back */}
      <g>
        <rect x={320} y={130} width={250} height={170} rx={14} fill={KRAFT} stroke={INK} strokeWidth={3} />
        <path d="M320 170 H570" stroke={INK} strokeWidth={2} />
        <Coin x={385} y={240} r={34} />
        <Coin x={455} y={240} r={34} op={0.9} />
        <rect x={500} y={196} width={62} height={90} fill={hi > 0.5 ? AMBER_S : "#fff"} stroke={hi > 0.5 ? AMBER : INK} strokeWidth={hi > 0.5 ? 4 : 2.5} />
        <circle cx={531} cy={232} r={16} fill="#fff" stroke={INK} strokeWidth={2.5} />
        <rect x={523} y={248} width={16} height={14} fill={INK} />
        <T x={445} y={120} a="middle" s={26} w={700}>{L(lang, "Ví của Vy", "Vy's wallet")}</T>
        <T x={531} y={336} a="middle" s={26} w={800} fill={AMBER} op={hi}>{L(lang, "chừa lại", "kept back")}</T>
      </g>
    </g>
  );
}

/* ---------------- chapter 7 ---------------- */

function KeepersScene({ p, lang }: P) {
  const give = smooth(seg(p, 0.1, 0.45));
  const back = smooth(seg(p, 0.5, 0.8));
  const bar = smooth(seg(p, 0.6, 0.95));
  return (
    <g>
      <Who x={90} y={120} s={0.9} who="vy" label="Vy" />
      {/* the person running a record-keeping computer */}
      <Who x={470} y={110} s={0.8} who="man" />
      <rect x={410} y={190} width={120} height={70} fill="#fff" stroke={INK} strokeWidth={3} />
      <T x={470} y={235} a="middle" s={26} w={800} fill={GREEN}>{L(lang, "giữ sổ", "record")}</T>
      <path d="M440 260 h60 v12 h-60z" fill={INK} />
      <g transform={`translate(${lerp(170, 380, give)} ${130 - Math.sin(give * Math.PI) * 40})`} opacity={give > 0.02 ? 1 - seg(give, 0.9, 1) : 0}>
        <Coin x={0} y={0} r={24} />
      </g>
      <Arrow x1={180} y1={90} x2={370} y2={90} sw={4} k={give} />
      <T x={275} y={70} a="middle" s={26} w={700} op={give}>{L(lang, "gửi NEAR vào", "put NEAR in")}</T>
      <Arrow x1={370} y1={196} x2={180} y2={196} sw={4} c={GREEN} k={back} />
      <T x={275} y={240} a="middle" s={26} w={700} fill={GREEN} op={back}>{L(lang, "nhận thưởng", "get a reward")}</T>
      {/* share of all NEAR put in */}
      <rect x={30} y={318} width={540} height={44} fill={PAPER} stroke={INK} strokeWidth={2.5} />
      <rect x={30} y={318} width={540 * 0.44 * bar} height={44} fill={NEARG} />
      <T x={42} y={350} s={26} w={800}>{L(lang, `${Math.round(44 * bar)}% số NEAR đang được gửi`, `${Math.round(44 * bar)}% of all NEAR is put in`)}</T>
      <T x={30} y={404} s={26} w={600} fill={SOFT}>{L(lang, "khoảng 400 máy như vậy", "about 400 computers like this")}</T>
    </g>
  );
}

function VoteScene({ p, lang }: P) {
  const fill = smooth(seg(p, 0.1, 0.5));
  const stamp = seg(p, 0.62, 0.82);
  const top = 90;
  const bottom = 340;
  const lvl = (v: number) => bottom - (bottom - top) * v;
  return (
    <g>
      {/* a see-through ballot box */}
      <rect x={60} y={top} width={220} height={bottom - top} fill="#fff" stroke={INK} strokeWidth={4} />
      <rect x={130} y={top - 14} width={80} height={14} fill={INK} />
      <rect x={64} y={lvl(0.45 * fill)} width={212} height={(bottom - top) * 0.45 * fill} fill={RED_S} />
      {Array.from({ length: Math.floor(10 * fill) }, (_, i) => (
        <rect key={i} x={80 + (i % 4) * 46} y={bottom - 22 - Math.floor(i / 4) * 34} width={36} height={22} fill="#fff" stroke={RED} strokeWidth={2} transform={`rotate(${(i % 3) * 6 - 6} ${98 + (i % 4) * 46} ${bottom - 11 - Math.floor(i / 4) * 34})`} />
      ))}
      <path d={`M40 ${lvl(2 / 3)} H300`} stroke={INK} strokeWidth={4} strokeDasharray="10 7" />
      <T x={310} y={lvl(2 / 3) + 9} s={26} w={800}>{L(lang, "cần 2/3", "needs 2/3")}</T>
      <T x={310} y={lvl(0.45 * fill) + 9} s={26} w={800} fill={RED} op={fill}>{L(lang, `được ${Math.round(45 * fill)}%`, `got ${Math.round(45 * fill)}%`)}</T>
      <T x={60} y={392} s={26} w={700}>{L(lang, "Phiếu đồng ý (6–8/2025)", "Yes votes (Jun–Aug 2025)")}</T>
      <Stamp x={440} y={300} text={L(lang, "VẪN ÁP DỤNG", "APPLIED ANYWAY")} color={RED} k={stamp} rot={-8} s={28} />
      <T x={460} y={48} a="middle" s={30} w={800} serif>{L(lang, "5% → 2,5%", "5% → 2.5%")}</T>
      <T x={460} y={84} a="middle" s={26} w={600} fill={SOFT}>{L(lang, "in thêm mỗi năm", "printed per year")}</T>
    </g>
  );
}

function HouseScene({ p, lang }: P) {
  const up = (i: number) => smooth(seg(p, 0.05 + i * 0.07, 0.25 + i * 0.07));
  return (
    <g>
      {Array.from({ length: 6 }, (_, i) => {
        const x = 60 + i * 96;
        const k = up(i);
        return (
          <g key={i}>
            <path d={`M${x + 22} 250 L${x + 30} ${250 - 70 * k}`} stroke={INK} strokeWidth={10} strokeLinecap="round" />
            <circle cx={x + 30} cy={250 - 70 * k - 6} r={9} fill={SKIN} stroke={INK} strokeWidth={2.5} />
            <Who x={x} y={250} s={0.62} who={i % 3 === 0 ? "vy" : i % 3 === 1 ? "man" : "woman"} />
          </g>
        );
      })}
      <g opacity={seg(p, 0.5, 0.7)}>
        <rect x={60} y={20} width={480} height={110} fill={MINT} stroke={INK} strokeWidth={3} />
        <T x={300} y={64} a="middle" s={30} w={800} serif>{L(lang, "2,5% → 1,6% mỗi năm", "2.5% → 1.6% a year")}</T>
        <T x={300} y={106} a="middle" s={26} w={700} fill={GREEN}>{L(lang, "99,96% đồng ý · 11/2026", "99.96% yes · Nov 2026")}</T>
      </g>
      <T x={300} y={400} a="middle" s={26} w={600} fill={SOFT}>{L(lang, "người giữ NEAR bỏ phiếu", "NEAR holders vote")}</T>
    </g>
  );
}

/* ---------------- chapter 8 ---------------- */

function HackScene({ p, lang }: P) {
  const run = smooth(seg(p, 0.05, 0.35));
  const down = smooth(seg(p, 0.3, 0.5));
  const up = smooth(seg(p, 0.7, 0.9));
  const shutter = down * (1 - up);
  return (
    <g>
      <rect x={30} y={70} width={250} height={270} fill={MINT} stroke={INK} strokeWidth={3} />
      <path d="M24 70 L286 70 L276 30 L34 30 Z" fill={NEARG} stroke={INK} strokeWidth={3} />
      <T x={155} y={60} a="middle" s={26} w={800}>NEAR Intents</T>
      <rect x={30} y={70} width={250} height={270 * shutter} fill="#d9d4c7" stroke={INK} strokeWidth={3} />
      {Array.from({ length: Math.floor((270 * shutter) / 24) }, (_, i) => (
        <path key={i} d={`M30 ${70 + (i + 1) * 24} H280`} stroke={INK} strokeWidth={1.5} opacity={0.5} />
      ))}
      <g opacity={shutter}>
        <rect x={60} y={170} width={190} height={60} fill="#fff" stroke={RED} strokeWidth={4} />
        <T x={155} y={210} a="middle" s={26} w={800} fill={RED}>{L(lang, "ĐÓNG ĐỂ SỬA", "CLOSED TO FIX")}</T>
      </g>
      <g opacity={up}>
        <Tag x={155} y={300} text={L(lang, "MỞ LẠI", "OPEN AGAIN")} bg={GREEN} s={26} />
      </g>
      {/* the thief runs off with a bag */}
      <g transform={`translate(${lerp(300, 470, run)} 0)`} opacity={1 - seg(p, 0.6, 0.75)}>
        <circle cx={40} cy={180} r={20} fill={INK} />
        <rect x={26} y={174} width={28} height={8} fill={SKIN} />
        <path d="M20 214 C20 200 60 200 60 214 L58 270 L22 270 Z" fill={INK} />
        <path d="M30 270 L18 320 M50 270 L68 316" stroke={INK} strokeWidth={8} strokeLinecap="round" />
        <path d="M60 220 L90 240" stroke={INK} strokeWidth={7} strokeLinecap="round" />
        <circle cx={100} cy={262} r={28} fill={KRAFT} stroke={INK} strokeWidth={3} />
        <T x={100} y={272} a="middle" s={26} w={800}>$</T>
      </g>
      <T x={30} y={392} s={26} w={700} fill={RED}>{L(lang, "1/10/2026 · khoảng 3,8 triệu USD", "1 Oct 2026 · about $3.8M")}</T>
    </g>
  );
}

function DropScene({ p, lang }: P) {
  const k = smooth(seg(p, 0.2, 0.7));
  const sc = lerp(1, 0.36, k);
  const bill = (x: number, y: number, s: number, label: string, fill: string, op = 1) => (
    <g opacity={op} transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-120} y={-60} width={240} height={120} fill={fill} stroke={INK} strokeWidth={3 / s} />
      <rect x={-104} y={-44} width={208} height={88} fill="none" stroke={INK} strokeWidth={1.5 / s} />
      <T x={0} y={14} a="middle" s={40} w={800} serif>{label}</T>
    </g>
  );
  return (
    <g>
      {bill(150, 170, 1, L(lang, "100 USD", "$100"), MINT)}
      <T x={150} y={276} a="middle" s={26} w={700}>{L(lang, "mua lúc 1/2022", "bought Jan 2022")}</T>
      <Arrow x1={290} y1={170} x2={370} y2={170} sw={5} c={RED} k={k} />
      {bill(470, 170, sc + 0.0001, L(lang, "100 USD", "$100"), RED_S, 1 - k)}
      {bill(470, 170, 0.62, L(lang, "12,5 USD", "$12.50"), RED_S, k)}
      <T x={470} y={276} a="middle" s={26} w={700} op={k}>{L(lang, "còn lại 12/2026", "left in Dec 2026")}</T>
      <T x={300} y={370} a="middle" s={30} w={800} serif fill={RED} op={seg(p, 0.6, 0.85)}>{L(lang, "20,44 → 2,56 USD một đồng", "$20.44 → $2.56 per coin")}</T>
    </g>
  );
}

function LeanScene({ p, lang }: P) {
  const k = smooth(seg(p, 0.1, 0.8));
  return (
    <g>
      {/* two taps fill one bucket */}
      <rect x={40} y={40} width={200} height={34} fill={NEARG} stroke={INK} strokeWidth={3} />
      <rect x={210} y={74} width={30} height={40} fill={NEARG} stroke={INK} strokeWidth={3} />
      <T x={140} y={30} a="middle" s={26} w={800}>NEAR Intents</T>
      <rect x={380} y={40} width={150} height={26} fill={KRAFT} stroke={INK} strokeWidth={3} />
      <rect x={380} y={66} width={20} height={36} fill={KRAFT} stroke={INK} strokeWidth={3} />
      <T x={455} y={30} a="middle" s={26} w={700}>{L(lang, "nguồn khác", "other")}</T>
      <rect x={213} y={114} width={24} height={130} fill={NEARG} opacity={k > 0.02 ? 0.9 : 0} />
      <rect x={385} y={102} width={10} height={142} fill={KRAFT_D} opacity={k > 0.02 ? 0.9 : 0} />
      {/* the bucket */}
      <path d="M170 210 L190 370 L420 370 L440 210 Z" fill="#fff" stroke={INK} strokeWidth={4} />
      <path d={`M${190 - 20 * (k * 0.85)} ${370 - 160 * k * 0.85} L190 370 L420 370 L${420 + 20 * k * 0.85} ${370 - 160 * k * 0.85} Z`} fill={NEARG} opacity={0.8} />
      <path d={`M${190 - 20 * k} ${370 - 160 * k} L${190 - 20 * k * 0.85} ${370 - 160 * k * 0.85} L${420 + 20 * k * 0.85} ${370 - 160 * k * 0.85} L${420 + 20 * k} ${370 - 160 * k} Z`} fill={KRAFT_D} opacity={0.9} />
      <T x={305} y={325} a="middle" s={44} w={800} serif op={seg(p, 0.6, 0.85)}>85%</T>
      <T x={305} y={410} a="middle" s={26} w={700}>{L(lang, "thu nhập của NEAR", "NEAR's income")}</T>
    </g>
  );
}

/* ---------------- remaining scenes ---------------- */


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
            <Who x={410} y={y - 6} s={0.4} who={i % 2 ? "man" : "woman"} />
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
      <Who x={500} y={200} s={0.95} who="phong" />
      <T x={500} y={318} a="middle" s={26} w={700}>Phong</T>
      <Check x={540} y={170} r={22} op={seg(p, 0.88, 0.95)} />
      <g opacity={seg(e, 0.3, 0.6)}>
        <T x={500} y={360} a="middle" s={26} w={600} fill={SOFT}>phong.near</T>
      </g>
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
            {r.b && <T x={250} y={y + 50} s={32} w={800} fill={RED}>≠ {r.b}</T>}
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
        { big: L(lang, "~1 giây", "~1 s"), t: L(lang, "là xong", "and it's done") },
        { big: L(lang, "40 tỷ", "$40B"), t: L(lang, "đổi qua Intents", "via Intents") },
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
        { big: "85%", t: L(lang, "từ một dịch vụ", "from one service") },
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
