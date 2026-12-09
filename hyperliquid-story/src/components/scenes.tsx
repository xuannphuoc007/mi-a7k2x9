"use client";
/**
 * Scenes for every screen, drawn in one 600 × 420 SVG space.
 * p = progress while the screen is held (0 → 1, driven by scroll); e = entry tween (time, 0 → 1).
 * Everything sits on one metaphor: a mountain trail (price), a climber on a rope (a bet),
 * a cliff (liquidation) and a safety net (the HLP fund).
 */
import type { ReactNode } from "react";
import type { SceneKey, Tone } from "@/data/story";
import type { Lang } from "@/lib/i18n";
import { useClock, seg, lerp, smooth, clamp } from "@/hooks/useTime";
import { LOGO_PATH } from "./Logo";
import FlapBoard from "./FlapBoard";

const W = 600;
const H = 420;
const INK = "#072723";
const MOSS = "#0b3d35";
const MINT = "#97fce4";
const SOFT = "#d4fdf2";
const PAPER = "#fbf8f1";
const SAND = "#f3ebdd";
const RISK = "#e5482a";
const RISK_D = "#c2361b";
const AMBER = "#f2b33d";
const SAFE = "#1f9d6b";

type P = { p: number; e: number; lang: Lang; reduced: boolean; active: boolean; tone: Tone };
const L = (lang: Lang, vi: string, en: string) => (lang === "vi" ? vi : en);

/* ---------------- primitives ---------------- */

function T({ x, y, children, s = 26, w = 800, fill = INK, a = "start", op = 1, ls = 0 }: { x: number; y: number; children: ReactNode; s?: number; w?: number; fill?: string; a?: "start" | "middle" | "end"; op?: number; ls?: number }) {
  return (
    <text x={x} y={y} fontSize={s} fontWeight={w} fill={fill} textAnchor={a} opacity={op} letterSpacing={ls}>
      {children}
    </text>
  );
}

function Pill({ x, y, text, bg = INK, fg = MINT, s = 22, a = "middle", op = 1 }: { x: number; y: number; text: string; bg?: string; fg?: string; s?: number; a?: "start" | "middle"; op?: number }) {
  const w = text.length * s * 0.6 + s * 1.2;
  const x0 = a === "middle" ? x - w / 2 : x;
  return (
    <g opacity={op}>
      <rect x={x0} y={y - s * 1.05} width={w} height={s * 1.5} rx={s * 0.75} fill={bg} />
      <text x={x0 + w / 2} y={y} fontSize={s} fontWeight={800} fill={fg} textAnchor="middle">
        {text}
      </text>
    </g>
  );
}

function Mountains({ y = 250, op = 1 }: { y?: number; op?: number }) {
  return (
    <g opacity={op}>
      <path d={`M0 ${y} L70 ${y - 70} L130 ${y - 30} L210 ${y - 120} L290 ${y - 40} L360 ${y - 95} L450 ${y - 20} L530 ${y - 110} L600 ${y - 50} L600 ${H} L0 ${H}Z`} fill={MOSS} opacity={0.08} />
      <path d={`M0 ${y + 40} L90 ${y - 10} L170 ${y + 30} L260 ${y - 30} L340 ${y + 35} L430 ${y - 15} L520 ${y + 30} L600 ${y} L600 ${H} L0 ${H}Z`} fill={MOSS} opacity={0.1} />
    </g>
  );
}

/** a small climber, feet at (x, y) */
function Person({ x, y, s = 1, c = INK, scarf = MINT, flip = false, pack = AMBER, wave = 0 }: { x: number; y: number; s?: number; c?: string; scarf?: string; flip?: boolean; pack?: string | null; wave?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {pack && <rect x={-13} y={-36} width={9} height={17} rx={3} fill={pack} />}
      <path d="M0 -33 L0 -14" stroke={c} strokeWidth={7} strokeLinecap="round" />
      <path d="M0 -14 L-7 0 M0 -14 L7 0" stroke={c} strokeWidth={5.5} strokeLinecap="round" />
      <path d={`M0 -29 L-10 -19 M0 -29 L${10} ${-21 - wave * 14}`} stroke={c} strokeWidth={5} strokeLinecap="round" />
      <circle cx={0} cy={-43} r={8.5} fill={c} />
      <path d="M-6 -35 h12 l-3 7 z" fill={scarf} />
    </g>
  );
}

function Coin({ x, y, r = 16, fill = MINT, label }: { x: number; y: number; r?: number; fill?: string; label?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={fill} stroke={INK} strokeWidth={2.5} />
      {label ? (
        <text y={r * 0.36} fontSize={r * 0.95} fontWeight={900} fill={INK} textAnchor="middle">
          {label}
        </text>
      ) : (
        <path d={LOGO_PATH} transform={`scale(${(r * 1.1) / 100}) translate(-50 -38)`} fill={INK} />
      )}
    </g>
  );
}

function Flag({ x, y, c = SAFE, label, op = 1, s = 22, side = 1 }: { x: number; y: number; c?: string; label?: string; op?: number; s?: number; side?: 1 | -1 }) {
  return (
    <g opacity={op}>
      <line x1={x} y1={y} x2={x} y2={y - 54} stroke={INK} strokeWidth={3} />
      <path d={`M${x} ${y - 54} l${28 * side} 9 l${-28 * side} 9z`} fill={c} />
      {label && (
        <text x={x + 8 * side} y={y + s + 4} fontSize={s} fontWeight={800} fill={INK} textAnchor={side > 0 ? "start" : "end"}>
          {label}
        </text>
      )}
    </g>
  );
}

function Hatch({ id, c = RISK }: { id: string; c?: string }) {
  return (
    <pattern id={id} width={12} height={12} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width={12} height={12} fill={c} opacity={0.14} />
      <line x1={0} y1={0} x2={0} y2={12} stroke={c} strokeWidth={4} opacity={0.5} />
    </pattern>
  );
}

const path = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
/** point along a polyline at fraction k */
function along(pts: [number, number][], k: number): [number, number] {
  const seglen = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
  const total = seglen.reduce((a, b) => a + b, 0);
  let d = clamp(k) * total;
  for (let i = 0; i < seglen.length; i++) {
    if (d <= seglen[i] || i === seglen.length - 1) {
      const f = seglen[i] ? d / seglen[i] : 0;
      return [lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)];
    }
    d -= seglen[i];
  }
  return pts[pts.length - 1];
}
function partial(pts: [number, number][], k: number) {
  if (k <= 0) return [pts[0]];
  const out: [number, number][] = [pts[0]];
  const seglen = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
  const total = seglen.reduce((a, b) => a + b, 0);
  let d = clamp(k) * total;
  for (let i = 0; i < seglen.length; i++) {
    if (d >= seglen[i]) {
      out.push(pts[i + 1]);
      d -= seglen[i];
    } else {
      const f = d / seglen[i];
      out.push([lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]);
      break;
    }
  }
  return out;
}
const wig = (x0: number, x1: number, y0: number, y1: number, n: number, amp: number, seed = 1): [number, number][] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const k = i / n;
    const j = i === 0 || i === n ? 0 : Math.sin(i * 2.3 + seed) * amp + Math.sin(i * 5.1 + seed * 2) * amp * 0.45;
    return [lerp(x0, x1, k), lerp(y0, y1, k) + j];
  });

/* ---------------- scenes ---------------- */

