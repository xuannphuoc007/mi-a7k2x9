"use client";
/**
 * Drawings for every screen. One 600×420 picture per screen, all built from the same cutaway:
 * FTX's glass shopfront (left) with the customers' vault under the street, Alameda's grey office (right),
 * and the hidden pipe between them. Chapter 4–5 add the FTT tower.
 * q = 0 → 1 progress of the screen (entry + scroll). t = seconds, for gentle looping motion.
 * Text inside drawings is ≥ 22 units so it stays readable when the picture is scaled down on a phone.
 */
import { memo } from "react";
import type { SceneKey, Tone } from "@/data/story";
import type { Lang } from "@/lib/i18n";
import { asset } from "@/lib/asset";
import { useClock, seg, smooth, lerp, clamp } from "@/hooks/useTime";

const INK = "#0b2a33";
const TEAL = "#02a6c2";
const SKY = "#5fcade";
const PALE = "#d9f2f7";
const STEEL = "#9aa3ad";
const DSTEEL = "#5c6773";
const RED = "#c8321f";
const GOLD = "#e2a21b";
const GREEN = "#23874f";
const SOIL = "#c9b79a";
const PAPER = "#ffffff";
const USDT = "#26a17b";
const BTC = "#f7931a";

type P = { q: number; t: number; lang: Lang };
const L = (lang: Lang, vi: string, en: string) => (lang === "vi" ? vi : en);
const fmt = (n: number, lang: Lang, dec = 0) => n.toLocaleString(lang === "vi" ? "vi-VN" : "en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
const usd = (n: number, lang: Lang, unit: "B" | "M" | "" = "", dec = 0) =>
  lang === "vi" ? `${fmt(n, lang, dec)}${unit === "B" ? " tỷ $" : unit === "M" ? " tr $" : " $"}` : `$${fmt(n, lang, dec)}${unit}`;

/* ───────────── building blocks ───────────── */

function Label({ x, y, text, size = 24, color = INK, anchor = "middle", weight = 800, o = 1 }: { x: number; y: number; text: string; size?: number; color?: string; anchor?: "middle" | "start" | "end"; weight?: number; o?: number }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={color} opacity={o}>
      {text}
    </text>
  );
}

function Tag({ x, y, text, fill = PAPER, color = INK, size = 24, anchor = "middle", stroke = INK, w, o = 1 }: { x: number; y: number; text: string; fill?: string; color?: string; size?: number; anchor?: "middle" | "start" | "end"; stroke?: string; w?: number; o?: number }) {
  const width = w ?? text.length * size * 0.58 + size * 0.9;
  const x0 = anchor === "middle" ? x - width / 2 : anchor === "start" ? x : x - width;
  return (
    <g opacity={o}>
      <rect x={x0} y={y - size * 0.95} width={width} height={size * 1.4} rx={6} fill={fill} stroke={stroke} strokeWidth={3} />
      <text x={x0 + width / 2} y={y + size * 0.05} textAnchor="middle" fontSize={size} fontWeight={800} fill={color}>
        {text}
      </text>
    </g>
  );
}

function Arrow({ x1, y1, x2, y2, color = INK, w = 5, o = 1 }: { x1: number; y1: number; x2: number; y2: number; color?: string; w?: number; o?: number }) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = 15;
  return (
    <g opacity={o} stroke={color} strokeWidth={w} strokeLinecap="round" fill="none">
      <line x1={x1} y1={y1} x2={x2 - Math.cos(a) * 4} y2={y2 - Math.sin(a) * 4} />
      <path d={`M${x2 - Math.cos(a - 0.5) * h} ${y2 - Math.sin(a - 0.5) * h} L${x2} ${y2} L${x2 - Math.cos(a + 0.5) * h} ${y2 - Math.sin(a + 0.5) * h}`} strokeLinejoin="round" />
    </g>
  );
}

export function Coin({ x, y, r, kind, o = 1 }: { x: number; y: number; r: number; kind: "ftt" | "usdt" | "btc"; o?: number }) {
  if (kind === "ftt")
    return (
      <g opacity={o}>
        <circle cx={x} cy={y} r={r + 2} fill={INK} />
        <image href={asset("/ftt.png")} x={x - r} y={y - r} width={r * 2} height={r * 2} />
      </g>
    );
  return (
    <g opacity={o}>
      <circle cx={x} cy={y} r={r} fill={kind === "usdt" ? USDT : BTC} stroke={INK} strokeWidth={Math.max(2, r * 0.1)} />
      <text x={x} y={y + r * 0.37} textAnchor="middle" fontSize={r * 1.05} fontWeight={800} fill="#fff">
        {kind === "usdt" ? "₮" : "₿"}
      </text>
    </g>
  );
}

/** street level at y; soil below */
function Street({ y = 250 }: { y?: number }) {
  return (
    <g>
      <rect x={0} y={y} width={600} height={420 - y} fill={SOIL} opacity={0.45} />
      <rect x={0} y={y} width={600} height={10} fill={INK} opacity={0.85} />
      {[60, 180, 300, 420, 540].map((x) => (
        <rect key={x} x={x - 18} y={y + 4} width={36} height={3} fill="#fff" opacity={0.7} />
      ))}
    </g>
  );
}

/** FTX's glass shopfront. open: 0 = solid façade, 1 = façade lifted away (you see the empty room behind) */
function Shop({ x = 30, y = 80, w = 230, h = 170, open = 0, sign = true, door = "" }: { x?: number; y?: number; w?: number; h?: number; open?: number; sign?: boolean; door?: string }) {
  const lift = smooth(open) * (h + 30);
  return (
    <g>
      {/* room behind the façade */}
      <rect x={x} y={y} width={w} height={h} fill="#eaf6f8" stroke={INK} strokeWidth={4} />
      <rect x={x + 16} y={y + h - 46} width={w - 32} height={10} fill={DSTEEL} opacity={0.5} />
      {/* the façade */}
      <g transform={`translate(0 ${-lift})`} opacity={1 - smooth(open) * 0.85}>
        <rect x={x} y={y} width={w} height={h} fill={SKY} stroke={INK} strokeWidth={4} />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={x + 14 + i * ((w - 28) / 3)} y={y + 56} width={(w - 28) / 3 - 8} height={h - 70} fill="#c6eef5" stroke={INK} strokeWidth={2.5} />
        ))}
        <path d={`M${x + 20} ${y + 120} L${x + 60} ${y + 70}`} stroke="#fff" strokeWidth={5} opacity={0.7} />
        {sign && (
          <g>
            <rect x={x + 18} y={y + 10} width={w - 36} height={38} rx={4} fill="#fff" stroke={INK} strokeWidth={3} />
            <image href={asset("/ftx-logo.png")} x={x + w / 2 - 50} y={y + 14} width={100} height={32} />
          </g>
        )}
        {door && <Tag x={x + w / 2} y={y + h - 22} text={door} fill={RED} color="#fff" stroke={INK} size={18} />}
      </g>
    </g>
  );
}

