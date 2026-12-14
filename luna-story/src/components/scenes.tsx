"use client";
/**
 * Drawings for every screen. One 600×420 picture per screen, all built around a playground seesaw.
 * q = 0 → 1 progress of the screen (entry + scroll). t = seconds, for gentle looping motion.
 * Text inside drawings is ≥ 24 units so it stays readable when the picture is scaled down on a phone.
 */
import { memo } from "react";
import type { SceneKey, Tone } from "@/data/story";
import type { Lang } from "@/lib/i18n";
import { asset } from "@/lib/asset";
import { useClock, seg, smooth, lerp, clamp } from "@/hooks/useTime";

export const NAVY = "#172852";
export const BLUE = "#5493F7";
export const DBLUE = "#2845ae";
export const YEL = "#FFD83D";
export const ORG = "#FF7A00";
export const RED = "#c8321f";
export const GREEN = "#23874f";
const PAPER = "#fffdf6";
const BILL = "#7cc49a";
const BTC = "#f7931a";

type P = { q: number; t: number; lang: Lang };
const L = (lang: Lang, vi: string, en: string) => (lang === "vi" ? vi : en);
const fmt = (n: number, lang: Lang, dec = 0) => n.toLocaleString(lang === "vi" ? "vi-VN" : "en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });

/* ───────────── building blocks ───────────── */

export function Coin({ x, y, r, kind, o = 1 }: { x: number; y: number; r: number; kind: "ust" | "luna" | "btc"; o?: number }) {
  if (kind === "btc")
    return (
      <g opacity={o}>
        <circle cx={x} cy={y} r={r} fill={BTC} stroke={NAVY} strokeWidth={Math.max(2, r * 0.08)} />
        <text x={x} y={y + r * 0.36} textAnchor="middle" fontSize={r * 1.05} fontWeight={800} fill="#fff">
          ₿
        </text>
      </g>
    );
  return (
    <g opacity={o}>
      <circle cx={x} cy={y} r={r + Math.max(1.5, r * 0.06)} fill={NAVY} />
      <image href={asset(kind === "ust" ? "/ust.png" : "/luna.png")} x={x - r} y={y - r} width={r * 2} height={r * 2} />
    </g>
  );
}

function Ground({ y = 372 }: { y?: number }) {
  return (
    <g>
      <rect x={0} y={y} width={600} height={420 - y} fill={NAVY} opacity={0.07} />
      <line x1={0} x2={600} y1={y} y2={y} stroke={NAVY} strokeWidth={3} opacity={0.35} />
    </g>
  );
}

function Fulcrum({ x, y, h = 70, w = 76 }: { x: number; y: number; h?: number; w?: number }) {
  return (
    <g>
      <path d={`M${x} ${y} L${x + w / 2} ${y + h} L${x - w / 2} ${y + h} Z`} fill={ORG} stroke={NAVY} strokeWidth={4} strokeLinejoin="round" />
      <circle cx={x} cy={y + 6} r={7} fill={NAVY} />
    </g>
  );
}

/** a plank pivoting at (x,y). deg > 0 = right end down. */
function Plank({ x, y, len, deg, children }: { x: number; y: number; len: number; deg: number; children?: React.ReactNode }) {
  return (
    <g transform={`rotate(${deg} ${x} ${y})`}>
      <rect x={x - len / 2} y={y - 9} width={len} height={18} rx={9} fill={BLUE} stroke={NAVY} strokeWidth={4} />
      <rect x={x - len / 2 + 14} y={y - 4} width={len - 28} height={4} rx={2} fill="#fff" opacity={0.45} />
      {children}
    </g>
  );
}

/** the full seesaw: fulcrum + plank + whatever sits on each end (drawn in plank space) */
function Seesaw({ x = 300, y = 290, len = 440, deg, left, right, base = true }: { x?: number; y?: number; len?: number; deg: number; left?: React.ReactNode; right?: React.ReactNode; base?: boolean }) {
  return (
    <g>
      {base && <Fulcrum x={x} y={y} h={372 - y} w={(372 - y) * 1.1} />}
      <Plank x={x} y={y} len={len} deg={deg}>
        <g transform={`translate(${x - len / 2 + 46} ${y - 9})`}>{left}</g>
        <g transform={`translate(${x + len / 2 - 46} ${y - 9})`}>{right}</g>
      </Plank>
    </g>
  );
}

function Tag({ x, y, text, fill = PAPER, color = NAVY, size = 26, anchor = "middle", stroke = NAVY, w }: { x: number; y: number; text: string; fill?: string; color?: string; size?: number; anchor?: "middle" | "start" | "end"; stroke?: string; w?: number }) {
  const width = w ?? text.length * size * 0.6 + size * 0.9;
  const x0 = anchor === "middle" ? x - width / 2 : anchor === "start" ? x : x - width;
  return (
    <g>
      <rect x={x0} y={y - size * 0.95} width={width} height={size * 1.4} rx={size * 0.42} fill={fill} stroke={stroke} strokeWidth={3} />
      <text x={x0 + width / 2} y={y + size * 0.05} textAnchor="middle" fontSize={size} fontWeight={800} fill={color}>
        {text}
      </text>
    </g>
  );
}

function Label({ x, y, text, size = 26, color = NAVY, anchor = "middle", weight = 800, o = 1 }: { x: number; y: number; text: string; size?: number; color?: string; anchor?: "middle" | "start" | "end"; weight?: number; o?: number }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={color} opacity={o}>
      {text}
    </text>
  );
}

function Arrow({ x1, y1, x2, y2, color = NAVY, w = 5, o = 1 }: { x1: number; y1: number; x2: number; y2: number; color?: string; w?: number; o?: number }) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = 16;
  return (
    <g opacity={o} stroke={color} strokeWidth={w} strokeLinecap="round" fill="none">
      <line x1={x1} y1={y1} x2={x2 - Math.cos(a) * 4} y2={y2 - Math.sin(a) * 4} />
      <path d={`M${x2 - Math.cos(a - 0.5) * h} ${y2 - Math.sin(a - 0.5) * h} L${x2} ${y2} L${x2 - Math.cos(a + 0.5) * h} ${y2 - Math.sin(a + 0.5) * h}`} strokeLinejoin="round" />
    </g>
  );
}

function Bills({ x, y, n, w = 64 }: { x: number; y: number; n: number; w?: number }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => (
        <g key={i} transform={`translate(${x} ${y - i * 9})`}>
          <rect x={0} y={0} width={w} height={22} rx={3} fill={BILL} stroke={GREEN} strokeWidth={2.5} />
          <circle cx={w / 2} cy={11} r={6} fill="none" stroke={GREEN} strokeWidth={2} />
        </g>
      ))}
    </g>
  );
}