function TwoFloors({ p, e, lang, reduced, active }: P) {
  const t = useClock(active, reduced, 20);
  const apps = seg(p + (e >= 1 ? 0.15 : 0), 0.1, 0.8);
  return (
    <g>
      <Mountains y={350} op={0.6} />
      {/* roof */}
      <path d="M80 96 L300 26 L520 96Z" fill={INK} />
      <path d={LOGO_PATH} transform="translate(276 54) scale(0.48)" fill={MINT} />
      {/* upper floor: apps */}
      <rect x={96} y={96} width={408} height={120} fill={PAPER} stroke={INK} strokeWidth={4} />
      <T x={112} y={128} s={24} w={900}>
        {L(lang, "Tầng ứng dụng", "Apps floor")}
      </T>
      {[0, 1, 2, 3].map((i) => {
        const on = apps * 4 > i;
        return (
          <g key={i} transform={`translate(${128 + i * 94} 144)`} opacity={on ? 1 : 0.2}>
            <rect width={70} height={56} rx={12} fill={[MINT, AMBER, "#8fd4bd", SAND][i]} stroke={INK} strokeWidth={3} />
            {i === 0 && <Coin x={35} y={28} r={15} />}
            {i === 1 && <path d="M14 42 L28 26 L40 34 L56 14" stroke={INK} strokeWidth={4} fill="none" />}
            {i === 2 && <path d="M16 40 H54 M20 40 V24 M35 40 V24 M50 40 V24 M14 22 L35 12 L56 22Z" stroke={INK} strokeWidth={3} fill="none" />}
            {i === 3 && <path d="M18 22 H50 l-8 -7 M52 36 H20 l8 7" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />}
          </g>
        );
      })}
      {/* lower floor: the exchange */}
      <rect x={96} y={216} width={408} height={140} fill={SOFT} stroke={INK} strokeWidth={4} />
      <T x={112} y={250} s={24} w={900}>
        {L(lang, "Tầng sàn giao dịch", "Exchange floor")}
      </T>
      {Array.from({ length: 5 }, (_, r) => {
        const w1 = 60 + ((Math.sin(t * 2.2 + r * 1.7) + 1) / 2) * 80;
        const w2 = 50 + ((Math.cos(t * 1.9 + r * 1.3) + 1) / 2) * 60;
        return (
          <g key={r} opacity={e}>
            <rect x={290 - w1} y={266 + r * 16} width={w1} height={11} rx={3} fill={SAFE} opacity={0.75} />
            <rect x={296} y={266 + r * 16} width={w2} height={11} rx={3} fill={RISK} opacity={0.7} />
          </g>
        );
      })}
      <line x1={293} y1={262} x2={293} y2={346} stroke={INK} strokeWidth={3} />
      <rect x={80} y={356} width={440} height={14} rx={4} fill={INK} />
      {/* speed badge */}
      <g opacity={e} transform="translate(456 300)">
        <circle r={46} fill={INK} />
        <T x={0} y={4} s={26} w={900} a="middle" fill={MINT}>
          {L(lang, "0,2s", "0.2s")}
        </T>
      </g>
      <T x={300} y={404} s={24} w={800} a="middle" op={e}>
        {L(lang, "Một mạng riêng, xây để làm sàn", "One network, built to be an exchange")}
      </T>
    </g>
  );
}

const BNB = "#f0b90b";

function SidePanel({ x, title, dark }: { x: number; title: string; dark: boolean }) {
  return (
    <g>
      <rect x={x} y={14} width={282} height={392} rx={22} fill={PAPER} stroke={INK} strokeWidth={3} />
      <rect x={x} y={14} width={282} height={56} rx={22} fill={dark ? INK : BNB} />
      <rect x={x} y={46} width={282} height={24} fill={dark ? INK : BNB} />
      <T x={x + 141} y={52} s={26} w={900} a="middle" fill={dark ? MINT : INK}>
        {title}
      </T>
    </g>
  );
}

function Custody({ p, e, lang }: P) {
  const card = smooth(seg(p, 0.1, 0.5));
  const key = seg(p, 0.45, 0.9);
  return (
    <g>
      <SidePanel x={12} title="Binance" dark={false} />
      <g transform="translate(153 190)">
        <path d="M-86 -60 L0 -100 L86 -60Z" fill={INK} />
        <rect x={-80} y={-60} width={160} height={120} fill={SAND} stroke={INK} strokeWidth={3} />
        <circle cx={0} cy={0} r={40} fill={PAPER} stroke={INK} strokeWidth={5} />
        <path d="M0 -26 V26 M-26 0 H26" stroke={INK} strokeWidth={5} />
        <Coin x={-56} y={40} r={11} label="$" />
        <Coin x={56} y={40} r={11} label="$" />
      </g>
      <g transform={`translate(${lerp(40, 120, card)} ${lerp(272, 238, card)})`} opacity={e}>
        <rect width={66} height={44} rx={6} fill="#fff" stroke={INK} strokeWidth={3} />
        <circle cx={18} cy={20} r={8} fill={INK} />
        <rect x={32} y={14} width={24} height={5} rx={2} fill={INK} />
        <rect x={32} y={24} width={18} height={5} rx={2} fill={INK} />
      </g>
      <T x={153} y={340} s={24} w={900} a="middle">
        {L(lang, "Sàn giữ tiền", "It holds the money")}
      </T>
      <T x={153} y={376} s={24} w={600} a="middle">
        {L(lang, "phải nộp giấy tờ", "ID papers needed")}
      </T>

      <SidePanel x={306} title="Hyperliquid" dark />
      <g transform="translate(447 140)" opacity={0.9}>
        <rect x={-100} y={-44} width={200} height={76} rx={10} fill={SOFT} stroke={INK} strokeWidth={2.5} />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={-86} y={-32 + i * 22} width={172 - i * 30} height={10} rx={4} fill={INK} opacity={0.25} />
        ))}
      </g>
      <Person x={420} y={292} s={1.4} pack={null} wave={key} />
      <g transform={`translate(452 ${246 - key * 20}) rotate(${-30 + key * 30})`} opacity={e}>
        <circle r={12} fill="none" stroke={AMBER} strokeWidth={6} />
        <path d="M12 0 H40 M30 0 V10 M38 0 V8" stroke={AMBER} strokeWidth={6} strokeLinecap="round" />
      </g>
      <T x={447} y={340} s={24} w={900} a="middle">
        {L(lang, "Bạn giữ tiền", "You hold it")}
      </T>
      <T x={447} y={376} s={24} w={600} a="middle">
        {L(lang, "chỉ cần nối ví", "connect a wallet")}
      </T>
    </g>
  );
}

function Scale({ p, e, lang }: P) {
  const k = smooth(seg(p, 0.05, 0.6)) || 0.2 * e;
  const groups = [
    { title: L(lang, "Lệnh quý 1/2026", "Bets, Q1 2026"), b: 4900, h: 633, bl: L(lang, "4.900 tỷ $", "$4.9T"), hl: L(lang, "633 tỷ $", "$633B") },
    { title: L(lang, "Thị phần cược bằng tiền vay", "Share of leveraged betting"), b: 33, h: 6.6, bl: "≈33%", hl: L(lang, "≈6,6%", "≈6.6%") },
  ];
  const full = 250;
  return (
    <g>
      {groups.map((g, gi) => {
        const y0 = 20 + gi * 146;
        return (
          <g key={gi}>
            <T x={20} y={y0 + 24} s={24} w={900}>
              {g.title}
            </T>
            {(
              [
                ["Binance", g.b, g.bl, BNB],
                ["Hyperliquid", g.h, g.hl, INK],
              ] as [string, number, string, string][]
            ).map(([n, v, l, c], i) => {
              const w = Math.max(6, (v / g.b) * full * k);
              return (
                <g key={i} transform={`translate(20 ${y0 + 40 + i * 48})`}>
                  <T x={0} y={28} s={24} w={800}>
                    {n}
                  </T>
                  <rect x={150} y={6} width={w} height={32} rx={8} fill={c} />
                  <T x={150 + w + 10} y={31} s={24} w={900}>
                    {l}
                  </T>
                </g>
              );
            })}
          </g>
        );
      })}
      <g opacity={Math.max(0.2, seg(p + (e >= 1 ? 0.1 : 0), 0.55, 0.8))} transform="translate(0 318)">
        <T x={20} y={26} s={24} w={900}>
          {L(lang, "Phí mỗi lệnh khớp ngay", "Fee per instant trade")}
        </T>
        <Pill x={20} y={74} text={L(lang, "Binance 0,05%", "Binance 0.05%")} bg={BNB} fg={INK} s={24} a="start" />
        <Pill x={256} y={74} text={L(lang, "Hyperliquid 0,045%", "Hyperliquid 0.045%")} s={24} a="start" />
      </g>
    </g>
  );
}