/** Alameda's grey back office */
function Office({ x = 370, y = 120, w = 200, h = 130 }: { x?: number; y?: number; w?: number; h?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={STEEL} stroke={INK} strokeWidth={4} />
      {[0, 1, 2, 3].map((i) =>
        [0, 1].map((j) => <rect key={`${i}${j}`} x={x + 16 + i * ((w - 24) / 4)} y={y + 56 + j * 32} width={(w - 24) / 4 - 10} height={20} fill="#6f7a86" />)
      )}
      <rect x={x + 12} y={y + 8} width={w - 24} height={40} rx={4} fill="#ffffff" stroke={INK} strokeWidth={3} />
      <image href={asset("/alameda-mark.png")} x={x + 20} y={y + 12} width={32} height={32} />
      <text x={x + 58} y={y + 36} fontSize={22} fontWeight={800} fill={INK}>Alameda</text>
    </g>
  );
}

/** the customers' vault under FTX, with coins filling it to `level` */
function Vault({ x = 50, y = 280, w = 190, h = 110, level = 1, lock = false }: { x?: number; y?: number; w?: number; h?: number; level?: number; lock?: boolean }) {
  const rows = 4;
  const per = 6;
  const filled = Math.round(clamp(level) * rows * per);
  const coins: React.ReactNode[] = [];
  for (let i = 0; i < filled; i++) {
    const r = Math.floor(i / per);
    const c = i % per;
    coins.push(<Coin key={i} x={x + 22 + c * ((w - 44) / (per - 1))} y={y + h - 20 - r * 22} r={10} kind={i % 3 === 2 ? "btc" : "usdt"} />);
  }
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={6} fill="#efe7da" stroke={INK} strokeWidth={4} />
      {coins}
      <circle cx={x + w - 4} cy={y + 18} r={12} fill={lock ? GREEN : DSTEEL} stroke={INK} strokeWidth={3} />
    </g>
  );
}

/** the hidden pipe: from the vault's right side, under the street, up into Alameda. flow 0..1 how far the red has run */
function Pipe({ from = [240, 340], to = [470, 250], flow = 0, t = 0, o = 1 }: { from?: [number, number]; to?: [number, number]; flow?: number; t?: number; o?: number }) {
  const d = `M${from[0]} ${from[1]} H${to[0]} V${to[1]}`;
  const len = Math.abs(to[0] - from[0]) + Math.abs(to[1] - from[1]);
  return (
    <g opacity={o}>
      <path d={d} fill="none" stroke={INK} strokeWidth={22} strokeLinejoin="round" />
      <path d={d} fill="none" stroke="#8d96a0" strokeWidth={14} strokeLinejoin="round" />
      {flow > 0 && (
        <g>
          <path d={d} fill="none" stroke={RED} strokeWidth={10} strokeDasharray={`${len * flow} ${len}`} strokeLinejoin="round" />
          <path d={d} fill="none" stroke="#ffd0c7" strokeWidth={4} strokeDasharray="10 16" strokeDashoffset={-t * 40} opacity={flow > 0.98 ? 0.9 : 0} />
        </g>
      )}
    </g>
  );
}

/** the whole cutaway */
function Cutaway({ open = 0, flow = 0, level = 1, t = 0, pipe = 1, door = "" }: { open?: number; flow?: number; level?: number; t?: number; pipe?: number; door?: string }) {
  return (
    <g>
      <Street />
      <Pipe flow={flow} t={t} o={pipe} />
      <Vault level={level} />
      <Shop open={open} door={door} />
      <Office />
    </g>
  );
}

/** chị Hà: a simple figure with a phone */
function Ha({ x, y, s = 1, sad = 0 }: { x: number; y: number; s?: number; sad?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-26 70 Q-26 20 0 20 Q26 20 26 70 Z" fill="#e86f5a" stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={0} r={20} fill="#f3c9a8" stroke={INK} strokeWidth={4} />
      <path d="M-20 -4 Q-18 -24 0 -24 Q18 -24 20 -4 Q12 -14 0 -14 Q-12 -14 -20 -4 Z" fill={INK} />
      <circle cx={14} cy={-22} r={8} fill={INK} />
      <circle cx={-7} cy={0} r={2.6} fill={INK} />
      <circle cx={7} cy={0} r={2.6} fill={INK} />
      <path d={sad > 0.5 ? "M-7 12 Q0 6 7 12" : "M-7 9 Q0 15 7 9"} fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    </g>
  );
}

/** a phone showing an exchange balance */
function Phone({ x, y, lang, locked = 0, s = 1 }: { x: number; y: number; lang: Lang; locked?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={0} y={0} width={190} height={300} rx={22} fill={INK} />
      <rect x={10} y={14} width={170} height={272} rx={14} fill="#fff" />
      <image href={asset("/ftx-logo.png")} x={50} y={26} width={90} height={29} />
      <Label x={95} y={88} text={L(lang, "Số dư", "Balance")} size={20} color={DSTEEL} weight={700} />
      <Coin x={36} y={122} r={14} kind="usdt" />
      <Label x={56} y={129} text={L(lang, "3.000 USDT", "3,000 USDT")} size={18} anchor="start" />
      <Coin x={36} y={164} r={14} kind="btc" />
      <Label x={56} y={171} text={L(lang, "0,1 BTC", "0.1 BTC")} size={18} anchor="start" />
      <rect x={24} y={212} width={142} height={44} rx={8} fill={locked > 0.5 ? "#c9ced4" : TEAL} />
      <Label x={95} y={242} text={L(lang, "Rút tiền", "Withdraw")} size={22} color={locked > 0.5 ? "#6f7a86" : "#fff"} />
      {locked > 0 && (
        <g opacity={locked} transform="translate(150 196)">
          <rect x={-18} y={-4} width={36} height={30} rx={5} fill={RED} stroke={INK} strokeWidth={3} />
          <path d="M-10 -4 V-14 Q0 -26 10 -14 V-4" fill="none" stroke={INK} strokeWidth={4} />
        </g>
      )}
    </g>
  );
}

/** one block of the FTT tower */
function Block({ x, y, w = 92, h = 30, ftt = true, rot = 0 }: { x: number; y: number; w?: number; h?: number; ftt?: boolean; rot?: number }) {
  return (
    <g transform={`rotate(${rot} ${x + w / 2} ${y + h / 2})`}>
      <rect x={x} y={y} width={w} height={h} rx={3} fill={ftt ? SKY : "#c3c9d0"} stroke={INK} strokeWidth={3} />
      {ftt ? <image href={asset("/ftt.png")} x={x + w / 2 - 11} y={y + h / 2 - 11} width={22} height={22} /> : <rect x={x + w / 2 - 14} y={y + h / 2 - 3} width={28} height={6} rx={3} fill="#8d96a0" />}
    </g>
  );
}