function Jar({ x, y, w, h, level, label, color = YEL }: { x: number; y: number; w: number; h: number; level: number; label?: string; color?: string }) {
  const lh = (h - 26) * clamp(level);
  return (
    <g>
      <rect x={x + 10} y={y - 4} width={w - 20} height={22} rx={6} fill={ORG} stroke={NAVY} strokeWidth={4} />
      <rect x={x} y={y + 18} width={w} height={h - 18} rx={26} fill="#ffffff" opacity={0.85} stroke={NAVY} strokeWidth={4} />
      <clipPath id={`jar-${x}-${y}`}>
        <rect x={x + 4} y={y + 22} width={w - 8} height={h - 26} rx={22} />
      </clipPath>
      <rect x={x} y={y + h - lh - 4} width={w} height={lh + 4} fill={color} clipPath={`url(#jar-${x}-${y})`} />
      <rect x={x + 14} y={y + 34} width={10} height={h - 80} rx={5} fill="#fff" opacity={0.7} />
      {label && (
        <text x={x + w / 2} y={y + h * 0.58} textAnchor="middle" fontSize={30} fontWeight={900} fill={NAVY}>
          {label}
        </text>
      )}
    </g>
  );
}

/** a simple flat figure for chị Thảo */
function Thao({ x, y, s = 1, sad = 0, phone = true }: { x: number; y: number; s?: number; sad?: number; phone?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-46 150 Q-44 70 0 64 Q44 70 46 150 Z" fill="#e8736b" stroke={NAVY} strokeWidth={4} />
      <rect x={-12} y={46} width={24} height={22} fill="#f2c7a5" />
      <circle cx={0} cy={22} r={34} fill="#f2c7a5" stroke={NAVY} strokeWidth={4} />
      <path d="M-36 22 Q-38 -16 0 -14 Q38 -16 36 22 Q30 2 0 0 Q-24 2 -36 22 Z" fill={NAVY} />
      <path d="M-36 20 Q-44 62 -26 74 L-22 30 Z" fill={NAVY} />
      <path d="M36 20 Q44 62 26 74 L22 30 Z" fill={NAVY} />
      <circle cx={-12} cy={24} r={3.6} fill={NAVY} />
      <circle cx={12} cy={24} r={3.6} fill={NAVY} />
      <path d={sad > 0.5 ? "M-10 42 Q0 34 10 42" : "M-10 38 Q0 46 10 38"} fill="none" stroke={NAVY} strokeWidth={3.4} strokeLinecap="round" />
      {phone && (
        <g>
          <path d="M30 100 Q52 92 58 70" fill="none" stroke="#f2c7a5" strokeWidth={14} strokeLinecap="round" />
          <rect x={48} y={38} width={30} height={50} rx={6} fill={NAVY} />
          <rect x={52} y={44} width={22} height={36} rx={3} fill={BLUE} />
        </g>
      )}
    </g>
  );
}

function Portrait({ x, y, size, ring = PAPER }: { x: number; y: number; size: number; ring?: string }) {
  const id = `pc-${Math.round(x)}-${Math.round(y)}-${Math.round(size)}`;
  return (
    <g>
      <circle cx={x} cy={y} r={size / 2 + 5} fill={ring} stroke={NAVY} strokeWidth={4} />
      <clipPath id={id}>
        <circle cx={x} cy={y} r={size / 2} />
      </clipPath>
      <image href={asset("/dokwon.webp")} x={x - size * 0.62} y={y - size * 0.5} width={size * 1.24} height={size * 1.48} clipPath={`url(#${id})`} preserveAspectRatio="xMidYMin slice" />
    </g>
  );
}

/* ───────────── chapter 1 ───────────── */

function Promise_({ q, t, lang }: P) {
  const bills = Math.round(lerp(1, 9, smooth(seg(q, 0, 0.6))));
  const rock = Math.sin(t * 1.4) * 4;
  return (
    <g>
      <Ground />
      {/* real-dollar vault */}
      <g>
        <rect x={40} y={128} width={220} height={244} rx={18} fill="#d9dee8" stroke={NAVY} strokeWidth={4} />
        <rect x={58} y={146} width={184} height={208} rx={10} fill="#f4f6fa" stroke={NAVY} strokeWidth={3} />
        <Bills x={86} y={318} n={bills} w={58} />
        <Bills x={156} y={318} n={Math.max(1, bills - 1)} w={58} />
        <circle cx={226} cy={250} r={9} fill={NAVY} />
        <Label x={150} y={110} text="USDT · USDC" size={28} />
        <Label x={150} y={408} text={L(lang, "Két có đô thật", "A vault of real $")} size={24} color={GREEN} />
      </g>
      {/* UST on a seesaw, no vault */}
      <Seesaw x={440} y={300} len={250} deg={rock} left={<Coin x={0} y={-36} r={34} kind="ust" />} right={<Coin x={0} y={-36} r={34} kind="luna" />} />
      <Label x={440} y={110} text="UST" size={30} />
      <Tag x={440} y={170} text={L(lang, "không có két", "no vault")} fill="#ffe3dc" color={RED} stroke={RED} size={24} />
      <Label x={440} y={408} text={L(lang, "Chỉ có bập bênh", "Only a seesaw")} size={24} color={DBLUE} />
    </g>
  );
}

function Twins({ q, t, lang }: P) {
  const prices = [42, 67, 88, 119, 91, 73];
  const p = prices[Math.floor(t / 1.4) % prices.length];
  const deg = Math.sin(t * 1.1) * 2.5;
  const k = smooth(seg(q, 0, 0.5));
  return (
    <g>
      <Ground />
      <g opacity={k}>
        <Seesaw deg={deg} left={<Coin x={0} y={-50} r={48} kind="ust" />} right={<Coin x={0} y={-50} r={48} kind="luna" />} />
      </g>
      <Tag x={126} y={130} text="1,00 $" fill="#dfe9ff" color={DBLUE} stroke={DBLUE} size={30} />
      <Label x={126} y={84} text={L(lang, "đứng yên", "stays put")} size={24} color={DBLUE} />
      <Tag x={474} y={130} text={lang === "vi" ? `${p} $` : `$${p}`} fill="#fff3c0" color="#7a5600" stroke="#b58a00" size={30} />
      <Label x={474} y={84} text={L(lang, "lên xuống", "moves freely")} size={24} color="#7a5600" />
      <Arrow x1={474} y1={46} x2={474} y2={20} color="#b58a00" w={4} o={0.6 + Math.sin(t * 3) * 0.4} />
    </g>
  );
}