function Crisis({ p, e, lang }: P) {
  const l = smooth(seg(p, 0.05, 0.5));
  const r = smooth(seg(p, 0.45, 0.9));
  return (
    <g>
      <SidePanel x={12} title="Binance" dark={false} />
      <g transform={`translate(86 ${lerp(130, 176, l)})`}>
        <Coin x={0} y={0} r={26} label="$" />
        <T x={40} y={10} s={26} w={900} fill={RISK_D} op={Math.max(0.15, l)}>
          {L(lang, "0,66$", "$0.66")}
        </T>
      </g>
      <g opacity={Math.max(0.15, seg(p, 0.25, 0.5))} transform="translate(153 280)">
        <path d="M-56 -30 Q-68 40 0 44 Q68 40 56 -30 Q34 -46 0 -46 Q-34 -46 -56 -30Z" fill={AMBER} stroke={INK} strokeWidth={3} />
        <T x={0} y={14} s={24} w={900} a="middle">
          {L(lang, "đền tiền", "repaid")}
        </T>
      </g>
      <T x={153} y={382} s={26} w={900} a="middle" op={e}>
        {L(lang, "≈283 tr USD", "≈$283M")}
      </T>

      <SidePanel x={306} title="Hyperliquid" dark />
      <g transform="translate(447 150)">
        <circle r={44} fill={SOFT} stroke={INK} strokeWidth={4} />
        <line x1={0} y1={0} x2={0} y2={-30} stroke={INK} strokeWidth={4} strokeLinecap="round" transform={`rotate(${p * 720})`} />
        <line x1={0} y1={0} x2={20} y2={0} stroke={INK} strokeWidth={4} strokeLinecap="round" />
      </g>
      <T x={447} y={232} s={24} w={800} a="middle">
        {L(lang, "không dừng", "never stopped")}
      </T>
      <g opacity={Math.max(0.15, r)}>
        <line x1={340} y1={290} x2={426} y2={290} stroke={AMBER} strokeWidth={5} />
        <line x1={446} y1={290} x2={556} y2={290} stroke={AMBER} strokeWidth={5} transform={`translate(${r * 10} ${r * 10})`} />
        <g transform="translate(436 290) rotate(90)">
          <circle cx={-10} cy={14} r={8} fill="none" stroke={INK} strokeWidth={3} />
          <circle cx={10} cy={14} r={8} fill="none" stroke={INK} strokeWidth={3} />
          <path d="M-6 7 L12 -22 M6 7 L-12 -22" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        </g>
      </g>
      <T x={447} y={354} s={24} w={900} a="middle" fill={RISK_D} op={Math.max(0.2, r)}>
        {L(lang, "cắt lệnh,", "bets cut,")}
      </T>
      <T x={447} y={386} s={24} w={900} a="middle" fill={RISK_D} op={Math.max(0.2, r)}>
        {L(lang, "không ai đền", "no payout")}
      </T>
    </g>
  );
}

const LEV = [1, 5, 10, 40];
const GAP_PCT = ["99%", "19%", "9%", "1,3%"];
const GAP_PX = [380, 210, 135, 50];

function Rope({ p, e, lang, reduced, active }: P) {
  const t = useClock(active, reduced);
  const f = clamp(p * 3.4);
  const i0 = Math.min(3, Math.floor(f));
  const fr = smooth(clamp(f - i0));
  const gap = i0 >= 3 ? GAP_PX[3] : lerp(GAP_PX[i0], GAP_PX[i0 + 1], fr);
  const cur = fr > 0.5 && i0 < 3 ? i0 + 1 : i0;
  const baseX = 140;
  const cliff = baseX + gap;
  const jit = reduced ? 0 : 30 * Math.sin(t * 1.7) + 16 * Math.sin(t * 4.1 + 1);
  const vx = baseX + jit;
  const over = vx > cliff - 6;
  const gapLbl = L(lang, GAP_PCT[cur], GAP_PCT[cur].replace(",", "."));
  return (
    <g>
      <defs>
        <Hatch id="hz-rope" />
        <linearGradient id="drop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={RISK} stopOpacity={0.45} />
          <stop offset="1" stopColor={RISK} stopOpacity={0} />
        </linearGradient>
      </defs>
      <Mountains y={250} op={0.8} />
      {/* leverage selector */}
      <T x={30} y={52} s={24} w={700} op={0.75}>
        {L(lang, "Vay thêm", "Borrow")}
      </T>
      {LEV.map((l, i) => (
        <g key={l} transform={`translate(${150 + i * 108} 26)`}>
          <rect width={96} height={40} rx={20} fill={i === cur ? INK : PAPER} stroke={INK} strokeWidth={2.5} />
          <text x={48} y={29} fontSize={24} fontWeight={900} textAnchor="middle" fill={i === cur ? MINT : INK}>
            {l}x
          </text>
        </g>
      ))}
      {/* ground and cliff */}
      <path d={`M0 300 L${cliff} 300 L${cliff + 8} 318 L${cliff - 4} 340 L${cliff + 6} ${H} L0 ${H}Z`} fill={SAND} stroke={INK} strokeWidth={3} />
      <rect x={cliff + 6} y={300} width={W - cliff} height={H - 300} fill="url(#drop)" />
      <rect x={cliff + 6} y={300} width={W - cliff} height={H - 300} fill="url(#hz-rope)" />
      <line x1={cliff} y1={110} x2={cliff} y2={300} stroke={RISK_D} strokeWidth={3} strokeDasharray="8 7" />
      <T x={Math.min(cliff + 10, 470)} y={138} s={24} w={800} fill={RISK_D}>
        {L(lang, "Vực", "Cliff")}
      </T>
      {/* rope from a peg to Vy */}
      <circle cx={46} cy={292} r={7} fill={INK} />
      <path d={`M46 292 Q ${(46 + vx) / 2} ${300 + 10} ${vx - 6} 270`} fill="none" stroke={AMBER} strokeWidth={4} />
      {/* distance tape */}
      <g opacity={e}>
        <line x1={vx + 12} y1={196} x2={cliff - 4} y2={196} stroke={INK} strokeWidth={2.5} markerEnd="" />
        <path d={`M${vx + 12} 188 v16 M${cliff - 4} 188 v16`} stroke={INK} strokeWidth={2.5} />
        <T x={(vx + cliff) / 2 + 4} y={180} a="middle" s={30} w={900} fill={cur === 3 ? RISK_D : INK}>
          {gapLbl}
        </T>
      </g>
      <Person x={vx} y={300 + (over ? 14 : 0)} s={1.35} />
      {over && <Pill x={420} y={268} text={L(lang, "MẤT HẾT", "WIPED OUT")} bg={RISK_D} fg="#fff" s={26} />}
      <T x={30} y={400} s={24} w={700} op={0.8}>
        {L(lang, "Giá lắc nhẹ, như mỗi ngày", "The price wobbles, as it does every day")}
      </T>
    </g>
  );
}