/** the tower: `n` layers of 2 blocks (alternating direction like a block-stacking game). wobble in degrees, fall 0..1 */
function Tower({ cx = 300, base = 380, n = 9, fttFrom = 0, fttTo = 4, pulled = [] as number[], wobble = 0, fall = 0 }: { cx?: number; base?: number; n?: number; fttFrom?: number; fttTo?: number; pulled?: number[]; wobble?: number; fall?: number }) {
  const h = 30;
  const items: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const y = base - (i + 1) * h;
    const isFtt = i >= fttFrom && i < fttTo;
    for (let j = 0; j < 2; j++) {
      if (pulled.includes(i * 2 + j)) continue;
      const fx = fall > 0 ? (j === 0 ? -1 : 1) * fall * (40 + i * 18) : 0;
      const fy = fall > 0 ? fall * (base - 20 - y) * 0.96 : 0;
      const fr = fall > 0 ? (j === 0 ? -1 : 1) * fall * (20 + i * 9) : 0;
      items.push(
        <g key={`${i}-${j}`} transform={`translate(${fx} ${fy})`}>
          <Block x={cx - 94 + j * 96} y={y} ftt={isFtt} rot={fr} />
        </g>
      );
    }
  }
  return <g transform={`rotate(${wobble} ${cx} ${base})`}>{items}</g>;
}

function Portrait({ x, y, size }: { x: number; y: number; size: number }) {
  const id = `pc${Math.round(x)}${Math.round(y)}`;
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <rect x={x - size / 2} y={y - size / 2} width={size} height={size} rx={10} />
        </clipPath>
      </defs>
      <rect x={x - size / 2 + 7} y={y - size / 2 + 7} width={size} height={size} rx={10} fill={INK} />
      <rect x={x - size / 2} y={y - size / 2} width={size} height={size} rx={10} fill="#111" />
      <image href={asset("/sbf.webp")} x={x - size / 2} y={y - size / 2} width={size} height={size * (1172 / 1342)} clipPath={`url(#${id})`} preserveAspectRatio="xMidYMin slice" />
      <rect x={x - size / 2} y={y - size / 2} width={size} height={size} rx={10} fill="none" stroke={INK} strokeWidth={4} />
    </g>
  );
}

/* ───────────── chapter 1: two buildings, one owner ───────────── */

function Exchange({ q, t, lang }: P) {
  const k = smooth(seg(q, 0.05, 0.7));
  const drop = (i: number) => {
    const s = (t * 0.55 + i / 3) % 1;
    return { y: lerp(262, 410, s), o: s < 0.9 ? 1 : 0 };
  };
  return (
    <g>
      {/* back wall with the sign */}
      <rect x={0} y={0} width={600} height={300} fill="#e3f4f7" />
      <rect x={40} y={24} width={200} height={54} rx={6} fill="#fff" stroke={INK} strokeWidth={4} />
      <image href={asset("/ftx-logo.png")} x={75} y={32} width={130} height={42} />
      {/* screen on the wall: the balance */}
      <g opacity={k}>
        <rect x={360} y={100} width={210} height={110} rx={8} fill={INK} />
        <Label x={465} y={136} text={L(lang, "Số dư của bạn", "Your balance")} size={20} color="#9fc3cb" weight={700} />
        <Label x={465} y={180} text={L(lang, "3.000 USDT", "3,000 USDT")} size={30} color="#bdeef6" />
      </g>
      {/* the counter */}
      <rect x={150} y={230} width={440} height={34} fill={TEAL} stroke={INK} strokeWidth={4} />
      <rect x={170} y={264} width={400} height={60} fill="#c6eef5" stroke={INK} strokeWidth={4} />
      {/* the chute down to the floor below */}
      <rect x={300} y={252} width={44} height={170} fill="#efe7da" stroke={INK} strokeWidth={4} />
      {[0, 1, 2].map((i) => {
        const c = drop(i);
        return <Coin key={i} x={322} y={c.y} r={12} kind={i === 1 ? "btc" : "usdt"} o={c.o * k} />;
      })}
      <Ha x={80} y={220} s={1.35} />
      <Coin x={150} y={214} r={13} kind="usdt" o={1 - k * 0.6} />
      <Tag x={465} y={62} text={L(lang, "Bạn thấy: con số", "You see: a number")} size={20} fill={PAPER} o={k} />
      <Tag x={460} y={372} text={L(lang, "Tiền thật: xuống két ↓", "Real money: to the vault ↓")} size={20} fill="#efe7da" o={k} />
    </g>
  );
}

function Twins({ q, lang }: P) {
  const k = smooth(seg(q, 0.1, 0.7));
  const k2 = smooth(seg(q, 0.45, 0.9));
  const plate = (x: number, fill: string, logo: React.ReactNode, a: string, b: string) => (
    <g>
      <rect x={x} y={232} width={220} height={150} rx={8} fill={fill} stroke={INK} strokeWidth={4} />
      {logo}
      <Label x={x + 110} y={330} text={a} size={22} />
      <Label x={x + 110} y={362} text={b} size={b.length > 16 ? 17 : 20} color={DSTEEL} weight={700} />
    </g>
  );
  return (
    <g>
      <Portrait x={300} y={78} size={116} />
      <Label x={300} y={170} text="SBF" size={24} />
      <path d="M300 178 V200 H150 V232 M300 200 H450 V232" fill="none" stroke={INK} strokeWidth={5} opacity={k} />
      {plate(40, "#ffffff", <image href={asset("/ftx-logo.png")} x={85} y={250} width={130} height={42} />, L(lang, "Sàn · 2019", "Exchange · 2019"), L(lang, "giữ tiền khách", "holds customers' money"))}
      {plate(340, "#e1e5ea", (
        <g>
          <image href={asset("/alameda-mark.png")} x={372} y={250} width={40} height={40} />
          <text x={420} y={280} fontSize={24} fontWeight={800} fill={INK}>Alameda</text>
        </g>
      ), L(lang, "Quỹ · 2017", "Trading firm · 2017"), L(lang, "SBF nắm 90%", "SBF owns 90%"))}
      {/* the "wall" between them, which turns out to have a hole */}
      <g opacity={k2}>
        <line x1={300} y1={240} x2={300} y2={384} stroke={RED} strokeWidth={5} strokeDasharray="10 8" />
        <circle cx={300} cy={306} r={20} fill="#fff" stroke={RED} strokeWidth={4} />
        <Label x={300} y={315} text="?" size={26} color={RED} />
      </g>
      <Label x={300} y={412} text={L(lang, "bức tường ngăn hai bên có thật không?", "is there really a wall between them?")} size={20} color={RED} o={k2} />
    </g>
  );
}

function HaScene({ q, lang }: P) {
  const k = smooth(seg(q, 0.05, 0.6));
  return (
    <g>
      <rect x={0} y={330} width={600} height={90} fill={INK} opacity={0.06} />
      <Shop x={380} y={120} w={200} h={210} />
      <Ha x={120} y={250} s={1.5} />
      <g transform={`translate(${lerp(-40, 0, k)} 0)`} opacity={k}>
        <Phone x={160} y={60} lang={lang} s={0.95} />
      </g>
      <Tag x={470} y={70} text={L(lang, "Nhanh · rẻ · uy tín?", "Fast · cheap · trusted?")} fill={PAPER} size={20} />
    </g>
  );
}