function Founders({ q, lang }: P) {
  const k = smooth(seg(q, 0, 0.6));
  return (
    <g>
      <Ground />
      <g opacity={k} transform={`translate(0 ${(1 - k) * 20})`}>
        <Portrait x={160} y={210} size={250} />
        <Tag x={160} y={384} text="Do Kwon" size={28} />
      </g>
      <g opacity={smooth(seg(q, 0.2, 0.8))}>
        <rect x={350} y={170} width={200} height={202} rx={8} fill="#ffffff" stroke={NAVY} strokeWidth={4} />
        {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={370 + c * 60} y={190 + r * 46} width={40} height={30} rx={4} fill="#dfe9ff" stroke={NAVY} strokeWidth={2.5} />))}
        <rect x={430} y={330} width={40} height={42} fill={NAVY} />
        <rect x={340} y={120} width={220} height={46} rx={8} fill={NAVY} />
        <Label x={450} y={152} text="Terraform Labs" size={26} color="#fff" />
        <Tag x={450} y={84} text="2018" fill={YEL} size={34} />
      </g>
    </g>
  );
}

/* ───────────── chapter 2 ───────────── */

function Swap({ t, lang }: P) {
  const a = (t * 0.45) % 1;
  const b = (t * 0.45 + 0.5) % 1;
  const lane = (k: number, from: number, to: number) => lerp(from, to, k);
  return (
    <g>
      <Ground />
      <rect x={210} y={110} width={180} height={230} rx={22} fill={NAVY} />
      <rect x={228} y={128} width={144} height={60} rx={10} fill="#22396f" />
      <Label x={300} y={168} text={L(lang, "Quầy đổi", "Swap")} size={28} color={YEL} />
      <circle cx={262} cy={230} r={16} fill={ORG} />
      <circle cx={338} cy={230} r={16} fill={BLUE} />
      <rect x={240} y={276} width={120} height={36} rx={8} fill="#22396f" />
      <Label x={300} y={302} text="1 : 1 $" size={24} color="#fff" />
      {/* lane 1: UST in from the left (destroyed), LUNA out on the right */}
      {a < 0.45 ? <Coin x={lane(a / 0.45, 50, 214)} y={150} r={30} kind="ust" /> : <Coin x={lane((a - 0.45) / 0.55, 386, 550)} y={150} r={30} kind="luna" />}
      {a > 0.4 && a < 0.55 && <path d="M200 150 q 8 -26 14 -8 q 6 -22 12 0" fill={ORG} stroke={RED} strokeWidth={3} />}
      {/* lane 2: LUNA in from the right, UST out on the left */}
      {b < 0.45 ? <Coin x={lane(b / 0.45, 550, 386)} y={290} r={30} kind="luna" /> : <Coin x={lane((b - 0.45) / 0.55, 214, 50)} y={290} r={30} kind="ust" />}
      <Label x={110} y={92} text={L(lang, "UST bị xoá →", "UST wiped out →")} size={24} color={RED} />
      <Label x={490} y={92} text={L(lang, "→ LUNA mới tạo", "→ new LUNA")} size={24} color="#7a5600" />
      <Label x={110} y={400} text={L(lang, "← UST mới", "← new UST")} size={24} color={DBLUE} />
      <Label x={490} y={400} text={L(lang, "← LUNA bị xoá", "← LUNA wiped out")} size={24} color={RED} />
    </g>
  );
}

function Cheap({ q, lang }: P) {
  const k = smooth(seg(q, 0.35, 0.95));
  const deg = lerp(-10, 0, k);
  return (
    <g>
      <g opacity={smooth(seg(q, 0, 0.25))}>
        <Coin x={80} y={90} r={36} kind="ust" />
        <Tag x={80} y={170} text={lang === "vi" ? "0,98 $" : "$0.98"} fill="#ffe3dc" color={RED} stroke={RED} size={26} />
      </g>
      <Arrow x1={130} y1={90} x2={220} y2={90} o={smooth(seg(q, 0.1, 0.35))} />
      <g opacity={smooth(seg(q, 0.15, 0.4))}>
        <rect x={232} y={50} width={136} height={80} rx={16} fill={NAVY} />
        <Label x={300} y={100} text={L(lang, "Quầy đổi", "Swap")} size={26} color={YEL} />
      </g>
      <Arrow x1={380} y1={90} x2={470} y2={90} o={smooth(seg(q, 0.25, 0.5))} />
      <g opacity={smooth(seg(q, 0.3, 0.55))}>
        <Coin x={520} y={90} r={36} kind="luna" />
        <Tag x={520} y={170} text={lang === "vi" ? "1,00 $" : "$1.00"} fill="#fff3c0" color="#7a5600" stroke="#b58a00" size={26} />
      </g>
      <Tag x={300} y={194} text={lang === "vi" ? "+0,02 $ lời" : "+$0.02 profit"} fill="#d9f2e3" color={GREEN} stroke={GREEN} size={26} />
      <Ground />
      <Seesaw y={318} len={360} deg={deg} left={<Coin x={0} y={-34} r={30} kind="ust" />} right={<Coin x={0} y={-34} r={30} kind="luna" />} />
      <Label x={300} y={410} text={k > 0.9 ? L(lang, "UST về lại 1 đô", "UST back at $1") : L(lang, "UST bị xoá bớt…", "UST being wiped out…")} size={24} color={k > 0.9 ? GREEN : NAVY} />
    </g>
  );
}

function Weak({ q, t, lang }: P) {
  const n = Math.round(lerp(1, 14, smooth(seg(q, 0, 0.8))));
  const deg = lerp(0, 11, smooth(seg(q, 0, 0.8))) + Math.sin(t * 2) * 0.6;
  const price = Math.round(lerp(80, 3, smooth(seg(q, 0, 0.85))));
  const pile = (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const row = Math.floor(i / 4);
        const col = i % 4;
        return <Coin key={i} x={(col - 1.5) * 26 + (row % 2) * 10} y={-24 - row * 30} r={20} kind="luna" />;
      })}
    </g>
  );
  return (
    <g>
      <Ground />
      <Seesaw y={272} len={430} deg={deg} left={<Coin x={0} y={-36} r={32} kind="ust" />} right={pile} />
      <Tag x={470} y={64} text={lang === "vi" ? `1 LUNA = ${price} $` : `1 LUNA = $${price}`} fill="#ffe3dc" color={RED} stroke={RED} size={28} />
      <Label x={150} y={66} text={L(lang, "càng in nhiều", "the more printed")} size={26} />
      <Label x={150} y={102} text={L(lang, "càng rẻ", "the cheaper")} size={26} color={RED} />
    </g>
  );
}