function Ledger({ p, e, lang }: P) {
  const rows: [string, string, string, boolean][] = [
    ["0x8f…21", "LONG BTC", L(lang, "$2.400", "$2,400"), false],
    ["0x1c…9a", "SHORT ETH", "$800", false],
    ["Vy · 0x4e…07", "LONG BTC", "$500", true],
    ["0xa3…5d", "SHORT SOL", L(lang, "$1.200", "$1,200"), false],
    ["0x77…e2", "LONG GOLD", "$300", false],
  ];
  const shown = 2 + Math.round(3 * seg(p, 0.05, 0.7));
  const my = lerp(150, 330, smooth(seg(p, 0.1, 0.9)));
  return (
    <g>
      <rect x={30} y={48} width={540} height={340} rx={18} fill={PAPER} stroke={INK} strokeWidth={3} />
      <line x1={300} y1={48} x2={300} y2={388} stroke={INK} strokeWidth={2} opacity={0.25} />
      <rect x={30} y={48} width={540} height={52} rx={18} fill={INK} />
      <T x={52} y={84} s={24} w={900} fill={MINT} ls={1.5}>
        {L(lang, "SỔ CHUNG · AI CŨNG ĐỌC ĐƯỢC", "SHARED LEDGER · ANYONE CAN READ")}
      </T>
      {rows.map(([who, what, amt, me], i) => {
        const vis = i < Math.max(2, shown) ? 1 : 0.12;
        const y = 140 + i * 52;
        return (
          <g key={i} opacity={vis}>
            {me && <rect x={40} y={y - 32} width={520} height={46} rx={10} fill={MINT} />}
            <T x={52} y={y} s={24} w={me ? 900 : 700}>
              {who}
            </T>
            <T x={300} y={y} s={24} w={800} fill={what.startsWith("LONG") ? SAFE : RISK_D}>
              {what}
            </T>
            <T x={548} y={y} s={24} w={800} a="end">
              {amt}
            </T>
          </g>
        );
      })}
      <g transform={`translate(250 ${my})`} opacity={e * 0.9}>
        <circle r={34} fill={MINT} fillOpacity={0.12} stroke={INK} strokeWidth={5} />
        <line x1={24} y1={24} x2={52} y2={52} stroke={INK} strokeWidth={9} strokeLinecap="round" />
      </g>
    </g>
  );
}

function Board({ p, e, lang }: P) {
  const rows: [string, string][] =
    lang === "vi"
      ? [["THÁNG 11/2026", "$314 TỶ"], ["CẢ NĂM 2025", "$2.600 TỶ"]]
      : [["NOV 2026", "$314B"], ["ALL OF 2025", "$2.6T"]];
  const k = smooth(seg(p, 0.1, 0.7)) || 0.15 * e;
  return (
    <g>
      <FlapBoard rows={rows} e={e} x={20} y={20} w={560} cell={30} rowH={62} title={L(lang, "LỆNH KHỚP TRÊN HYPERLIQUID", "TRADES MATCHED ON HYPERLIQUID")} />
      <T x={30} y={240} s={24} w={800}>
        {L(lang, "Năm 2025, so với Coinbase", "2025, compared with Coinbase")}
      </T>
      {[
        ["Hyperliquid", 2.6, INK],
        ["Coinbase", 1.4, "#8aa9a0"],
      ].map(([n, v, c], i) => (
        <g key={i} transform={`translate(30 ${268 + i * 70})`}>
          <rect width={(Number(v) / 2.6) * 400 * k} height={44} rx={10} fill={String(c)} />
          <T x={12} y={31} s={24} w={900} fill={i ? INK : MINT} op={k > 0.25 ? 1 : 0}>
            {String(n)}
          </T>
          <T x={(Number(v) / 2.6) * 400 * k + 12} y={31} s={24} w={900}>
            {L(lang, `$${String(v).replace(".", ",")} nghìn tỷ`, `$${v}T`)}
          </T>
        </g>
      ))}
    </g>
  );
}

function Barrel({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-11} y={-15} width={22} height={30} rx={5} fill={INK} />
      <line x1={-11} x2={11} y1={-5} y2={-5} stroke={MINT} strokeWidth={2.5} />
      <line x1={-11} x2={11} y1={5} y2={5} stroke={MINT} strokeWidth={2.5} />
    </g>
  );
}

function Oil({ p, e, lang }: P) {
  const days = lang === "vi" ? ["T2", "T3", "T4", "T5", "T6", "T7", "CN"] : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const cw = 80;
  const x0 = 20;
  const cx = x0 + clamp(p) * cw * 7;
  const onWeekend = cx > x0 + cw * 5;
  return (
    <g>
      {days.map((d, i) => (
        <T key={d} x={x0 + i * cw + cw / 2} y={44} s={24} w={800} a="middle" op={0.8}>
          {d}
        </T>
      ))}
      <T x={x0} y={92} s={24} w={800}>
        {L(lang, "Sàn dầu truyền thống", "Traditional oil market")}
      </T>
      {days.map((_, i) => (
        <rect key={i} x={x0 + i * cw + 3} y={104} width={cw - 6} height={62} rx={10} fill={i < 5 ? "#8fd4bd" : "#d9d3c7"} opacity={e} />
      ))}
      <g transform={`translate(${x0 + cw * 5 + 3} 104)`}>
        <rect width={cw * 2 - 6} height={62} rx={10} fill="#cfc8bb" />
        <T x={cw - 3} y={40} s={24} w={900} a="middle" fill={RISK_D}>
          {L(lang, "ĐÓNG 49h", "SHUT 49h")}
        </T>
      </g>
      <T x={x0} y={222} s={24} w={900}>
        Hyperliquid · 24/7
      </T>
      {days.map((_, i) => {
        const pulse = i >= 5 && onWeekend ? 1 : 0.85;
        return (
          <g key={i} opacity={e * pulse}>
            <rect x={x0 + i * cw + 3} y={234} width={cw - 6} height={62} rx={10} fill={MINT} stroke={INK} strokeWidth={i >= 5 && onWeekend ? 3 : 0} />
            <Barrel x={x0 + i * cw + cw / 2 - 12} y={265} s={0.95} />
            <rect x={x0 + i * cw + cw / 2 + 4} y={259} width={20} height={13} rx={2} fill={AMBER} stroke={INK} strokeWidth={1.5} />
          </g>
        );
      })}
      <line x1={cx} x2={cx} y1={60} y2={312} stroke={INK} strokeWidth={4} />
      <circle cx={cx} cy={60} r={8} fill={INK} />
      <g opacity={onWeekend ? 1 : 0.35}>
        <Pill x={300} y={378} text={L(lang, "Cuối tuần: chỉ còn giá ở đây", "Weekend: only price is here")} s={24} />
      </g>
    </g>
  );
}

function Whale({ p, e, lang, reduced, active }: P) {
  const t = useClock(active, reduced, 24);
  const rows: [string, string][] = lang === "vi" ? [["JAMES WYNN", "BTC ↑"], ["SỐ TIỀN CƯỢC", "$1,1 TỶ"], ["VAY THÊM", "40X"]] : [["JAMES WYNN", "BTC ↑"], ["BET SIZE", "$1.1B"], ["BORROWED", "40X"]];
  const bob = Math.sin(t * 1.4) * 5;
  const beams = smooth(seg(p, 0.05, 0.6));
  return (
    <g>
      <FlapBoard rows={rows} e={e} x={20} y={14} w={560} cell={30} rowH={56} title={L(lang, "BẢNG CÔNG KHAI · 5/2025", "PUBLIC BOARD · MAY 2025")} hi={0} />
      {[90, 190, 300, 410, 510].map((x, i) => (
        <path key={i} d={`M${x} 392 L${300 - 60} ${340 + bob} L${300 + 60} ${340 + bob}Z`} fill={MINT} opacity={0.18 * beams} />
      ))}
      <g transform={`translate(300 ${342 + bob})`}>
        <path d="M-92 0 C-80 -40 40 -46 84 -12 C96 -4 104 -10 116 -26 C118 -6 112 8 100 14 C112 22 118 34 116 48 C104 34 96 28 84 34 C40 52 -80 44 -92 0Z" fill={INK} />
        <circle cx={-56} cy={-6} r={5} fill={MINT} />
        <path d="M-80 14 Q-40 26 20 18" stroke={MINT} strokeWidth={3} fill="none" opacity={0.6} />
      </g>
      {[90, 190, 410, 510].map((x, i) => (
        <circle key={i} cx={x} cy={398} r={9} fill={INK} opacity={0.4 + beams * 0.6} />
      ))}
      <g opacity={seg(p, 0.55, 0.8)}>
        <Pill x={300} y={282} text={L(lang, "Cả thế giới đang xem", "The whole world is watching")} bg={RISK_D} fg="#fff" s={24} />
      </g>
    </g>
  );
}