/* ───────────── chapter 2: the shining shopfront ───────────── */

function Valuation({ q, lang }: P) {
  const k = smooth(seg(q, 0.05, 0.85));
  const bar = (x: number, v: number, label: string, d: number) => {
    const kk = smooth(seg(q, d, d + 0.45));
    const h = v * 8.2 * kk;
    return (
      <g>
        <rect x={x - 55} y={350 - h} width={110} height={h} fill={GOLD} stroke={INK} strokeWidth={4} />
        <Label x={x} y={340 - h} text={usd(Math.round(v * kk), lang, "B")} size={30} />
        <Label x={x} y={384} text={label} size={22} color={DSTEEL} />
      </g>
    );
  };
  return (
    <g>
      <line x1={40} x2={560} y1={350} y2={350} stroke={INK} strokeWidth={4} />
      {bar(150, 18, L(lang, "7/2021", "Jul 2021"), 0.05)}
      {bar(330, 32, L(lang, "1/2022", "Jan 2022"), 0.25)}
      <g opacity={k} transform="translate(430 60)">
        <rect x={0} y={0} width={140} height={84} rx={8} fill="#fff" stroke={INK} strokeWidth={3} />
        <image href={asset("/ftx-logo.png")} x={20} y={12} width={100} height={32} />
        <Label x={70} y={72} text={L(lang, "định giá", "valuation")} size={20} color={DSTEEL} />
      </g>
      <Arrow x1={210} y1={250} x2={262} y2={150} color={GOLD} w={6} o={k} />
    </g>
  );
}

function Ads({ q, t, lang }: P) {
  const k = smooth(seg(q, 0.05, 0.7));
  const n = 13;
  return (
    <g>
      {/* spotlights */}
      {[-1, 1].map((s) => (
        <path key={s} d={`M${300 + s * 230} 420 L${300 + s * (40 + Math.sin(t * 1.3 + s) * 30)} 40 L${300 + s * (110 + Math.sin(t * 1.3 + s) * 30)} 40 Z`} fill="#fff3c4" opacity={0.55 * k} />
      ))}
      {/* arena */}
      <path d="M60 330 Q60 170 300 160 Q540 170 540 330 Z" fill="#dfe4ea" stroke={INK} strokeWidth={4} />
      <rect x={60} y={300} width={480} height={50} fill="#c3c9d0" stroke={INK} strokeWidth={4} />
      <rect x={160} y={190} width={280} height={74} rx={8} fill={INK} />
      {Array.from({ length: n }, (_, i) => (
        <circle key={i} cx={172 + i * (256 / (n - 1))} cy={200} r={4} fill={Math.floor(t * 4 + i) % 3 === 0 ? GOLD : "#ffe8a3"} />
      ))}
      <image href={asset("/ftx-mark.png")} x={186} y={212} width={40} height={35} />
      <Label x={330} y={246} text="FTX ARENA" size={34} color="#fff" />
      <Label x={300} y={384} text={L(lang, "19 năm · 135 triệu $", "19 years · $135M")} size={26} o={k} />
      <Tag x={110} y={70} text={L(lang, "Super Bowl: 6,5 tr $ / 30 giây", "Super Bowl: $6.5M / 30 sec")} anchor="start" size={20} fill={PAPER} o={k} />
      <Tag x={110} y={118} text="Brady · Curry · Ohtani" anchor="start" size={20} fill="#fff3c4" o={smooth(seg(q, 0.3, 0.8))} />
    </g>
  );
}

function Sbf({ q, lang }: P) {
  const k = smooth(seg(q, 0.05, 0.7));
  const chips = [
    { x: 400, y: 90, vi: "quần short, ghế lười", en: "shorts, beanbag" },
    { x: 400, y: 170, vi: "điều trần Quốc hội", en: "testified to Congress" },
    { x: 400, y: 250, vi: "hứa cho đi tài sản", en: "pledged to give away" },
  ];
  return (
    <g>
      <Portrait x={150} y={200} size={240} />
      {chips.map((c, i) => (
        <g key={i} opacity={smooth(seg(q, 0.15 + i * 0.15, 0.45 + i * 0.15))}>
          <Tag x={c.x + 20} y={c.y} text={L(lang, c.vi, c.en)} size={19} fill={i === 1 ? PALE : PAPER} />
        </g>
      ))}
      <Tag x={430} y={350} text={L(lang, "Toà: ông biết rõ", "Court: he knew")} size={22} fill={RED} color="#fff" o={smooth(seg(q, 0.6, 0.95))} />
      <Label x={150} y={372} text="Sam Bankman-Fried" size={22} o={k} />
    </g>
  );
}

/* ───────────── chapter 3: the hidden pipe ───────────── */

function AllowNeg({ q, lang }: P) {
  const k = smooth(seg(q, 0.15, 0.9));
  const zero = 220;
  const meter = (y: number, label: string, neg: number, stop: boolean) => (
    <g>
      <Label x={40} y={y - 16} text={label} size={24} anchor="start" />
      <rect x={40} y={y} width={520} height={38} rx={5} fill="#fff" stroke={INK} strokeWidth={3} />
      <rect x={zero} y={y + 3} width={Math.max(0, 140 - 140 * k)} height={32} fill={TEAL} />
      {neg > 0 && <rect x={zero - neg * k} y={y + 3} width={neg * k} height={32} fill={RED} />}
      {stop && k > 0.95 && <Tag x={zero + 40} y={y + 28} text="STOP" fill={GREEN} color="#fff" size={18} />}
    </g>
  );
  const code = "allow_negative = true";
  const shown = code.slice(0, Math.round(seg(q, 0, 0.5) * code.length));
  return (
    <g>
      <rect x={40} y={20} width={520} height={58} rx={8} fill={INK} />
      <text x={60} y={58} fontSize={24} fontWeight={600} fill="#7ee0f0" fontFamily="IBM Plex Mono, monospace">
        {"if alameda: " + shown}
      </text>
      <line x1={zero} x2={zero} y1={120} y2={380} stroke={INK} strokeWidth={3} strokeDasharray="6 6" />
      <Label x={zero} y={402} text="0" size={24} />
      {meter(150, L(lang, "Khách thường", "Ordinary customer"), 0, true)}
      {meter(280, "Alameda", 170, false)}
      <Label x={zero - 12} y={354} text={L(lang, "−200 tr $ (2020)", "−$200M (2020)")} size={22} color={RED} anchor="end" o={k} />
    </g>
  );
}