/* ───────────── chapter 3 ───────────── */

function Honey({ q, t, lang }: P) {
  const drop = (t * 0.8) % 1;
  return (
    <g>
      <Ground />
      <Jar x={170} y={70} w={260} h={300} level={lerp(0.25, 0.8, smooth(seg(q, 0, 0.7)))} label="Anchor" />
      <Tag x={300} y={330} text={lang === "vi" ? "19,5% / năm" : "19.5% / year"} fill={PAPER} size={30} />
      <Coin x={300} y={lerp(-10, 120, drop)} r={24} kind="ust" o={1 - drop * 0.6} />
      <g>
        <rect x={430} y={296} width={58} height={24} rx={6} fill={NAVY} />
        <circle cx={500} cy={lerp(330, 370, (t * 1.2) % 1)} r={9} fill={YEL} stroke={NAVY} strokeWidth={2} />
        <Label x={528} y={290} text={L(lang, "lãi", "interest")} size={24} anchor="start" color="#7a5600" />
      </g>
      <Label x={86} y={204} text={L(lang, "người vay", "borrowers")} size={24} />
      <Label x={86} y={236} text="≈ 10–12%" size={26} color={RED} />
      <Label x={86} y={300} text={L(lang, "quỹ Terra", "Terra fund")} size={24} />
      <Label x={86} y={332} text={L(lang, "bù phần thiếu", "fills the gap")} size={24} color={RED} />
    </g>
  );
}

function ThaoScene({ q, t, lang }: P) {
  const k = smooth(seg(q, 0.1, 0.8));
  return (
    <g>
      <Ground />
      <Thao x={130} y={210} s={1.05} />
      <g transform="translate(40 30)">
        <rect x={0} y={0} width={240} height={86} rx={22} fill={PAPER} stroke={NAVY} strokeWidth={3} />
        <path d="M70 86 L84 112 L100 86" fill={PAPER} stroke={NAVY} strokeWidth={3} strokeLinejoin="round" />
        <rect x={72} y={82} width={26} height={8} fill={PAPER} />
        <Label x={120} y={38} text={L(lang, "Giống gửi tiết kiệm", "Like a savings")} size={24} />
        <Label x={120} y={70} text={L(lang, "đô la nhỉ?", "account, right?")} size={24} color={DBLUE} />
      </g>
      {[0, 1, 2, 3, 4].map((i) => {
        const kk = clamp(k * 1.6 - i * 0.15);
        return <Coin key={i} x={lerp(240, 420, smooth(kk))} y={lerp(250, 200 - i * 6, smooth(kk)) + Math.sin(t * 3 + i) * 2} r={22} kind="ust" o={kk > 0.98 ? 0 : 1} />;
      })}
      <Jar x={390} y={140} w={170} h={230} level={lerp(0.2, 0.65, k)} label="Anchor" />
      <Tag x={300} y={136} text="5.000 UST" fill="#dfe9ff" color={DBLUE} stroke={DBLUE} size={26} />
    </g>
  );
}

function JarScene({ q, lang }: P) {
  const k = smooth(seg(q, 0, 0.7));
  const res = lerp(0.85, 0.12, smooth(seg(q, 0.2, 1)));
  const stacks = 18;
  return (
    <g>
      <Ground />
      <Jar x={40} y={60} w={330} h={310} level={0.02} />
      {Array.from({ length: stacks }, (_, i) => {
        const inside = i < 14;
        const col = inside ? i % 5 : (i - 14) % 2;
        const row = inside ? Math.floor(i / 5) : Math.floor((i - 14) / 2);
        const x = inside ? 82 + col * 54 : 400 + col * 50;
        const y = inside ? 330 - row * 70 : 340 - row * 54;
        const o = inside ? clamp(k * 18 - i) : clamp(k * 18 - 14);
        return (
          <g key={i} opacity={o}>
            {[0, 1, 2].map((j) => (
              <ellipse key={j} cx={x + 18} cy={y - j * 9} rx={20} ry={8} fill={BLUE} stroke={NAVY} strokeWidth={2.5} />
            ))}
          </g>
        );
      })}
      <Tag x={205} y={46} text={lang === "vi" ? "14 tỷ $ trong Anchor" : "$14B inside Anchor"} fill={PAPER} size={24} />
      <Label x={430} y={222} text={lang === "vi" ? "4 tỷ $" : "$4B"} size={26} />
      <Label x={430} y={252} text={L(lang, "bên ngoài", "outside")} size={22} />
      <g>
        <rect x={500} y={60} width={70} height={150} rx={14} fill="#fff" stroke={NAVY} strokeWidth={4} />
        <rect x={506} y={66 + 138 * (1 - res)} width={58} height={138 * res} rx={9} fill={res < 0.3 ? RED : GREEN} />
        <Label x={536} y={44} text={L(lang, "quỹ trả lãi", "interest fund")} size={22} />
      </g>
    </g>
  );
}

/* ───────────── chapter 4 ───────────── */