function Cliff({ p, e, lang }: P) {
  const crack = seg(p, 0.05, 0.4);
  const fall = smooth(seg(p, 0.4, 0.85));
  const dep = Math.round(lerp(100, 0, seg(p, 0.35, 0.8)));
  return (
    <g>
      <defs>
        <Hatch id="hz-cliff" />
      </defs>
      <rect x={380} y={250} width={220} height={170} fill="url(#hz-cliff)" />
      <path d="M0 250 L380 250 L372 290 L384 330 L370 420 L0 420Z" fill={SAND} stroke={INK} strokeWidth={3} />
      <path d={`M300 250 L${lerp(300, 320, crack)} ${lerp(250, 275, crack)} L${lerp(300, 306, crack)} ${lerp(250, 300, crack)}`} stroke={INK} strokeWidth={3} fill="none" opacity={crack} />
      {/* broken edge chunk */}
      <g transform={`translate(${fall * 30} ${fall * 160}) rotate(${fall * 25} 380 260)`}>
        <path d="M340 250 L392 250 L386 272 L346 268Z" fill={SAND} stroke={INK} strokeWidth={3} />
        <rect x={355} y={225} width={18} height={26} rx={4} fill={AMBER} stroke={INK} strokeWidth={2} />
        <Coin x={364} y={214} r={11} label="$" />
      </g>
      <Person x={300} y={250} s={1.35} pack={null} />
      <path d={`M310 216 L${330 + fall * 10} ${222 + fall * 40}`} stroke={AMBER} strokeWidth={4} />
      <g transform="translate(30 40)">
        <rect width={270} height={86} rx={16} fill={dep > 0 ? PAPER : RISK_D} stroke={INK} strokeWidth={3} />
        <T x={18} y={34} s={24} w={700} fill={dep > 0 ? INK : "#fff"}>
          {L(lang, "Tiền cọc của Vy", "Vy's deposit")}
        </T>
        <T x={18} y={70} s={32} w={900} fill={dep > 0 ? INK : "#fff"}>
          {dep} USDC
        </T>
      </g>
      <g opacity={seg(p, 0.72, 0.9)} transform="rotate(-8 470 120)">
        <rect x={360} y={88} width={220} height={58} rx={10} fill="none" stroke={RISK_D} strokeWidth={5} />
        <T x={470} y={128} s={28} w={900} a="middle" fill={RISK_D}>
          {L(lang, "THANH LÝ", "LIQUIDATED")}
        </T>
      </g>
      <T x={30} y={400} s={24} w={700} op={0.8 * e}>
        {L(lang, "Sàn đóng lệnh ngay, không chờ", "Closed at once, no waiting")}
      </T>
    </g>
  );
}

function Team({ p, e, lang, reduced, active }: P) {
  const t = useClock(active, reduced, 20);
  const stamp = seg(p, 0.35, 0.6);
  const flick = 1 + Math.sin(t * 9) * 0.08;
  return (
    <g>
      <Mountains y={250} op={0.6} />
      <ellipse cx={210} cy={330} rx={190} ry={44} fill={MOSS} opacity={0.08} />
      {/* campfire */}
      <g transform={`translate(210 318) scale(1 ${flick})`}>
        <path d="M-20 0 Q-24 -30 0 -52 Q22 -30 20 0Z" fill={AMBER} />
        <path d="M-10 0 Q-12 -18 0 -30 Q12 -18 10 0Z" fill={RISK} />
      </g>
      <path d="M180 326 L240 314 M182 314 L240 326" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      {Array.from({ length: 11 }, (_, i) => {
        const a = Math.PI * (0.05 + (i / 10) * 0.9);
        const x = 210 - Math.cos(a) * 170;
        const y = 330 - Math.sin(a) * 80;
        return <Person key={i} x={x} y={y} s={0.82} scarf={i === 5 ? AMBER : MINT} pack={null} />;
      })}
      <T x={210} y={402} s={24} w={900} a="middle" op={e}>
        {L(lang, "11 người · 0 đồng gọi vốn", "11 people · $0 raised")}
      </T>
      {/* VC bag */}
      <g transform={`translate(490 ${150 - (1 - e) * 40})`}>
        <path d="M-56 -30 Q-70 60 0 64 Q70 60 56 -30 Q34 -48 0 -48 Q-34 -48 -56 -30Z" fill="#c8c2b4" stroke={INK} strokeWidth={3} />
        <path d="M-18 -54 L0 -40 L18 -54" stroke={INK} strokeWidth={4} fill="none" />
        <T x={0} y={14} s={24} w={900} a="middle">
          VC
        </T>
        <T x={0} y={42} s={24} w={900} a="middle">
          {L(lang, "$1 tỷ", "$1B")}
        </T>
        <g opacity={stamp} transform={`rotate(-14) scale(${lerp(1.6, 1, stamp)})`}>
          <rect x={-82} y={-20} width={164} height={50} rx={8} fill="none" stroke={RISK_D} strokeWidth={5} />
          <T x={0} y={16} s={25} w={900} a="middle" fill={RISK_D}>
            {L(lang, "TỪ CHỐI", "DECLINED")}
          </T>
        </g>
      </g>
    </g>
  );
}

function Validators({ p, e, lang }: P) {
  const stage = p < 0.33 ? 0 : p < 0.66 ? 1 : 2;
  const lit = [4, 16, 27][stage];
  const share = [100, 81, 49][stage];
  const years = lang === "vi" ? ["Cuối 2024", "Đầu 2025", "Giữa 2026"] : ["Late 2024", "Early 2025", "Mid 2026"];
  return (
    <g>
      {years.map((y, i) => (
        <g key={i} transform={`translate(${30 + i * 190} 24)`}>
          <rect width={176} height={42} rx={21} fill={i === stage ? INK : PAPER} stroke={INK} strokeWidth={2.5} />
          <T x={88} y={29} s={24} w={900} a="middle" fill={i === stage ? MINT : INK}>
            {y}
          </T>
        </g>
      ))}
      {Array.from({ length: 27 }, (_, i) => {
        const r = Math.floor(i / 9);
        const c = i % 9;
        const x = 66 + c * 58;
        const y = 120 + r * 70;
        const on = i < lit;
        const fdn = i < 5 || (stage === 0 && i < 4);
        return (
          <g key={i} opacity={on ? e : 0.25}>
            <rect x={x - 20} y={y - 20} width={40} height={44} rx={10} fill={on ? (fdn ? INK : MINT) : PAPER} stroke={INK} strokeWidth={2.5} />
            {on && <circle cx={x} cy={y + 2} r={7} fill={fdn ? MINT : INK} />}
          </g>
        );
      })}
      <T x={30} y={330} s={24} w={800}>
        {L(lang, `${lit} máy · phiếu của Foundation`, `${lit} machines · Foundation's vote`)}
      </T>
      <rect x={30} y={346} width={540} height={42} rx={12} fill={PAPER} stroke={INK} strokeWidth={2.5} />
      <rect x={30} y={346} width={(540 * share) / 100} height={42} rx={12} fill={INK} style={{ transition: "width .6s" }} />
      <T x={30 + Math.max(60, (540 * share) / 100) - 14} y={376} s={24} w={900} a="end" fill={MINT}>
        {stage === 1 ? ">81%" : `${share === 49 ? "≈49" : share}%`}
      </T>
    </g>
  );
}