function Credit({ q, lang }: P) {
  const k = smooth(seg(q, 0.1, 0.9));
  return (
    <g>
      <Label x={40} y={80} text={L(lang, "Khách lớn khác: ~1 triệu $", "Other big clients: ~$1M")} size={24} anchor="start" />
      <rect x={40} y={96} width={520} height={44} rx={5} fill="#fff" stroke={INK} strokeWidth={3} />
      <rect x={43} y={99} width={2} height={38} fill={TEAL} />
      <Label x={60} y={128} text={L(lang, "← gần như không thấy", "← barely visible")} size={20} anchor="start" color={DSTEEL} weight={700} />
      <Label x={40} y={200} text={L(lang, "Alameda: 65 tỷ $", "Alameda: $65B")} size={24} anchor="start" color={RED} />
      <rect x={40} y={216} width={520} height={150} rx={5} fill="#fff" stroke={INK} strokeWidth={3} />
      <rect x={43} y={219} width={514 * k} height={144} fill={RED} opacity={0.9} />
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={f} x1={40 + 520 * f} x2={40 + 520 * f} y1={216} y2={366} stroke="#fff" strokeWidth={2} opacity={0.6 * k} />
      ))}
      <Label x={300} y={306} text={L(lang, "gấp 65.000 lần", "65,000 times more")} size={30} color="#fff" o={seg(q, 0.6, 0.95)} />
      <Label x={300} y={404} text={L(lang, "không lãi · không công bố", "no interest · never disclosed")} size={22} color={DSTEEL} o={k} />
    </g>
  );
}

function Drain({ q, t, lang }: P) {
  const open = smooth(seg(q, 0, 0.35));
  const flow = smooth(seg(q, 0.25, 0.6));
  const level = lerp(1, 0.25, smooth(seg(q, 0.4, 1)));
  const n = Math.round(lerp(0, 8, smooth(seg(q, 0.4, 1))));
  return (
    <g>
      <Cutaway open={open} flow={flow} level={level} t={t} />
      <Tag x={470} y={90} text={usd(n, lang, "B")} fill={RED} color="#fff" size={30} o={flow} />
      <Label x={252} y={404} text={L(lang, "← két của khách", "← customers' vault")} size={20} color={INK} anchor="start" />
    </g>
  );
}

/* ───────────── chapter 4: FTT ───────────── */

function Ftt({ q, t, lang }: P) {
  const k = smooth(seg(q, 0.05, 0.6));
  const press = Math.abs(Math.sin(t * 2.2));
  return (
    <g>
      <rect x={60} y={60} width={200} height={40} fill={INK} />
      <rect x={140} y={100} width={40} height={50 + press * 40} fill={DSTEEL} />
      <rect x={100} y={150 + press * 40} width={120} height={26} fill={INK} />
      <rect x={70} y={260} width={180} height={20} fill={INK} />
      <Coin x={160} y={238} r={20} kind="ftt" />
      <image href={asset("/ftx-logo.png")} x={95} y={64} width={100} height={32} opacity={0} />
      <Label x={160} y={88} text={L(lang, "FTX tự in", "FTX prints")} size={22} color="#fff" />
      {[0, 1, 2, 3, 4].map((i) => (
        <Coin key={i} x={300 + i * 52} y={300 - Math.abs(Math.sin(t + i)) * 6} r={22} kind="ftt" o={smooth(seg(q, 0.1 + i * 0.1, 0.3 + i * 0.1))} />
      ))}
      <Coin x={430} y={150} r={70} kind="ftt" o={k} />
      <Label x={430} y={385} text={L(lang, "350 triệu đồng", "350 million coins")} size={26} o={k} />
      <Label x={160} y={330} text={L(lang, "giảm phí 3–60%", "3–60% off fees")} size={22} color={DSTEEL} o={k} />
    </g>
  );
}

function Peak({ q, lang }: P) {
  const k = smooth(seg(q, 0.05, 0.95));
  // anchor points: mid-2019 ~$1, Sep 2021 $84, early Nov 2022 $22, after collapse ~$1
  const pts: [number, number][] = [
    [60, 1], [160, 3], [250, 30], [330, 84], [400, 50], [470, 30], [520, 22], [545, 2],
  ];
  const Y = (v: number) => 360 - v * 3.4;
  const shown = pts.filter((p) => p[0] <= 60 + 485 * k);
  const d = shown.map((p, i) => `${i ? "L" : "M"}${p[0]} ${Y(p[1])}`).join(" ");
  return (
    <g>
      <line x1={50} x2={560} y1={360} y2={360} stroke={INK} strokeWidth={3} />
      <path d={d} fill="none" stroke={TEAL} strokeWidth={6} strokeLinejoin="round" />
      {k > 0.5 && (
        <g>
          <circle cx={330} cy={Y(84)} r={9} fill={GOLD} stroke={INK} strokeWidth={3} />
          <Tag x={330} y={Y(84) - 22} text={usd(84, lang)} fill={GOLD} size={26} />
        </g>
      )}
      <Label x={60} y={392} text="2019" size={22} color={DSTEEL} />
      <Label x={330} y={392} text={L(lang, "9/2021", "Sep 2021")} size={22} color={DSTEEL} />
      <Label x={530} y={392} text="2022" size={22} color={DSTEEL} />
      <Label x={150} y={100} text={L(lang, "≈ 10 tỷ $ trên giấy", "≈ $10B on paper")} size={24} o={seg(q, 0.6, 1)} />
    </g>
  );
}

function Sheet({ q, t, lang }: P) {
  const k = smooth(seg(q, 0.05, 0.9));
  const n = Math.round(lerp(2, 10, k));
  return (
    <g>
      <line x1={120} x2={480} y1={382} y2={382} stroke={INK} strokeWidth={4} />
      <Tower cx={300} base={382} n={n} fttFrom={0} fttTo={4} wobble={Math.sin(t * 1.4) * 0.6} />
      <g opacity={seg(q, 0.5, 0.9)}>
        <path d="M410 262 V378" stroke={TEAL} strokeWidth={4} />
        <Label x={420} y={322} text={L(lang, "~5,8 tỷ $ FTT", "~$5.8B FTT")} size={22} anchor="start" color="#03708a" />
        <path d="M410 82 V258" stroke={DSTEEL} strokeWidth={4} />
        <Label x={420} y={176} text={L(lang, "phần còn lại", "the rest")} size={22} anchor="start" color={DSTEEL} />
      </g>
      <Label x={120} y={60} text={L(lang, "Tổng 14,6 tỷ $", "Total $14.6B")} size={26} anchor="start" o={k} />
    </g>
  );
}

/* ───────────── chapter 5: nine days in November ───────────── */

function Nov2({ q, t, lang }: P) {
  const k = smooth(seg(q, 0.05, 0.6));
  const wob = Math.sin(t * 3) * 2.2 * k;
  return (
    <g>
      <line x1={250} x2={560} y1={382} y2={382} stroke={INK} strokeWidth={4} />
      <Tower cx={405} base={382} n={10} wobble={wob} />
      <g transform={`translate(${lerp(-200, 0, k)} 0) rotate(-6 150 200)`}>
        <rect x={40} y={90} width={220} height={240} fill="#fff" stroke={INK} strokeWidth={4} />
        <rect x={40} y={90} width={220} height={42} fill={INK} />
        <Label x={150} y={120} text="CoinDesk · 2/11" size={22} color="#fff" />
        <Label x={60} y={170} text={L(lang, "Tài sản", "Alameda's")} size={24} anchor="start" />
        <Label x={60} y={200} text={L(lang, "Alameda:", "assets:")} size={24} anchor="start" />
        <Label x={60} y={238} text={L(lang, "phần lớn", "mostly")} size={24} anchor="start" color={RED} />
        <Label x={60} y={268} text="FTT" size={30} anchor="start" color={RED} />
        {[290, 305].map((y) => <rect key={y} x={60} y={y} width={170} height={6} fill="#d8dde2" />)}
      </g>
    </g>
  );
}