function Peak({ q, lang }: P) {
  const k = smooth(seg(q, 0, 0.85));
  // a hand-drawn approximation of LUNA's path: Jan 2021 → Apr 2022 (log-ish feel, peak at the end)
  const pts = [
    [60, 340], [110, 334], [150, 318], [190, 300], [230, 290], [270, 250], [300, 236], [330, 196], [360, 150], [390, 116], [420, 160], [450, 130], [480, 104], [510, 78],
  ];
  const n = Math.max(2, Math.round(lerp(2, pts.length, k)));
  const d = pts.slice(0, n).map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1]}`).join(" ");
  const last = pts[n - 1];
  return (
    <g>
      <line x1={50} x2={560} y1={360} y2={360} stroke={NAVY} strokeWidth={3} opacity={0.4} />
      <line x1={50} x2={50} y1={40} y2={360} stroke={NAVY} strokeWidth={3} opacity={0.4} />
      <path d={`${d} L${last[0]} 360 L60 360 Z`} fill={YEL} opacity={0.35} />
      <path d={d} fill="none" stroke={ORG} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
      <Coin x={last[0]} y={last[1]} r={24} kind="luna" />
      <Label x={60} y={398} text={L(lang, "1/2021", "Jan 2021")} size={24} anchor="start" />
      <Label x={560} y={398} text={L(lang, "4/2022", "Apr 2022")} size={24} anchor="end" />
      <Tag x={110} y={300} text={lang === "vi" ? "0,65 $" : "$0.65"} size={24} />
      {k > 0.95 && <Tag x={420} y={56} text={lang === "vi" ? "đỉnh 119 $" : "peak $119"} fill={YEL} size={30} />}
    </g>
  );
}

function BtcScene({ q, lang }: P) {
  const k = smooth(seg(q, 0, 0.7));
  const n = Math.round(lerp(0, 20, k));
  return (
    <g>
      <Ground />
      <rect x={40} y={180} width={230} height={192} rx={18} fill="#d9dee8" stroke={NAVY} strokeWidth={4} />
      <rect x={56} y={196} width={198} height={160} rx={10} fill="#f4f6fa" stroke={NAVY} strokeWidth={3} />
      {Array.from({ length: n }, (_, i) => (
        <Coin key={i} x={82 + (i % 5) * 37} y={334 - Math.floor(i / 5) * 37} r={17} kind="btc" />
      ))}
      <Label x={155} y={160} text={lang === "vi" ? "≈ 3,5 tỷ $" : "≈ $3.5B"} size={30} color="#b35f00" />
      {/* UST to defend, to scale */}
      <rect x={380} y={lerp(372, 72, k)} width={130} height={lerp(0, 300, k)} rx={12} fill={BLUE} stroke={NAVY} strokeWidth={4} />
      <rect x={290} y={372 - 60 * k} width={60} height={60 * k} rx={8} fill={BTC} stroke={NAVY} strokeWidth={4} />
      <Label x={445} y={56} text={lang === "vi" ? "UST ≈ 18 tỷ $" : "UST ≈ $18B"} size={28} color={DBLUE} o={k} />
      <Label x={320} y={404} text={L(lang, "so cùng một thước", "drawn to scale")} size={22} o={k} />
    </g>
  );
}

function Hand({ q, t, lang }: P) {
  const push = smooth(seg(q, 0.25, 0.75));
  const deg = lerp(-12, 0, push) + Math.sin(t * 2) * 0.4;
  const hy = lerp(420, 300, push);
  return (
    <g>
      <Ground />
      <Seesaw x={330} y={260} len={420} deg={deg} left={<Coin x={0} y={-36} r={32} kind="ust" />} right={<Coin x={0} y={-36} r={32} kind="luna" />} />
      {/* the hidden hand */}
      <g transform={`translate(160 ${hy})`}>
        <rect x={-34} y={40} width={68} height={140} fill="#5a6478" stroke={NAVY} strokeWidth={4} />
        <path d="M-40 40 Q-44 -6 -20 -10 L20 -10 Q44 -6 40 40 Z" fill="#f2c7a5" stroke={NAVY} strokeWidth={4} />
        <Tag x={0} y={96} text={lang === "vi" ? "≈ 20 tr $" : "≈ $20M"} fill={YEL} size={22} />
      </g>
      <g opacity={smooth(seg(q, 0, 0.3))}>
        <rect x={344} y={30} width={240} height={82} rx={20} fill={PAPER} stroke={NAVY} strokeWidth={3} />
        <Label x={470} y={68} text={L(lang, "\"UST tự", "\"UST fixed")} size={24} />
        <Label x={470} y={98} text={L(lang, "hồi phục!\"", "itself!\"")} size={24} />
        {q > 0.8 && <line x1={362} y1={48} x2={570} y2={100} stroke={RED} strokeWidth={6} strokeLinecap="round" />}
      </g>
      <Label x={110} y={52} text={L(lang, "5/2021", "May 2021")} size={28} color={RED} />
    </g>
  );
}

/* ───────────── chapter 5 ───────────── */

function May7({ q, t, lang }: P) {
  const k = smooth(seg(q, 0, 0.9));
  const price = lerp(1, 0.985, k);
  return (
    <g>
      <Ground />
      <Jar x={40} y={110} w={200} h={262} level={lerp(0.8, 0.45, k)} label="Anchor" />
      {[0, 1, 2, 3].map((i) => {
        const a = (t * 0.6 + i * 0.25) % 1;
        return <Coin key={i} x={lerp(250, 560, a)} y={250 + Math.sin(a * Math.PI) * -60 + i * 6} r={22} kind="ust" o={k * (1 - a * 0.5)} />;
      })}
      <g>
        <rect x={320} y={40} width={250} height={110} rx={14} fill={NAVY} />
        <Label x={445} y={80} text={lang === "vi" ? "Giá UST" : "UST price"} size={24} color="#c9d6f5" />
        <Label x={445} y={130} text={lang === "vi" ? `${fmt(price, lang, 3)} $` : `$${fmt(price, lang, 3)}`} size={40} color={k > 0.5 && Math.sin(t * 6) > 0 ? ORG : YEL} />
      </g>
      <Label x={140} y={84} text={L(lang, "Thứ Bảy 7/5", "Sat 7 May")} size={28} color={RED} />
      <Label x={445} y={404} text={L(lang, "rút ra và bán", "pulled out and sold")} size={24} />
    </g>
  );
}

function Sold({ q, t, lang }: P) {
  const k = smooth(seg(q, 0, 0.85));
  const btc = Math.round(lerp(80394, 313, k));
  const n = Math.round(lerp(20, 0, k));
  const ust = lerp(1, 0.69, k);
  const ang = lerp(-60, 60, (1 - ust) / 0.5);
  return (
    <g>
      <Ground />
      <rect x={30} y={150} width={240} height={222} rx={18} fill="#d9dee8" stroke={NAVY} strokeWidth={4} />
      <rect x={46} y={166} width={208} height={190} rx={10} fill="#f4f6fa" stroke={NAVY} strokeWidth={3} />
      {Array.from({ length: n }, (_, i) => (
        <Coin key={i} x={76 + (i % 5) * 37} y={334 - Math.floor(i / 5) * 37} r={17} kind="btc" />
      ))}
      {k > 0.02 && k < 0.98 && [0, 1, 2].map((i) => {
        const a = (t * 0.9 + i / 3) % 1;
        return <Coin key={i} x={lerp(250, 400, a)} y={200 - Math.sin(a * Math.PI) * 80} r={16} kind="btc" o={1 - a} />;
      })}
      <Tag x={150} y={120} text={`${fmt(btc, lang)} BTC`} fill={btc < 1000 ? "#ffe3dc" : PAPER} color={btc < 1000 ? RED : NAVY} stroke={btc < 1000 ? RED : NAVY} size={28} />
      {/* UST price dial */}
      <g transform="translate(450 290)">
        <path d="M-110 0 A110 110 0 0 1 110 0" fill="none" stroke="#e7d9bf" strokeWidth={22} />
        <path d="M-110 0 A110 110 0 0 1 0 -110" fill="none" stroke={RED} strokeWidth={22} opacity={0.35} />
        <line x1={0} y1={0} x2={Math.sin((ang * Math.PI) / 180) * 92 * -1} y2={-Math.cos((ang * Math.PI) / 180) * 92} stroke={NAVY} strokeWidth={7} strokeLinecap="round" />
        <circle r={12} fill={NAVY} />
        <Label x={0} y={56} text={lang === "vi" ? `UST ${fmt(ust, lang, 2)} $` : `UST $${fmt(ust, lang, 2)}`} size={30} color={ust < 0.9 ? RED : NAVY} />
        <Label x={118} y={30} text="1 $" size={22} anchor="start" />
      </g>
    </g>
  );
}

function Snap({ q, t, lang }: P) {
  const pour = smooth(seg(q, 0, 0.55));
  const brk = smooth(seg(q, 0.55, 0.85));
  const n = Math.round(lerp(4, 40, pour));
  const supply = Math.pow(10, lerp(Math.log10(343e6), Math.log10(6.5e12), pour));
  const sv = supply >= 1e12 ? (lang === "vi" ? `${fmt(supply / 1e9, lang)} tỷ` : `${fmt(supply / 1e12, lang, 1)} trillion`) : supply >= 1e9 ? (lang === "vi" ? `${fmt(supply / 1e9, lang, 1)} tỷ` : `${fmt(supply / 1e9, lang, 1)} billion`) : lang === "vi" ? `${fmt(supply / 1e6, lang)} triệu` : `${fmt(supply / 1e6, lang)} million`;
  const x = 300;
  const y = 270;
  const tilt = lerp(2, 14, pour);
  const pile = Array.from({ length: n }, (_, i) => {
    const row = Math.floor(i / 6);
    const col = i % 6;
    return { x: 380 + (col - 2.5) * 24 + (row % 2) * 8, y: 250 - row * 22 };
  });
  return (
    <g>
      <Ground />
      <Fulcrum x={x} y={y} h={102} w={112} />
      {/* left half */}
      <g transform={`translate(0 ${brk * 70}) rotate(${-tilt * (1 - brk) - brk * 24} ${x} ${y})`}>
        <rect x={x - 220} y={y - 9} width={214} height={18} rx={9} fill={BLUE} stroke={NAVY} strokeWidth={4} />
        <Coin x={x - 170} y={y - 45} r={32} kind="ust" />
      </g>
      {/* right half, buried under LUNA */}
      <g transform={`translate(0 ${brk * 80}) rotate(${tilt * (1 - brk) + brk * 30} ${x} ${y})`}>
        <rect x={x + 6} y={y - 9} width={214} height={18} rx={9} fill={BLUE} stroke={NAVY} strokeWidth={4} />
      </g>
      <g transform={`translate(0 ${brk * 70})`}>
        {pile.map((p, i) => (
          <Coin key={i} x={p.x + brk * (i % 3) * 14} y={p.y + Math.sin(t * 8 + i) * (pour < 1 ? 1.5 : 0)} r={14} kind="luna" />
        ))}
      </g>
      {/* rain of new LUNA */}
      {pour < 1 &&
        [0, 1, 2, 3, 4].map((i) => {
          const a = (t * 1.3 + i * 0.2) % 1;
          return <Coin key={i} x={330 + i * 40} y={lerp(-20, 200, a)} r={13} kind="luna" o={1 - a * 0.3} />;
        })}
      {brk > 0.1 && (
        <path d={`M${x - 10} ${y - 40} l14 18 l-10 10 l16 18`} fill="none" stroke={RED} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" opacity={brk} />
      )}
      <Tag x={150} y={70} text={`LUNA: ${sv}`} fill={pour > 0.6 ? "#ffe3dc" : PAPER} color={pour > 0.6 ? RED : NAVY} stroke={pour > 0.6 ? RED : NAVY} size={26} w={280} />
      {brk > 0.5 && <Label x={150} y={130} text={L(lang, "GÃY!", "SNAP!")} size={44} color={RED} weight={900} />}
    </g>
  );
}

/* ───────────── chapter 6 ───────────── */

function Wipe({ q, lang }: P) {
  const k = smooth(seg(q, 0.15, 0.9));
  const h = lerp(280, 4, k);
  return (
    <g>
      <Ground />
      <rect x={110} y={372 - 280} width={150} height={280} rx={14} fill={YEL} stroke={NAVY} strokeWidth={4} />
      <Label x={185} y={70} text={lang === "vi" ? "≈ 50 tỷ $" : "≈ $50B"} size={30} />
      <Label x={185} y={406} text={L(lang, "trước 7/5", "before 7 May")} size={24} />
      <rect x={340} y={372 - h} width={150} height={h} rx={h > 14 ? 14 : 2} fill={k > 0.9 ? RED : YEL} stroke={NAVY} strokeWidth={4} />
      <rect x={340} y={92} width={150} height={280} rx={14} fill="none" stroke={NAVY} strokeWidth={3} strokeDasharray="10 10" opacity={0.4} />
      <Label x={415} y={70} text={k > 0.9 ? (lang === "vi" ? "≈ 0" : "≈ 0") : lang === "vi" ? `${fmt(Math.round(50 * (1 - k)), lang)} tỷ $` : `$${Math.round(50 * (1 - k))}B`} size={30} color={k > 0.9 ? RED : NAVY} />
      <Label x={415} y={406} text={L(lang, "một tuần sau", "a week later")} size={24} />
      {k > 0.1 && k < 1 && [0, 1, 2, 3].map((i) => <rect key={i} x={360 + i * 30} y={372 - h - 20 - i * 18 * k} width={18} height={10} rx={2} fill={YEL} opacity={1 - k} />)}
    </g>
  );
}

function ThaoLoss({ q, lang }: P) {
  const k = smooth(seg(q, 0.1, 0.85));
  const v = Math.round(lerp(5000, 500, k));
  return (
    <g>
      <Ground />
      <Thao x={120} y={212} s={1.05} sad={k} phone={false} />
      <g transform="translate(300 40)">
        <rect x={0} y={0} width={240} height={330} rx={30} fill={NAVY} />
        <rect x={14} y={20} width={212} height={292} rx={18} fill={PAPER} />
        <Coin x={120} y={84} r={34} kind="ust" />
        <Label x={120} y={162} text="5.000 UST" size={30} />
        <Label x={120} y={202} text={L(lang, "trị giá", "worth")} size={22} color="#55607a" />
        <Label x={120} y={250} text={lang === "vi" ? `≈ ${fmt(v, lang)} $` : `≈ $${fmt(v, lang)}`} size={36} color={k > 0.5 ? RED : NAVY} />
        <Label x={120} y={290} text={k > 0.9 ? "▼ 90%" : ""} size={26} color={RED} />
      </g>
    </g>
  );
}

function Domino({ q, lang }: P) {
  const names = ["Terra", "3AC", "Celsius", "Voyager", "BlockFi", "FTX"];
  return (
    <g>
      <Ground y={330} />
      {names.map((nm, i) => {
        const a = smooth(seg(q, 0.05 + i * 0.13, 0.2 + i * 0.13));
        const x = 52 + i * 96;
        const last = i === names.length - 1;
        const deg = a * (last ? 80 : 58);
        return (
          <g key={nm}>
            <g transform={`rotate(${deg} ${x + 40} 330)`}>
              <rect x={x} y={170} width={40} height={160} rx={8} fill={i === 0 ? YEL : PAPER} stroke={NAVY} strokeWidth={4} />
              <circle cx={x + 20} cy={210} r={6} fill={NAVY} />
              <circle cx={x + 20} cy={290} r={6} fill={NAVY} />
            </g>
            <Label x={x + 20} y={370 + (i % 2) * 34} text={nm} size={24} color={a > 0.5 ? RED : NAVY} />
          </g>
        );
      })}
      <Label x={60} y={70} text={L(lang, "5/2022", "May 2022")} size={26} anchor="start" color={RED} />
      <Label x={560} y={70} text={L(lang, "11/2022", "Nov 2022")} size={26} anchor="end" color={RED} />
      <Arrow x1={170} y1={60} x2={430} y2={60} w={4} o={0.5} />
    </g>
  );
}

/* ───────────── chapter 7 ───────────── */

function Run({ q, lang }: P) {
  const stops = [
    { x: 530, y: 120, vi: "Seoul", en: "Seoul" },
    { x: 470, y: 300, vi: "Singapore", en: "Singapore" },
    { x: 300, y: 210, vi: "Dubai", en: "Dubai" },
    { x: 150, y: 110, vi: "Serbia", en: "Serbia" },
    { x: 90, y: 160, vi: "Montenegro", en: "Montenegro" },
  ];
  const k = smooth(seg(q, 0.05, 0.9)) * (stops.length - 1);
  const i = Math.min(stops.length - 2, Math.floor(k));
  const f = k - i;
  const px = lerp(stops[i].x, stops[i + 1].x, f);
  const py = lerp(stops[i].y, stops[i + 1].y, f);
  const d = stops.map((s, j) => `${j ? "L" : "M"}${s.x} ${s.y}`).join(" ");
  return (
    <g>
      <rect x={20} y={20} width={560} height={380} rx={24} fill="#dfe9ff" opacity={0.6} />
      <path d={d} fill="none" stroke={NAVY} strokeWidth={4} strokeDasharray="12 12" opacity={0.35} />
      <path d={stops.slice(0, i + 1).map((s, j) => `${j ? "L" : "M"}${s.x} ${s.y}`).join(" ") + ` L${px} ${py}`} fill="none" stroke={RED} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      {stops.map((s, j) => (
        <g key={j}>
          <circle cx={s.x} cy={s.y} r={10} fill={j <= k + 0.01 ? RED : PAPER} stroke={NAVY} strokeWidth={3} />
          <Label x={s.x} y={s.y + (j === 1 ? 46 : j === 4 ? 48 : -22)} text={s[lang]} size={24} />
        </g>
      ))}
      <Portrait x={px} y={py - 40} size={62} />
      <Tag x={300} y={376} text={L(lang, "Bị truy nã quốc tế", "Wanted worldwide")} fill="#ffe3dc" color={RED} stroke={RED} size={24} />
    </g>
  );
}

function Arrest({ q, lang }: P) {
  const st = smooth(seg(q, 0.45, 0.7));
  return (
    <g>
      <Ground />
      <rect x={30} y={40} width={300} height={56} rx={10} fill={NAVY} />
      <Label x={180} y={78} text={L(lang, "Sân bay Podgorica", "Podgorica airport")} size={26} color="#fff" />
      <g transform="translate(80 130) rotate(-6)">
        <rect x={0} y={0} width={200} height={250} rx={14} fill="#1d4f8a" stroke={NAVY} strokeWidth={4} />
        <Label x={100} y={56} text="COSTA RICA" size={24} color="#f3d77a" />
        <circle cx={100} cy={128} r={40} fill="none" stroke="#f3d77a" strokeWidth={4} />
        <Label x={100} y={214} text="PASSPORT" size={22} color="#f3d77a" />
      </g>
      <g opacity={st} transform={`translate(190 250) rotate(-16) scale(${lerp(1.6, 1, st)})`}>
        <rect x={-110} y={-40} width={220} height={78} rx={10} fill="none" stroke={RED} strokeWidth={8} />
        <Label x={0} y={18} text={L(lang, "GIẢ", "FAKE")} size={52} color={RED} weight={900} />
      </g>
      <g transform="translate(430 160)">
        <path d="M-80 10 L60 -20 Q86 -26 88 -12 Q90 0 64 6 L-60 34 Z" fill={PAPER} stroke={NAVY} strokeWidth={4} />
        <path d="M-10 6 L30 -50 L48 -46 L24 14 Z" fill={PAPER} stroke={NAVY} strokeWidth={4} />
        <Label x={0} y={84} text={L(lang, "→ Dubai", "→ Dubai")} size={28} />
        <line x1={-70} y1={-60} x2={80} y2={100} stroke={RED} strokeWidth={8} strokeLinecap="round" opacity={st} />
      </g>
      <Label x={450} y={330} text={L(lang, "23/3/2023", "23 Mar 2023")} size={30} color={RED} />
    </g>
  );
}

function Verdict({ q, t, lang }: P) {
  const hit = smooth(seg(q, 0.3, 0.45));
  const deg = q < 0.3 ? -30 + Math.sin(t * 2) * 4 : lerp(-30, 0, hit);
  return (
    <g>
      <Ground />
      <g opacity={smooth(seg(q, 0, 0.3))}>
        <Portrait x={150} y={200} size={220} />
      </g>
      <g transform="translate(330 120)">
        <path d="M0 40 L120 0 L240 40 Z" fill={PAPER} stroke={NAVY} strokeWidth={4} strokeLinejoin="round" />
        <rect x={0} y={40} width={240} height={16} fill={PAPER} stroke={NAVY} strokeWidth={4} />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={20 + i * 58} y={60} width={26} height={150} fill={PAPER} stroke={NAVY} strokeWidth={3} />
        ))}
        <rect x={-10} y={210} width={260} height={20} fill={PAPER} stroke={NAVY} strokeWidth={4} />
      </g>
      <g transform={`rotate(${deg} 470 100)`}>
        <rect x={440} y={40} width={90} height={40} rx={10} fill="#8a5a2b" stroke={NAVY} strokeWidth={4} />
        <rect x={480} y={80} width={12} height={70} fill="#8a5a2b" stroke={NAVY} strokeWidth={3} />
      </g>
      <Tag x={450} y={404} text={L(lang, "15 năm tù", "15 years")} fill={hit > 0.5 ? "#ffe3dc" : PAPER} color={RED} stroke={RED} size={30} />
    </g>
  );
}

/* ───────────── chapter 8 ───────────── */

function Payback({ q, lang }: P) {
  const k = smooth(seg(q, 0, 0.6));
  const z = smooth(seg(q, 0.5, 0.9));
  return (
    <g>
      <Ground />
      <rect x={80} y={372 - 300 * k} width={150} height={300 * k} rx={12} fill={RED} stroke={NAVY} strokeWidth={4} />
      <Label x={155} y={372 - 300 * k - 16} text={lang === "vi" ? "≈ 40 tỷ $" : "≈ $40B"} size={28} o={k} />
      <Label x={155} y={406} text={L(lang, "thiệt hại", "lost")} size={24} />
      <rect x={300} y={367} width={150} height={5} fill={GREEN} stroke={NAVY} strokeWidth={2} />
      <Label x={375} y={410} text={L(lang, "trả lại", "repaid")} size={24} />
      <g opacity={z}>
        <circle cx={375} cy={364} r={20} fill="none" stroke={NAVY} strokeWidth={4} />
        <line x1={390} y1={350} x2={440} y2={260} stroke={NAVY} strokeWidth={4} />
        <circle cx={460} cy={190} r={92} fill={PAPER} stroke={NAVY} strokeWidth={4} />
        <rect x={410} y={196} width={100} height={70} rx={6} fill={GREEN} stroke={NAVY} strokeWidth={3} />
        <Label x={460} y={154} text={lang === "vi" ? "0,19–0,44" : "0.19–0.44"} size={26} />
        <Label x={460} y={184} text={lang === "vi" ? "tỷ $" : "$ billion"} size={22} />
      </g>
    </g>
  );
}

function Now({ q, lang }: P) {
  const k = smooth(seg(q, 0.2, 0.7));
  const row = (y: number, kind: "luna" | "ust", from: string, to: string, name: string) => (
    <g>
      <Coin x={80} y={y} r={34} kind={kind} />
      <Label x={130} y={y - 6} text={from} size={30} anchor="start" />
      <line x1={128} x2={128 + 30 * from.length * 0.6 * k} y1={y - 16} y2={y - 16} stroke={RED} strokeWidth={5} />
      <Label x={130} y={y + 30} text={name} size={22} anchor="start" color="#55607a" />
      <Arrow x1={300} y1={y - 6} x2={350} y2={y - 6} o={k} />
      <Label x={560} y={y} text={to} size={32} anchor="end" color={RED} o={k} />
    </g>
  );
  return (
    <g>
      <rect x={20} y={30} width={560} height={360} rx={24} fill={NAVY} opacity={0.06} />
      {row(120, "luna", lang === "vi" ? "119 $" : "$119", lang === "vi" ? "0,00004 $" : "$0.00004", lang === "vi" ? "LUNA → LUNC" : "LUNA → LUNC")}
      {row(250, "ust", lang === "vi" ? "1 $" : "$1", lang === "vi" ? "≈ 0,01 $" : "≈ $0.01", lang === "vi" ? "UST → USTC" : "UST → USTC")}
      <Label x={300} y={360} text={L(lang, "Mạng mới 28/5/2022: LUNA mới, không còn UST", "New network 28 May 2022: new LUNA, no UST")} size={22} o={k} />
    </g>
  );
}

function Lesson({ q, t, lang }: P) {
  const k = smooth(seg(q, 0, 0.7));
  const deg = lerp(-10, 0, k) + Math.sin(t * 1.2) * 0.4;
  const block = (
    <g>
      <rect x={-46} y={-78} width={92} height={70} rx={8} fill={BILL} stroke={GREEN} strokeWidth={4} />
      <Label x={0} y={-34} text="$" size={34} color={GREEN} />
    </g>
  );
  return (
    <g>
      <Ground />
      <Seesaw y={270} len={440} deg={deg} left={<Coin x={0} y={-40} r={34} kind="ust" />} right={block} />
      <Label x={126} y={110} text={L(lang, "1 đồng", "1 coin")} size={28} color={DBLUE} />
      <Label x={474} y={110} text={L(lang, "1 đô thật", "$1 real")} size={28} color={GREEN} />
      <Tag x={300} y={60} text={L(lang, "cân bằng nhờ quả nặng thật", "balanced by real weight")} fill="#d9f2e3" color={GREEN} stroke={GREEN} size={24} />
    </g>
  );
}

const MAP: Record<SceneKey, (p: P) => React.ReactElement> = {
  promise: Promise_, twins: Twins, founders: Founders,
  swap: Swap, cheap: Cheap, weak: Weak,
  honey: Honey, thao: ThaoScene, jar: JarScene,
  peak: Peak, btc: BtcScene, hand: Hand,
  may7: May7, sold: Sold, snap: Snap,
  wipe: Wipe, thaoLoss: ThaoLoss, domino: Domino,
  run: Run, arrest: Arrest, verdict: Verdict,
  payback: Payback, now: Now, lesson: Lesson,
};

/** the cover: the whole story in one picture. The seesaw rocks; scrolling floods the LUNA end until it snaps. */
export function CoverSeesaw({ k, t, lang }: { k: number; t: number; lang: Lang }) {
  return (
    <svg viewBox="0 0 600 420" className="h-full w-full" role="img" aria-label={lang === "vi" ? "Cái bập bênh UST và LUNA gãy đôi" : "The UST and LUNA seesaw snapping"}>
      {k < 0.02 ? (
        <g>
          <Ground />
          <Seesaw deg={Math.sin(t * 1.2) * 5} left={<Coin x={0} y={-52} r={50} kind="ust" />} right={<Coin x={0} y={-52} r={50} kind="luna" />} />
        </g>
      ) : (
        <Snap q={k} t={t} lang={lang} />
      )}
    </svg>
  );
}

function SceneInner({ k, q, lang, reduced, active }: { k: SceneKey; q: number; lang: Lang; reduced: boolean; active: boolean; tone: Tone }) {
  const t = useClock(active, reduced);
  const Comp = MAP[k];
  return (
    <svg viewBox="0 0 600 420" className="h-full w-full" role="img" aria-hidden>
      <Comp q={reduced ? 1 : q} t={reduced ? 0 : t} lang={lang} />
    </svg>
  );
}

export default memo(SceneInner);