function Net({ p, e, lang }: P) {
  const k = seg(p, 0.2, 0.7);
  const fy = lerp(130, 300, smooth(Math.min(1, k * 1.25)));
  const sag = 22 + Math.sin(clamp(k * 1.25 - 0.8) * Math.PI * 2) * 12 * (k > 0.8 ? 1 : 0);
  const nx0 = 170;
  const nx1 = 560;
  const ny = 300;
  return (
    <g>
      <path d="M0 140 L210 140 L200 180 L215 240 L196 420 L0 420Z" fill={SAND} stroke={INK} strokeWidth={3} />
      <line x1={nx0} y1={ny - 40} x2={nx0} y2={ny + 60} stroke={INK} strokeWidth={6} />
      <line x1={nx1} y1={ny - 40} x2={nx1} y2={ny + 60} stroke={INK} strokeWidth={6} />
      {Array.from({ length: 4 }, (_, r) => (
        <path key={r} d={`M${nx0} ${ny - 30 + r * 14} Q${(nx0 + nx1) / 2} ${ny + sag + r * 14} ${nx1} ${ny - 30 + r * 14}`} fill="none" stroke={MOSS} strokeWidth={2.5} opacity={0.8} />
      ))}
      {Array.from({ length: 9 }, (_, c) => {
        const x = lerp(nx0 + 30, nx1 - 30, c / 8);
        const mid = Math.sin((c / 8) * Math.PI);
        return <line key={c} x1={x} y1={ny - 28 + mid * sag * 0.9} x2={x} y2={ny + 14 + mid * sag} stroke={MOSS} strokeWidth={2} opacity={0.7} />;
      })}
      <Pill x={365} y={ny + 96} text="HLP" s={26} />
      <Person x={lerp(220, 340, smooth(k))} y={fy} s={1.1} c={k > 0.05 ? RISK_D : INK} />
      {/* depositors */}
      {[440, 500].map((x, i) => (
        <g key={i}>
          <Person x={x} y={190} s={0.9} pack={null} scarf={i ? AMBER : MINT} />
          <Coin x={x + 4} y={lerp(140, 270, (p * 1.6 + i * 0.4) % 1)} r={10} label="$" />
        </g>
      ))}
      <T x={30} y={60} s={24} w={800} op={e}>
        {L(lang, "Ai cũng gửi tiền vào lưới được", "Anyone can put money into the net")}
      </T>
      <g opacity={seg(p, 0.7, 0.9)}>
        <Pill x={330} y={110} text={L(lang, "≈ +137 triệu USD lãi cộng dồn", "≈ +$137M total profit")} bg={SAFE} fg="#fff" s={24} />
      </g>
    </g>
  );
}

function Origin({ p, e, lang }: P) {
  const route: [number, number][] = [[20, 360], [130, 320], [240, 300], [340, 240], [450, 190], [580, 110]];
  const flags = [
    { k: 0.12, y: "2020", t: "Chameleon", c: AMBER },
    { k: 0.3, y: L(lang, "11/2022", "Nov 2022"), t: L(lang, "FTX sập", "FTX falls"), c: RISK },
    { k: 0.5, y: L(lang, "2/2023", "Feb 2023"), t: L(lang, "chạy thử", "trial"), c: MINT },
    { k: 0.68, y: L(lang, "8/2023", "Aug 2023"), t: L(lang, "mở cửa", "opens"), c: SAFE },
    { k: 0.88, y: L(lang, "2/2025", "Feb 2025"), t: "HyperEVM", c: INK },
  ];
  const k = seg(p, 0.02, 0.95);
  const [vx, vy] = along(route, Math.max(0.04, k));
  return (
    <g>
      <Mountains y={280} op={0.6} />
      <path d={`${path(route)} L600 420 L0 420Z`} fill={SAND} />
      <path d={path(route)} fill="none" stroke={INK} strokeWidth={4} />
      {flags.map((f, i) => {
        const [x, y] = along(route, f.k);
        const on = k + 0.04 >= f.k || (e >= 1 && i === 0);
        const up = i % 2 === 0;
        return (
          <g key={i} opacity={on ? 1 : 0.18}>
            <Flag x={x} y={y} c={f.c} />
            <T x={x} y={up ? y - 74 : y + 34} s={24} w={900} a="middle">
              {f.y}
            </T>
            <T x={x} y={up ? y - 98 : y + 58} s={24} w={700} a="middle">
              {f.t}
            </T>
          </g>
        );
      })}
      <Person x={vx} y={vy} s={0.95} />
    </g>
  );
}

function Airdrop({ p, e, lang, reduced, active }: P) {
  const t = useClock(active, reduced, 30);
  const lit = seg(p, 0.05, 0.85);
  const cols = 24;
  const rows = 7;
  return (
    <g>
      {Array.from({ length: 14 }, (_, i) => {
        const sp = 70 + (i % 5) * 18;
        const y = reduced ? 60 + (i % 4) * 40 : ((t * sp + i * 53) % 260) - 20;
        const x = 30 + ((i * 97) % 540);
        return <Coin key={i} x={x} y={y + 20} r={13} />;
      })}
      {Array.from({ length: cols * rows }, (_, i) => {
        const c = i % cols;
        const r = Math.floor(i / cols);
        const on = i / (cols * rows) < lit;
        return <circle key={i} cx={30 + c * 23.5} cy={292 + r * 17} r={6.5} fill={on ? INK : "#b9c9c3"} />;
      })}
      <Pill x={300} y={262} text={L(lang, "≈ 31% tổng HYPE → 94.000 ví", "≈ 31% of all HYPE → 94,000 wallets")} s={24} op={e} />
      <T x={570} y={52} s={24} w={800} a="end" op={e}>
        29/11/2024
      </T>
    </g>
  );
}

function Crash({ p, e, lang, reduced, active }: P) {
  const t = useClock(active, reduced, 30);
  const rows: [string, string][] = lang === "vi" ? [["THANH LÝ 10/10", "$10 TỶ+"]] : [["CLOSED 10 OCT", "$10B+"]];
  const k = seg(p, 0.05, 0.6);
  const price: [number, number][] = [[20, 140], [120, 150], [200, 146], [260, 170], [290, 260], [330, 300], [380, 290], [580, 300]];
  const sag = lerp(10, 48, seg(p, 0.3, 0.8));
  return (
    <g>
      <FlapBoard rows={rows} e={e} x={20} y={8} w={560} cell={30} rowH={60} />
      <path d={path(price)} fill="none" stroke={INK} strokeWidth={3} opacity={0.15} />
      <path d={path(partial(price, k))} fill="none" stroke={RISK_D} strokeWidth={5} strokeLinejoin="round" />
      {Array.from({ length: 12 }, (_, i) => {
        const x = 240 + ((i * 41) % 300);
        const y = reduced ? 220 + (i % 4) * 20 : 150 + ((t * (60 + (i % 4) * 15) + i * 37) % 180);
        return <circle key={i} cx={x} cy={y} r={6} fill={RISK_D} opacity={k * 0.85} />;
      })}
      {Array.from({ length: 3 }, (_, r) => (
        <path key={r} d={`M150 ${352 + r * 12} Q370 ${352 + sag + r * 12} 590 ${352 + r * 12}`} fill="none" stroke={MOSS} strokeWidth={2.5} />
      ))}
      <T x={20} y={380} s={24} w={900}>
        HLP
      </T>
      <g opacity={seg(p, 0.55, 0.8)}>
        <Pill x={390} y={140} text={L(lang, "6.300+ ví bị đóng lệnh", "6,300+ wallets closed out")} bg={RISK_D} fg="#fff" s={24} />
      </g>
    </g>
  );
}