function Nov6({ q, t, lang }: P) {
  const k = smooth(seg(q, 0.05, 0.9));
  const n = Math.round(lerp(0, 6, k));
  const people = 7;
  return (
    <g>
      <Street y={300} />
      <Shop x={30} y={110} w={210} h={190} door={L(lang, "RÚT TIỀN", "WITHDRAW")} />
      {Array.from({ length: people }, (_, i) => {
        const x = 280 + i * 44 - k * 20;
        const bob = Math.abs(Math.sin(t * 4 + i)) * 4;
        return (
          <g key={i} transform={`translate(${x} ${246 - bob})`}>
            <circle cx={0} cy={0} r={13} fill={["#f3c9a8", "#d9a47c", "#f0d2b6"][i % 3]} stroke={INK} strokeWidth={3} />
            <path d="M-16 54 Q-16 16 0 16 Q16 16 16 54 Z" fill={[TEAL, "#e86f5a", DSTEEL, GOLD][i % 4]} stroke={INK} strokeWidth={3} />
          </g>
        );
      })}
      <Tag x={420} y={70} text={usd(n, lang, "B")} fill={RED} color="#fff" size={34} />
      <Label x={420} y={124} text={L(lang, "trong 72 giờ", "in 72 hours")} size={24} />
      <Tag x={420} y={180} text={L(lang, "CZ: bán hết FTT", "CZ: selling all FTT")} size={20} fill={PAPER} o={smooth(seg(q, 0.1, 0.4))} />
      <Label x={300} y={372} text={L(lang, "SBF: \"FTX ổn. Tài sản ổn.\"", "SBF: \"FTX is fine. Assets are fine.\"")} size={22} color={INK} o={smooth(seg(q, 0.5, 0.9))} />
      <line x1={lang === "vi" ? 222 : 182} x2={lang === "vi" ? 430 : 472} y1={365} y2={365} stroke={RED} strokeWidth={4} opacity={smooth(seg(q, 0.85, 1))} />
    </g>
  );
}

function Nov8({ q, lang }: P) {
  const fall = smooth(seg(q, 0.25, 0.85));
  const price = lerp(22, 4.6, smooth(seg(q, 0.2, 0.9)));
  return (
    <g>
      <line x1={140} x2={560} y1={382} y2={382} stroke={INK} strokeWidth={4} />
      <Tower cx={360} base={382} n={10} wobble={fall < 0.02 ? -2 : -4} fall={fall} pulled={[0, 3]} />
      <g transform="translate(30 40)">
        <rect x={0} y={0} width={170} height={110} rx={8} fill="#fff" stroke={INK} strokeWidth={3} />
        <Coin x={36} y={36} r={18} kind="ftt" />
        <Label x={64} y={46} text="FTT" size={24} anchor="start" />
        <Label x={85} y={92} text={usd(price, lang, "", 1)} size={34} color={price < 10 ? RED : INK} />
      </g>
      <Tag x={115} y={200} text={L(lang, "8/11: dừng rút tiền", "8 Nov: withdrawals halted")} size={20} fill={RED} color="#fff" anchor="middle" o={smooth(seg(q, 0.1, 0.35))} />
      <Tag x={115} y={250} text={L(lang, "9/11: Binance rút lui", "9 Nov: Binance walks away")} size={20} fill={PAPER} anchor="middle" o={smooth(seg(q, 0.45, 0.7))} />
    </g>
  );
}

/* ───────────── chapter 6: the shopfront falls ───────────── */

function Bankrupt({ q, lang }: P) {
  const k = smooth(seg(q, 0.05, 0.5));
  const stamp = smooth(seg(q, 0.45, 0.7));
  const sc = lerp(1.6, 1, stamp);
  return (
    <g>
      {/* the filing */}
      <g transform="rotate(-3 220 220)">
        <rect x={70} y={40} width={300} height={350} fill="#fff" stroke={INK} strokeWidth={4} />
        <Label x={220} y={86} text={L(lang, "ĐƠN PHÁ SẢN", "BANKRUPTCY PETITION")} size={22} />
        <Label x={220} y={116} text={L(lang, "Chương 11 · Delaware, Mỹ", "Chapter 11 · Delaware, US")} size={18} color={DSTEEL} weight={700} />
        <rect x={110} y={140} width={220} height={58} rx={4} fill="#f1f3f5" stroke={INK} strokeWidth={2} />
        <image href={asset("/ftx-logo.png")} x={165} y={150} width={110} height={36} />
        {[220, 244, 268, 292, 316].map((y, i) => (
          <rect key={y} x={100} y={y} width={i === 4 ? 140 : 240} height={8} rx={4} fill="#d8dde2" opacity={k} />
        ))}
      </g>
      <g opacity={stamp} transform={`translate(220 300) rotate(-14) scale(${sc}) translate(-220 -300)`}>
        <rect x={120} y={262} width={200} height={84} rx={8} fill="none" stroke={RED} strokeWidth={6} />
        <Label x={220} y={300} text={L(lang, "PHÁ SẢN", "BANKRUPT")} size={30} color={RED} />
        <Label x={220} y={332} text="11/11/2022" size={22} color={RED} />
      </g>
      {/* SBF's resignation note */}
      <g transform="rotate(5 480 150)" opacity={smooth(seg(q, 0.25, 0.55))}>
        <rect x={400} y={80} width={170} height={130} fill="#fff3c4" stroke={INK} strokeWidth={3} />
        <Label x={485} y={124} text={L(lang, "SBF:", "SBF:")} size={22} />
        <Label x={485} y={160} text={L(lang, "\"Tôi từ chức\"", "\"I resign\"")} size={22} />
      </g>
      <g opacity={smooth(seg(q, 0.6, 0.95))}>
        <Label x={485} y={290} text={L(lang, "Người tiếp quản:", "Taken over by:")} size={20} color={DSTEEL} weight={700} />
        <Label x={485} y={320} text="John J. Ray III" size={22} />
      </g>
    </g>
  );
}