function Jelly({ p, e, lang }: P) {
  const pump = smooth(seg(p, 0.05, 0.45));
  const press = smooth(seg(p, 0.5, 0.75));
  const top = lerp(320, 90, pump);
  const yEnd = lerp(top, 300, press);
  const tear = seg(p, 0.2, 0.5);
  return (
    <g>
      {/* jar */}
      <g transform="translate(70 230)" opacity={e}>
        <rect x={-46} y={-10} width={92} height={86} rx={14} fill="#f6a5c0" stroke={INK} strokeWidth={3} />
        <rect x={-50} y={-24} width={100} height={20} rx={6} fill={INK} />
        <T x={0} y={44} s={24} w={900} a="middle">
          JELLY
        </T>
      </g>
      <path d={`M140 320 L260 316 L330 ${lerp(320, top + 30, pump)} L390 ${top} L430 ${yEnd} L580 ${yEnd}`} fill="none" stroke={RISK_D} strokeWidth={5} strokeLinejoin="round" />
      <T x={400} y={Math.max(60, top - 16)} s={24} w={900} a="middle" fill={RISK_D} op={pump}>
        {L(lang, "+429% trong 1 giờ", "+429% in an hour")}
      </T>
      {/* hand pressing the price */}
      <g transform={`translate(470 ${lerp(-60, yEnd - 70, press)})`} opacity={press > 0.01 ? 1 : 0}>
        <rect x={-18} y={-90} width={36} height={90} rx={10} fill={INK} />
        <rect x={-46} y={-10} width={92} height={40} rx={14} fill={INK} />
        <T x={0} y={16} s={24} w={900} a="middle" fill={MINT}>
          {L(lang, "phiếu", "vote")}
        </T>
      </g>
      {/* net tearing */}
      <path d={`M140 380 Q250 ${396 + tear * 10} 300 384`} fill="none" stroke={MOSS} strokeWidth={3} />
      <path d={`M${310 + tear * 14} 384 Q450 ${400 + tear * 8} 580 380`} fill="none" stroke={MOSS} strokeWidth={3} />
      <T x={140} y={412} s={24} w={800} fill={RISK_D} op={tear}>
        {L(lang, "Quỹ HLP lỗ tạm ≈ 12 triệu USD", "HLP down ≈ $12M on paper")}
      </T>
      <g opacity={seg(p, 0.75, 0.92)} transform="rotate(-8 300 90)">
        <rect x={170} y={52} width={260} height={56} rx={10} fill={PAPER} stroke={RISK_D} strokeWidth={5} />
        <T x={300} y={90} s={25} w={900} a="middle" fill={RISK_D}>
          {L(lang, "GỠ KHỎI SÀN", "DELISTED")}
        </T>
      </g>
    </g>
  );
}

function Hazards({ p, e, lang }: P) {
  const cards = [
    { t: [L(lang, "Tin tặc", "Hackers"), L(lang, "12/2024:", "Dec 2024:"), L(lang, "chỉ 4 máy", "4 machines")], icon: "hack" },
    { t: [L(lang, "Cây cầu", "The bridge"), L(lang, "giữ tiền", "holds the"), L(lang, "nạp vào sàn", "deposits")], icon: "bridge" },
    { t: [L(lang, "Trang giả", "Fake sites"), L(lang, "nhắm vào", "aimed at"), L(lang, "người mới", "newcomers")], icon: "law" },
  ];
  return (
    <g>
      {cards.map((c, i) => {
        const on = seg(p + (e >= 1 ? 0.12 : 0), i * 0.25, i * 0.25 + 0.2);
        const x = 10 + i * 196;
        return (
          <g key={i} opacity={Math.max(0.15, on)} transform={`translate(${x} ${30 + (1 - on) * 24})`}>
            <rect width={188} height={336} rx={20} fill={PAPER} stroke={INK} strokeWidth={3} />
            <g transform="translate(94 112)">
              {c.icon === "hack" && (
                <g>
                  <path d="M-48 52 Q-50 -10 0 -46 Q50 -10 48 52Z" fill={INK} />
                  <ellipse cx={0} cy={4} rx={24} ry={28} fill="#2d4f49" />
                  <rect x={-18} y={-2} width={14} height={6} rx={3} fill={MINT} />
                  <rect x={4} y={-2} width={14} height={6} rx={3} fill={MINT} />
                </g>
              )}
              {c.icon === "bridge" && (
                <g>
                  <path d="M-70 40 Q0 -60 70 40" fill="none" stroke={INK} strokeWidth={8} />
                  <line x1={-70} y1={40} x2={70} y2={40} stroke={INK} strokeWidth={6} />
                  <path d="M-4 -12 L6 4 L-6 14 L4 30" stroke={RISK_D} strokeWidth={4} fill="none" />
                  <Coin x={-34} y={20} r={11} label="$" />
                  <Coin x={34} y={20} r={11} label="$" />
                </g>
              )}
              {c.icon === "law" && (
                <g>
                  <rect x={-74} y={-26} width={148} height={40} rx={20} fill={PAPER} stroke={RISK_D} strokeWidth={4} />
                  <path d="M-58 -14 l16 16 M-42 -14 l-16 16" stroke={RISK_D} strokeWidth={4} strokeLinecap="round" />
                  <rect x={-30} y={-10} width={88} height={8} rx={4} fill={INK} opacity={0.3} />
                  <line x1={30} y1={-70} x2={30} y2={30} stroke={INK} strokeWidth={2.5} />
                  <path d="M30 30 v18 q0 14 -14 14 q-12 0 -12 -12" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
                </g>
              )}
            </g>
            <T x={94} y={222} s={26} w={900} a="middle">
              {c.t[0]}
            </T>
            <T x={94} y={262} s={24} w={600} a="middle">
              {c.t[1]}
            </T>
            <T x={94} y={294} s={24} w={600} a="middle">
              {c.t[2]}
            </T>
          </g>
        );
      })}
      <T x={300} y={404} s={24} w={800} a="middle" fill={RISK_D} op={e}>
        {L(lang, "Không ai bảo hiểm tiền của bạn", "Nobody insures your money")}
      </T>
    </g>
  );
}

function Token({ p, e, lang, reduced, active }: P) {
  const t = useClock(active, reduced, 30);
  const rows = [
    { t: L(lang, "Khoá HYPE", "Lock HYPE"), u: L(lang, "→ nhận thưởng", "→ earn rewards"), c: MINT },
    { t: L(lang, "Khoá nhiều hơn", "Lock more"), u: L(lang, "→ phí giảm tới 40%", "→ up to 40% off fees"), c: MINT },
    { t: L(lang, "Khoá 500.000", "Lock 500,000"), u: L(lang, "→ mở chợ riêng", "→ open a market"), c: AMBER },
  ];
  const spin = Math.cos(t * 0.9);
  return (
    <g>
      <g transform={`translate(140 190) scale(${0.35 + 0.65 * Math.abs(spin)} 1)`}>
        <circle r={100} fill={MINT} stroke={INK} strokeWidth={6} />
        <circle r={84} fill="none" stroke={INK} strokeWidth={2} opacity={0.4} />
        <path d={LOGO_PATH} transform="scale(1.15) translate(-50 -38)" fill={INK} />
      </g>
      <T x={140} y={340} s={24} w={900} a="middle" op={e}>
        {L(lang, "Tối đa 1 tỷ HYPE", "Max 1 billion HYPE")}
      </T>
      {rows.map((r, i) => {
        const on = Math.max(0.15, seg(p + (e >= 1 ? 0.1 : 0), i * 0.22, i * 0.22 + 0.2));
        const y = 92 + i * 104;
        return (
          <g key={i} opacity={on}>
            <line x1={244} y1={190} x2={276} y2={y - 8} stroke={INK} strokeWidth={3} strokeDasharray="5 7" />
            <circle cx={292} cy={y - 8} r={18} fill={r.c} stroke={INK} strokeWidth={3} />
            <T x={292} y={y} s={22} w={900} a="middle">
              {i + 1}
            </T>
            <T x={322} y={y} s={24} w={900}>
              {r.t}
            </T>
            <T x={322} y={y + 32} s={24} w={600}>
              {r.u}
            </T>
          </g>
        );
      })}
    </g>
  );
}