function Hole({ q, lang }: P) {
  const parts = [
    { v: 8, c: RED, vi: "khách gửi tiền", en: "depositors" },
    { v: 1.7, c: GOLD, vi: "người góp vốn", en: "investors" },
    { v: 1.3, c: DSTEEL, vi: "bên cho vay", en: "lenders" },
  ];
  let acc = 0;
  return (
    <g>
      <Label x={300} y={50} text={L(lang, "Tổng ≈ 11 tỷ $", "Total ≈ $11B")} size={28} o={seg(q, 0.6, 1)} />
      {parts.map((p, i) => {
        const k = smooth(seg(q, 0.05 + i * 0.2, 0.4 + i * 0.2));
        const w = p.v * 44 * k;
        const x = 40 + acc;
        acc += p.v * 44;
        return (
          <g key={i}>
            <rect x={x} y={90} width={w} height={110} fill={p.c} stroke={INK} strokeWidth={3} />
            <g opacity={k}>
              <line x1={x + (p.v * 44) / 2} x2={x + (p.v * 44) / 2} y1={200} y2={236 + i * 52} stroke={INK} strokeWidth={2} />
              <Label x={i === 0 ? x + 8 : 560} y={262 + i * 52} text={`${usd(p.v, lang, "B", p.v % 1 ? 1 : 0)} · ${L(lang, p.vi, p.en)}`} size={22} anchor={i === 0 ? "start" : "end"} />
            </g>
          </g>
        );
      })}
      <Label x={300} y={410} text={L(lang, "hàng trăm nghìn người bị ảnh hưởng", "hundreds of thousands affected")} size={20} color={DSTEEL} o={seg(q, 0.7, 1)} />
    </g>
  );
}

function HaLocked({ q, lang }: P) {
  const k = smooth(seg(q, 0.2, 0.6));
  return (
    <g>
      <Vault x={360} y={240} w={200} h={120} level={0} />
      <Label x={460} y={390} text={L(lang, "két: trống", "vault: empty")} size={22} color={RED} />
      <Phone x={150} y={50} lang={lang} locked={k} s={1.05} />
      <Ha x={80} y={300} s={1.2} sad={k} />
      <Tag x={460} y={150} text={L(lang, "đóng băng", "frozen")} size={24} fill={PALE} o={k} />
    </g>
  );
}

/* ───────────── chapter 7: in court ───────────── */

function Arrest({ q, lang }: P) {
  const k = smooth(seg(q, 0.05, 0.6));
  const names = [
    { vi: "Caroline Ellison", en: "Caroline Ellison", r: L(lang, "giám đốc Alameda", "head of Alameda") },
    { vi: "Gary Wang", en: "Gary Wang", r: L(lang, "đồng sáng lập", "co-founder") },
    { vi: "Nishad Singh", en: "Nishad Singh", r: L(lang, "trưởng kỹ sư", "engineering head") },
  ];
  return (
    <g>
      <Portrait x={130} y={180} size={200} />
      <Tag x={130} y={330} text={L(lang, "Bahamas → Mỹ", "Bahamas → US")} size={22} fill={PAPER} o={k} />
      <Label x={130} y={384} text="12/12/2022" size={22} color={DSTEEL} o={k} />
      {names.map((n, i) => {
        const kk = smooth(seg(q, 0.25 + i * 0.15, 0.55 + i * 0.15));
        const y = 90 + i * 110;
        return (
          <g key={i} opacity={kk} transform={`translate(${(1 - kk) * 30} 0)`}>
            <rect x={300} y={y - 40} width={270} height={84} rx={8} fill="#fff" stroke={INK} strokeWidth={3} />
            <Label x={316} y={y - 8} text={L(lang, n.vi, n.en)} size={22} anchor="start" />
            <Label x={316} y={y + 22} text={n.r} size={20} anchor="start" color={DSTEEL} weight={700} />
            <Tag x={560} y={y - 38} text={L(lang, "nhận tội", "pleaded")} size={16} fill={RED} color="#fff" anchor="end" w={84} />
            <Arrow x1={300} y1={y} x2={250} y2={180 + (i - 1) * 30} color={RED} w={4} />
          </g>
        );
      })}
    </g>
  );
}

function Verdict({ q, lang }: P) {
  const k = smooth(seg(q, 0.05, 0.5));
  const bar = smooth(seg(q, 0.4, 0.95));
  return (
    <g>
      {Array.from({ length: 7 }, (_, i) => (
        <g key={i} opacity={smooth(seg(q, 0.03 * i, 0.03 * i + 0.25))}>
          <rect x={40 + i * 76} y={40} width={64} height={64} rx={8} fill={RED} stroke={INK} strokeWidth={3} />
          <path d={`M${56 + i * 76} 72 L${68 + i * 76} 86 L${90 + i * 76} 58`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
      <Label x={300} y={146} text={L(lang, "7/7 cáo buộc: có tội", "7 of 7 counts: guilty")} size={26} o={k} />
      <Label x={40} y={214} text={L(lang, "Công tố đề nghị", "Prosecutors asked")} size={22} anchor="start" color={DSTEEL} />
      <rect x={40} y={226} width={500 * bar} height={40} fill="#e1e5ea" stroke={INK} strokeWidth={3} />
      <rect x={40 + 400 * bar} y={226} width={100 * bar} height={40} fill="#c3c9d0" />
      <Label x={540} y={214} text={L(lang, "40–50 năm", "40–50 yrs")} size={22} anchor="end" o={bar} />
      <Label x={40} y={314} text={L(lang, "Thẩm phán tuyên", "The judge gave")} size={22} anchor="start" color={DSTEEL} />
      <rect x={40} y={326} width={250 * bar} height={40} fill={RED} stroke={INK} strokeWidth={3} />
      <Label x={300} y={356} text={L(lang, "25 năm", "25 years")} size={26} anchor="start" color={RED} o={bar} />
      <Label x={300} y={404} text={L(lang, "+ nộp lại 11 tỷ $", "+ forfeit $11B")} size={22} o={bar} />
    </g>
  );
}

function Appeal({ q, lang }: P) {
  const k = smooth(seg(q, 0.05, 0.9));
  const X = (y: number) => 50 + ((y - 2024) / 20) * 500;
  return (
    <g>
      <line x1={50} x2={50 + 500 * k} y1={220} y2={220} stroke={INK} strokeWidth={8} strokeLinecap="round" />
      {[2024, 2026, 2034, 2044].map((y) => (
        <g key={y} opacity={X(y) <= 50 + 500 * k + 2 ? 1 : 0.15}>
          <circle cx={X(y)} cy={220} r={10} fill={y === 2044 ? GREEN : y === 2026 ? RED : "#fff"} stroke={INK} strokeWidth={3} />
          <Label x={X(y)} y={y === 2026 ? 290 : 262} text={String(y)} size={22} />
        </g>
      ))}
      <Tag x={X(2024) + 20} y={170} text={L(lang, "tuyên án", "sentenced")} size={18} fill={PAPER} anchor="start" />
      <Tag x={X(2026)} y={120} text={L(lang, "6/2026: kháng cáo thua", "Jun 2026: appeal lost")} size={20} fill={RED} color="#fff" anchor="start" o={seg(q, 0.25, 0.5)} />
      <line x1={X(2026)} x2={X(2026)} y1={130} y2={208} stroke={RED} strokeWidth={3} opacity={seg(q, 0.25, 0.5)} />
      <Tag x={X(2044)} y={170} text={L(lang, "sớm nhất ra tù", "earliest release")} size={18} fill="#d3efdd" color={GREEN} stroke={GREEN} anchor="end" o={seg(q, 0.7, 1)} />
      <g opacity={seg(q, 0.45, 0.8)}>
        <rect x={50} y={310} width={500} height={78} rx={8} fill="#fff" stroke={INK} strokeWidth={3} />
        <Label x={70} y={342} text={L(lang, "Ellison: án 2 năm,", "Ellison: 2-year sentence,")} size={22} anchor="start" />
        <Label x={70} y={372} text={L(lang, "ra tù 1/2026 (khoảng 14 tháng)", "released Jan 2026 (~14 months)")} size={22} anchor="start" color={DSTEEL} />
      </g>
    </g>
  );
}

/* ───────────── chapter 8: paying back, and the lesson ───────────── */

function Payback({ q, lang }: P) {
  const rounds = [
    { v: 1.2, vi: "2/25", en: "Feb 25" },
    { v: 5, vi: "5/25", en: "May 25" },
    { v: 1.6, vi: "9/25", en: "Sep 25" },
    { v: 2.2, vi: "3/26", en: "Mar 26" },
    { v: 0.9, vi: "7/26", en: "Jul 26" },
  ];
  let acc = 0;
  return (
    <g>
      <line x1={40} x2={560} y1={360} y2={360} stroke={INK} strokeWidth={4} />
      {rounds.map((r, i) => {
        const k = smooth(seg(q, 0.05 + i * 0.13, 0.3 + i * 0.13));
        const base = acc;
        acc += r.v;
        const x = 70 + i * 102;
        const y0 = 360 - base * 26;
        const h = r.v * 26 * k;
        return (
          <g key={i}>
            <rect x={x} y={y0 - h} width={70} height={h} fill={GREEN} stroke={INK} strokeWidth={3} />
            {i > 0 && <rect x={x} y={y0} width={70} height={base * 26} fill="#d3efdd" stroke={INK} strokeWidth={2} opacity={0.9} />}
            <Label x={x + 35} y={y0 - h - 10} text={fmt(r.v, lang, r.v % 1 ? 1 : 0)} size={22} o={k} />
            <Label x={x + 35} y={392} text={L(lang, r.vi, r.en)} size={20} color={DSTEEL} />
          </g>
        );
      })}
      <Label x={60} y={60} text={L(lang, "tỷ $ mỗi đợt, cộng dồn", "$B per round, adding up")} size={22} anchor="start" color={DSTEEL} />
      <Tag x={180} y={120} text={L(lang, "≈ 10 tỷ $", "≈ $10B")} size={30} fill="#d3efdd" color={GREEN} stroke={GREEN} o={seg(q, 0.7, 1)} />
    </g>
  );
}

function Gap({ q, lang }: P) {
  const k = smooth(seg(q, 0.05, 0.6));
  const k2 = smooth(seg(q, 0.4, 0.95));
  const S = 0.028;
  return (
    <g>
      <line x1={60} x2={540} y1={370} y2={370} stroke={INK} strokeWidth={4} />
      {/* received */}
      <rect x={110} y={370 - 5500 * S * k} width={140} height={5500 * S * k} fill={GREEN} stroke={INK} strokeWidth={3} />
      <Label x={180} y={360 - 5500 * S * k} text={usd(Math.round(5500 * k / 100) * 100, lang)} size={26} />
      <Label x={180} y={402} text={L(lang, "nhận lại (120%)", "paid back (120%)")} size={20} color={DSTEEL} />
      {/* self-held */}
      <rect x={350} y={370 - 3000 * S} width={140} height={3000 * S} fill={USDT} stroke={INK} strokeWidth={3} opacity={k2} />
      <rect x={350} y={370 - (3000 + 6500 * k2) * S} width={140} height={6500 * S * k2} fill={BTC} stroke={INK} strokeWidth={3} />
      <Label x={420} y={360 - (3000 + 6500 * k2) * S} text={usd(Math.round((3000 + 6500 * k2) / 100) * 100, lang)} size={26} o={k2} />
      <Label x={420} y={402} text={L(lang, "nếu tự giữ", "if self-held")} size={20} color={DSTEEL} />
      <Label x={420} y={370 - 3000 * S / 2 + 8} text="USDT" size={20} color="#fff" o={k2} />
      <Label x={420} y={370 - (3000 + 6500 * k2 / 2) * S + 8} text="0,1 BTC" size={20} color="#fff" o={k2} />
      <Label x={300} y={46} text={L(lang, "BTC: ~16.000 $ (11/2022) → >65.000 $ (2026)", "BTC: ~$16,000 (Nov 2022) → >$65,000 (2026)")} size={20} color={INK} o={k} />
    </g>
  );
}

function Lesson({ q, lang }: P) {
  const qs = [
    L(lang, "Tiền khách có để riêng không?", "Is customers' money kept apart?"),
    L(lang, "Có công bố số tiền đang giữ?", "Does it publish what it holds?"),
    L(lang, "Chủ sàn có quỹ riêng giao dịch ở đây?", "Does the owner run a fund on it?"),
  ];
  return (
    <g>
      <Label x={40} y={52} text={L(lang, "Trước khi gửi tiền, hỏi 3 câu:", "Before you deposit, ask:")} size={24} anchor="start" />
      {qs.map((t, i) => {
        const k = smooth(seg(q, 0.1 + i * 0.2, 0.35 + i * 0.2));
        const y = 100 + i * 86;
        return (
          <g key={i}>
            <rect x={40} y={y} width={520} height={68} rx={8} fill="#fff" stroke={INK} strokeWidth={3} />
            <rect x={58} y={y + 16} width={36} height={36} rx={6} fill={k > 0.5 ? GREEN : "#fff"} stroke={INK} strokeWidth={3} />
            <path d={`M${66} ${y + 34} L${74} ${y + 43} L${88} ${y + 24}`} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={k} />
            <Label x={110} y={y + 42} text={t} size={21} anchor="start" />
          </g>
        );
      })}
      <g opacity={smooth(seg(q, 0.75, 1))}>
        <rect x={40} y={360} width={520} height={50} rx={8} fill="#d3efdd" stroke={GREEN} strokeWidth={3} />
        <Label x={300} y={393} text={L(lang, "Không giao dịch? Rút về ví mình tự giữ.", "Not trading? Move coins to your own wallet.")} size={20} color={GREEN} />
      </g>
    </g>
  );
}

const MAP: Record<SceneKey, (p: P) => React.ReactElement> = {
  exchange: Exchange, twins: Twins, ha: HaScene,
  valuation: Valuation, ads: Ads, sbf: Sbf,
  allowNeg: AllowNeg, credit: Credit, drain: Drain,
  ftt: Ftt, peak: Peak, sheet: Sheet,
  nov2: Nov2, nov6: Nov6, nov8: Nov8,
  bankrupt: Bankrupt, hole: Hole, haLocked: HaLocked,
  arrest: Arrest, verdict: Verdict, appeal: Appeal,
  payback: Payback, gap: Gap, lesson: Lesson,
};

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