function Burn({ p, e, lang, reduced, active }: P) {
  const t = useClock(active, reduced, 30);
  const route: [number, number][] = [[70, 150], [70, 210], [230, 210], [380, 210], [380, 290], [485, 290]];
  return (
    <g>
      <T x={300} y={52} s={30} w={900} a="middle">
        {L(lang, "Phí → mua HYPE → huỷ", "Fees → buy HYPE → destroy")}
      </T>
      {/* funnel */}
      <path d="M20 90 H120 L86 150 H54Z" fill={SAND} stroke={INK} strokeWidth={3} />
      <T x={70} y={124} s={24} w={900} a="middle">
        {L(lang, "PHÍ", "FEES")}
      </T>
      <path d={path(route)} fill="none" stroke={INK} strokeWidth={10} strokeLinejoin="round" opacity={0.15} />
      {/* machine */}
      <g transform="translate(230 210)">
        <rect x={-74} y={-60} width={148} height={120} rx={18} fill={INK} />
        <g transform={`rotate(${t * 60})`}>
          {Array.from({ length: 8 }, (_, i) => (
            <rect key={i} x={-6} y={-36} width={12} height={14} fill={MINT} transform={`rotate(${i * 45})`} />
          ))}
          <circle r={24} fill={MINT} />
          <circle r={9} fill={INK} />
        </g>
        <T x={0} y={88} s={24} w={800} a="middle">
          {L(lang, "quỹ tự động", "automatic fund")}
        </T>
      </g>
      {/* furnace */}
      <g transform="translate(505 300)">
        <path d="M-54 60 V-20 Q0 -60 54 -20 V60Z" fill="#5b4a3a" stroke={INK} strokeWidth={3} />
        <rect x={-30} y={4} width={60} height={46} rx={10} fill={INK} />
        <path d={`M-20 48 Q-26 ${18 - Math.sin(t * 8) * 6} -6 ${4 - Math.cos(t * 7) * 6} Q0 24 6 6 Q26 22 20 48Z`} fill={AMBER} />
        <path d="M-10 48 Q-10 30 0 20 Q10 30 10 48Z" fill={RISK} />
        <T x={0} y={92} s={24} w={800} a="middle">
          {L(lang, "huỷ vĩnh viễn", "gone for good")}
        </T>
      </g>
      {Array.from({ length: 6 }, (_, i) => {
        const k = reduced ? i / 6 : (t * 0.22 + i / 6) % 1;
        const [x, y] = along(route, k);
        return <Coin key={i} x={x} y={y} r={13} label={k < 0.45 ? "$" : undefined} />;
      })}
      <g opacity={Math.max(e * 0.4, seg(p, 0.2, 0.5))}>
        <Pill x={230} y={360} text="97–99%" s={30} />
      </g>
    </g>
  );
}

function Price({ e, lang }: P) {
  const rows: [string, string][] =
    lang === "vi"
      ? [["GIÁ 4/12/2026", "$61,58"], ["TỔNG GIÁ TRỊ", "$14,6 TỶ"], ["QUỸ ETF Ở MỸ", "BHYP"], ["MỞ KHOÁ/THÁNG", "≈1%"]]
      : [["PRICE 4 DEC 2026", "$61.58"], ["MARKET VALUE", "$14.6B"], ["US ETF", "BHYP"], ["UNLOCK/MONTH", "≈1%"]];
  return (
    <g>
      <FlapBoard rows={rows} e={e} x={20} y={14} w={560} cell={32} rowH={74} title="HYPE" />
      <T x={300} y={392} s={24} w={800} a="middle" op={e * 0.85}>
        {L(lang, "Ảnh chụp một ngày, không phải dự đoán", "A one-day snapshot, not a forecast")}
      </T>
    </g>
  );
}

function Plus({ p, e, lang }: P) {
  const route: [number, number][] = [[20, 380], [150, 330], [270, 270], [390, 200], [500, 130], [580, 80]];
  const items = [L(lang, "Phí thấp", "Low fees"), "24/7", L(lang, "Minh bạch", "Transparent"), L(lang, "Không VC", "No VC")];
  return (
    <g>
      <Mountains y={260} op={0.6} />
      <path d={`${path(route)} L600 420 L0 420Z`} fill={PAPER} />
      <path d={path(route)} fill="none" stroke={INK} strokeWidth={4} />
      {items.map((it, i) => {
        const [x, y] = along(route, 0.18 + i * 0.2);
        const on = Math.max(0.15, seg(p + (e >= 1 ? 0.1 : 0), i * 0.2, i * 0.2 + 0.18));
        return <Flag key={i} x={x} y={y} c={SAFE} label={it} op={on} s={24} />;
      })}
      <Person x={565} y={86} s={1.05} wave={1} />
    </g>
  );
}

function Minus({ p, e, lang }: P) {
  const items = [L(lang, "Vay nhiều", "Big loans"), L(lang, "27 máy", "27 machines"), L(lang, "Từng sửa giá", "Price reset"), L(lang, "Cắt lệnh", "Winners cut")];
  return (
    <g>
      <defs>
        <Hatch id="hz-minus" />
      </defs>
      <path d="M0 300 L330 300 L322 340 L336 420 L0 420Z" fill={SAND} stroke={INK} strokeWidth={3} />
      <rect x={340} y={300} width={260} height={120} fill="url(#hz-minus)" />
      {items.map((it, i) => {
        const x = 80 + (i % 2) * 260;
        const y = 70 + Math.floor(i / 2) * 120;
        const on = Math.max(0.15, seg(p + (e >= 1 ? 0.1 : 0), i * 0.2, i * 0.2 + 0.18));
        return (
          <g key={i} opacity={on} transform={`translate(${x} ${y})`}>
            <path d="M0 -34 L34 26 H-34Z" fill={AMBER} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
            <T x={0} y={18} s={28} w={900} a="middle">
              !
            </T>
            <T x={48} y={6} s={24} w={900}>
              {it}
            </T>
          </g>
        );
      })}
      <Person x={300} y={300} s={1.2} />
    </g>
  );
}

function Summit({ p, e, lang }: P) {
  const k = smooth(seg(p, 0.1, 0.8));
  const cliff = lerp(500, 360, k);
  return (
    <g>
      <defs>
        <Hatch id="hz-sum" />
      </defs>
      <Mountains y={240} op={0.7} />
      <path d={`M0 260 L${cliff} 260 L${cliff - 8} 300 L${cliff + 6} 420 L0 420Z`} fill={SAND} stroke={INK} strokeWidth={3} />
      <rect x={cliff + 6} y={260} width={W - cliff} height={160} fill="url(#hz-sum)" />
      {Array.from({ length: 3 }, (_, r) => (
        <path key={r} d={`M${cliff + 20} ${360 + r * 12} Q${(cliff + 600) / 2} ${384 + r * 12} 600 ${360 + r * 12}`} fill="none" stroke={MOSS} strokeWidth={2.5} />
      ))}
      <circle cx={60} cy={252} r={7} fill={INK} />
      <path d={`M60 252 Q 180 ${272} 296 232`} fill="none" stroke={AMBER} strokeWidth={4} />
      <Person x={300} y={260} s={1.4} />
      <Flag x={150} y={260} c={MINT} />
      <T x={300} y={70} s={32} w={900} a="middle" op={e}>
        {L(lang, "Dây càng ngắn,", "The shorter the rope,")}
      </T>
      <T x={300} y={112} s={32} w={900} a="middle" fill={RISK_D} op={Math.max(e * 0.3, k)}>
        {L(lang, "vực càng gần.", "the closer the cliff.")}
      </T>
    </g>
  );
}

const MAP: Record<SceneKey, (p: P) => ReactNode> = {
  twofloors: TwoFloors,
  rope: Rope,
  ledger: Ledger,
  board: Board,
  oil: Oil,
  whale: Whale,
  custody: Custody,
  scale: Scale,
  crisis: Crisis,
  team: Team,
  validators: Validators,
  net: Net,
  origin: Origin,
  airdrop: Airdrop,
  crash: Crash,
  cliff: Cliff,
  jelly: Jelly,
  hazards: Hazards,
  token: Token,
  burn: Burn,
  price: Price,
  plus: Plus,
  minus: Minus,
  summit: Summit,
};

export default function Scene({ k, ...rest }: P & { k: SceneKey }) {
  const C = MAP[k];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet" role="img" aria-hidden>
      <C {...rest} />
    </svg>
  );
}
