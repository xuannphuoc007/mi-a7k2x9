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

function UpDown({ p, e, lang }: P) {
  const hist = wig(30, 270, 300, 230, 12, 12, 2);
  const up: [number, number][] = [[270, 230], [340, 200], [380, 214], [450, 150], [500, 160], [560, 92]];
  const dn: [number, number][] = [[270, 230], [330, 262], [380, 250], [440, 310], [500, 300], [560, 368]];
  const ku = seg(p, 0.05, 0.45) || (e > 0.99 ? 0.12 : 0);
  const kd = seg(p, 0.45, 0.9) || (e > 0.99 ? 0.12 : 0);
  return (
    <g>
      <Mountains y={300} />
      <path d={path(partial(hist, e))} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      <path d={path(up)} fill="none" stroke={SAFE} strokeWidth={5} strokeDasharray="10 9" opacity={0.35} />
      <path d={path(dn)} fill="none" stroke={RISK} strokeWidth={5} strokeDasharray="10 9" opacity={0.35} />
      <path d={path(partial(up, ku))} fill="none" stroke={SAFE} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      <path d={path(partial(dn, kd))} fill="none" stroke={RISK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      {(() => {
        const [x, y] = along(up, ku);
        return <circle cx={x} cy={y} r={9} fill={SAFE} stroke={PAPER} strokeWidth={3} />;
      })()}
      {(() => {
        const [x, y] = along(dn, kd);
        return <circle cx={x} cy={y} r={9} fill={RISK} stroke={PAPER} strokeWidth={3} />;
      })()}
      <Person x={250} y={236} s={1.05} />
      <Person x={290} y={236} s={1.05} flip scarf={AMBER} pack={MINT} />
      <Pill x={455} y={60} text={L(lang, "LONG ↑ cược lên", "LONG ↑ bet up")} bg={SAFE} fg="#fff" s={24} />
      <Pill x={455} y={406} text={L(lang, "SHORT ↓ cược xuống", "SHORT ↓ bet down")} bg={RISK_D} fg="#fff" s={24} />
      <T x={30} y={50} s={24} w={700} op={0.75}>
        {L(lang, "Giá hôm nay", "Today's price")}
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
        <path key={i} d={`M${x} 392 L${300 - 60} ${316 + bob} L${300 + 60} ${316 + bob}Z`} fill={MINT} opacity={0.18 * beams} />
      ))}
      <g transform={`translate(300 ${318 + bob})`}>
        <path d="M-92 0 C-80 -40 40 -46 84 -12 C96 -4 104 -10 116 -26 C118 -6 112 8 100 14 C112 22 118 34 116 48 C104 34 96 28 84 34 C40 52 -80 44 -92 0Z" fill={INK} />
        <circle cx={-56} cy={-6} r={5} fill={MINT} />
        <path d="M-80 14 Q-40 26 20 18" stroke={MINT} strokeWidth={3} fill="none" opacity={0.6} />
      </g>
      {[90, 190, 410, 510].map((x, i) => (
        <circle key={i} cx={x} cy={398} r={9} fill={INK} opacity={0.4 + beams * 0.6} />
      ))}
      <g opacity={seg(p, 0.55, 0.8)}>
        <Pill x={300} y={262} text={L(lang, "Cả thế giới đang xem", "The whole world is watching")} bg={RISK_D} fg="#fff" s={24} />
      </g>
    </g>
  );
}

function Deposit({ p, e, lang }: P) {
  const arc = (k: number): [number, number] => {
    const x = lerp(130, 470, k);
    const y = 230 - Math.sin(k * Math.PI) * 120;
    return [x, y];
  };
  const pts = Array.from({ length: 31 }, (_, i) => arc(i / 30));
  const k = smooth(seg(p, 0.05, 0.75));
  return (
    <g>
      <Mountains y={330} op={0.7} />
      <path d={path(pts)} fill="none" stroke={INK} strokeWidth={5} strokeDasharray="2 12" strokeLinecap="round" opacity={e} />
      <T x={300} y={86} s={24} w={800} a="middle">
        {L(lang, "đường Arbitrum", "the Arbitrum road")}
      </T>
      {/* wallet */}
      <g transform="translate(70 214)">
        <rect width={120} height={86} rx={14} fill={INK} />
        <rect x={70} y={28} width={50} height={30} rx={8} fill={MINT} />
        <circle cx={88} cy={43} r={5} fill={INK} />
        <T x={10} y={120} s={24} w={800}>
          {L(lang, "Ví của Vy", "Vy's wallet")}
        </T>
      </g>
      {/* exchange */}
      <g transform="translate(420 200)">
        <path d="M0 100 L60 0 L120 100Z" fill={MINT} stroke={INK} strokeWidth={3} />
        <path d={LOGO_PATH} transform="translate(42 54) scale(0.36)" fill={INK} />
        <T x={60} y={134} s={24} w={800} a="middle">
          Hyperliquid
        </T>
      </g>
      {[0, 0.12, 0.24].map((o, i) => {
        const kk = clamp(k * 1.3 - o);
        const [x, y] = arc(kk);
        return kk > 0.001 && kk < 0.999 ? <Coin key={i} x={x} y={y} r={17} label="$" /> : null;
      })}
      <Pill x={300} y={232} text={L(lang, "100 USDC", "100 USDC")} s={24} op={e} />
      <g opacity={seg(p, 0.5, 0.75)}>
        <ellipse cx={300} cy={384} rx={46} ry={10} fill={INK} />
        <Coin x={300} y={lerp(318, 372, seg(p, 0.6, 0.95))} r={12} label="$" />
        <T x={360} y={392} s={24} w={800} fill={RISK_D}>
          {L(lang, "< 5 USDC = mất", "< 5 USDC = lost")}
        </T>
      </g>
    </g>
  );
}

function Climb({ p, e, lang }: P) {
  const Y0 = 190;
  const pp = (pct: number) => Y0 - pct * 9;
  const route: [number, number][] = [
    [40, pp(0)], [110, pp(1.2)], [170, pp(2)], [230, pp(0.4)], [290, pp(-2)], [340, pp(-1)], [400, pp(-8)], [450, pp(-6)], [520, pp(-18.75)], [560, pp(-21)],
  ];
  const k = seg(p, 0.02, 0.95) || (e >= 1 ? 0.05 : 0);
  const [x, y] = along(route, k);
  const pct = (Y0 - y) / 9;
  const liqY = pp(-18.75);
  const dead = y >= liqY - 1;
  const pnl = dead ? -100 : pct * 5;
  const sign = pnl >= 0 ? "+" : "−";
  const val = `${sign}${Math.abs(pnl).toFixed(0)} USD`;
  return (
    <g>
      <defs>
        <Hatch id="hz-climb" />
      </defs>
      <rect x={0} y={liqY} width={W} height={H - liqY} fill="url(#hz-climb)" />
      <line x1={0} x2={W} y1={liqY} y2={liqY} stroke={RISK_D} strokeWidth={3} strokeDasharray="10 8" />
      <T x={20} y={liqY + 30} s={24} w={800} fill={RISK_D}>
        {L(lang, "−19%: sàn đóng lệnh", "−19%: the bet is closed")}
      </T>
      <line x1={0} x2={W} y1={Y0} y2={Y0} stroke={INK} strokeWidth={2} strokeDasharray="4 8" opacity={0.4} />
      <T x={20} y={Y0 + 34} s={24} w={700} op={0.7}>
        {L(lang, "giá lúc Vy vào lệnh", "price when Vy entered")}
      </T>
      <path d={path(route)} fill="none" stroke={INK} strokeWidth={3} opacity={0.15} />
      <path d={path(partial(route, k))} fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" />
      <Person x={x} y={y} s={0.9} />
      <g transform="translate(330 28)">
        <rect width={250} height={80} rx={16} fill={pnl >= 0 ? SAFE : dead ? RISK_D : "#d7643f"} />
        <T x={18} y={32} s={24} w={700} fill="#fff">
          {L(lang, "Lãi / lỗ của Vy", "Vy's gain / loss")}
        </T>
        <T x={18} y={66} s={30} w={900} fill="#fff">
          {dead ? L(lang, "≈ −100 USD", "≈ −$100") : val}
        </T>
      </g>
      <T x={30} y={60} s={24} w={800}>
        {L(lang, `Bitcoin ${pct >= 0 ? "+" : "−"}${Math.abs(dead ? 18.75 : pct).toFixed(1).replace(".", lang === "vi" ? "," : ".")}%`, `Bitcoin ${pct >= 0 ? "+" : "−"}${Math.abs(dead ? 18.75 : pct).toFixed(1)}%`)}
      </T>
    </g>
  );
}

function Fees({ p, e, lang }: P) {
  const gates = [
    { x: 120, top: "0,045%", sub: L(lang, "mở / đóng", "open / close") },
    { x: 300, top: L(lang, "mỗi giờ", "hourly"), sub: L(lang, "phí giữ lệnh", "holding fee") },
    { x: 480, top: "1 USDC", sub: L(lang, "rút về ví", "withdraw") },
  ];
  const vx = lerp(20, 580, seg(p, 0.02, 0.98));
  const ang = p * 720;
  return (
    <g>
      <Mountains y={300} op={0.6} />
      <path d="M0 300 L600 300" stroke={INK} strokeWidth={4} />
      {gates.map((g, i) => {
        const passed = vx > g.x;
        return (
          <g key={i} opacity={e}>
            <path d={`M${g.x - 50} 300 V190 Q${g.x} 140 ${g.x + 50} 190 V300`} fill="none" stroke={INK} strokeWidth={8} />
            <rect x={g.x - 62} y={92} width={124} height={44} rx={12} fill={passed ? INK : PAPER} stroke={INK} strokeWidth={3} />
            <T x={g.x} y={122} s={lang === "vi" ? 22 : 22} w={900} a="middle" fill={passed ? MINT : INK}>
              {lang === "en" && i === 0 ? "0.045%" : g.top}
            </T>
            <T x={g.x} y={340} s={24} w={800} a="middle">
              {g.sub}
            </T>
            {i === 1 && (
              <g transform={`translate(${g.x} 236)`}>
                <circle r={26} fill={PAPER} stroke={INK} strokeWidth={4} />
                <line x1={0} y1={0} x2={0} y2={-17} stroke={INK} strokeWidth={4} strokeLinecap="round" transform={`rotate(${ang})`} />
                <line x1={0} y1={0} x2={11} y2={0} stroke={INK} strokeWidth={4} strokeLinecap="round" transform={`rotate(${ang / 12})`} />
              </g>
            )}
            {passed && <Coin x={g.x + 30} y={lerp(250, 292, clamp((vx - g.x) / 60))} r={10} label="$" />}
          </g>
        );
      })}
      <Person x={vx} y={300} s={1.1} />
      <T x={300} y={398} s={24} w={800} a="middle" op={0.85}>
        {L(lang, "Lệnh 500 USD: phí mở ≈ 0,23 USD", "A $500 bet: opening fee ≈ $0.23")}
      </T>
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

function Bag({ x, y, c = AMBER, label }: { x: number; y: number; c?: string; label?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-22 0 Q-26 40 0 42 Q26 40 22 0 Q14 -8 0 -8 Q-14 -8 -22 0Z" fill={c} stroke={INK} strokeWidth={3} />
      {label && (
        <text y={27} fontSize={22} fontWeight={900} textAnchor="middle" fill={INK}>
          {label}
        </text>
      )}
    </g>
  );
}

function Margin({ p, e, lang }: P) {
  const f = smooth(seg(p, 0.25, 0.75));
  const drop = f * 200;
  return (
    <g>
      {/* isolated */}
      <rect x={16} y={20} width={276} height={380} rx={20} fill={PAPER} stroke={INK} strokeWidth={2.5} />
      <T x={154} y={58} s={26} w={900} a="middle">
        {L(lang, "RIÊNG", "SEPARATE")}
      </T>
      <T x={154} y={84} s={24} w={600} a="middle" op={0.75}>
        Isolated
      </T>
      <line x1={40} x2={268} y1={104} y2={104} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      {[80, 154, 228].map((x, i) => {
        const d = i === 2 ? drop : 0;
        return (
          <g key={i} opacity={i === 2 ? 1 - f * 0.6 : 1}>
            {(i !== 2 || f < 0.05) && <line x1={x} x2={x} y1={104} y2={170} stroke={INK} strokeWidth={3} />}
            <Bag x={x} y={178 + d} c={i === 2 ? RISK : AMBER} label={i === 2 ? "−" : "$"} />
          </g>
        );
      })}
      <Pill x={154} y={372} text={L(lang, "mất 1 túi", "lose 1 bag")} bg={SAFE} fg="#fff" s={24} op={e} />
      {/* cross */}
      <rect x={308} y={20} width={276} height={380} rx={20} fill={PAPER} stroke={INK} strokeWidth={2.5} />
      <T x={446} y={58} s={26} w={900} a="middle">
        {L(lang, "CHUNG", "SHARED")}
      </T>
      <T x={446} y={84} s={24} w={600} a="middle" op={0.75}>
        Cross
      </T>
      <line x1={332} x2={560} y1={104} y2={104} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <g transform={`translate(0 ${drop})`} opacity={1 - f * 0.5}>
        {f < 0.05 && <line x1={446} x2={446} y1={104} y2={140} stroke={INK} strokeWidth={3} />}
        <path d="M372 170 Q446 132 520 170" fill="none" stroke={INK} strokeWidth={3} />
        {[372, 446, 520].map((x, i) => (
          <Bag key={i} x={x} y={178} c={i === 1 ? RISK : AMBER} label={i === 1 ? "−" : "$"} />
        ))}
      </g>
      <Pill x={446} y={372} text={L(lang, "mất cả ví", "lose everything")} bg={RISK_D} fg="#fff" s={24} op={e} />
    </g>
  );
}

function Scam({ p, e, lang, reduced, active }: P) {
  const t = useClock(active, reduced, 24);
  const hl = seg(p, 0.15, 0.5);
  const bob = Math.sin(t * 2) * 4;
  return (
    <g>
      {/* real */}
      <g transform="translate(24 46)" opacity={e}>
        <rect width={552} height={66} rx={33} fill={PAPER} stroke={SAFE} strokeWidth={4} />
        <circle cx={36} cy={33} r={16} fill={SAFE} />
        <path d="M28 33 l6 6 l10 -12" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />
        <T x={66} y={43} s={27} w={800}>
          app.hyperliquid.xyz
        </T>
      </g>
      {/* fake */}
      <g transform="translate(24 150)" opacity={e}>
        <rect width={552} height={66} rx={33} fill={PAPER} stroke={RISK_D} strokeWidth={4} />
        <circle cx={36} cy={33} r={16} fill={RISK_D} />
        <path d="M29 26 l14 14 M43 26 l-14 14" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
        <text x={66} y={43} fontSize={27} fontWeight={800} fill={INK}>
          app.hyper<tspan fill={hl > 0.5 ? RISK_D : INK} textDecoration={hl > 0.5 ? "underline" : undefined}>I</tspan>iquid.xyz
        </text>
        <g opacity={hl}>
          <T x={552} y={100} s={24} w={800} fill={RISK_D} a="end">
            {L(lang, "chữ I hoa, không phải l", "capital I, not l")}
          </T>
        </g>
      </g>
      {/* fake popup */}
      <g transform={`translate(30 ${262 + bob})`} opacity={seg(p, 0.35, 0.65)}>
        <rect width={540} height={128} rx={18} fill="#fff" stroke={INK} strokeWidth={3} />
        <T x={24} y={42} s={24} w={800}>
          {L(lang, "Hỗ trợ: nhập 12 từ khôi phục ví", "Support: type your 12 recovery words")}
        </T>
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={24 + i * 126} y={64} width={110} height={36} rx={8} fill={SAND} />
        ))}
        <g opacity={seg(p, 0.65, 0.85)}>
          <line x1={10} y1={10} x2={530} y2={118} stroke={RISK_D} strokeWidth={8} strokeLinecap="round" />
          <line x1={530} y1={10} x2={10} y2={118} stroke={RISK_D} strokeWidth={8} strokeLinecap="round" />
        </g>
      </g>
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

function Adl({ p, e, lang }: P) {
  const cut = smooth(seg(p, 0.35, 0.75));
  const tilt = lerp(-12, 0, cut);
  return (
    <g>
      <path d="M270 380 L300 330 L330 380Z" fill={INK} />
      <g transform={`rotate(${tilt} 300 330)`}>
        <rect x={60} y={322} width={480} height={14} rx={7} fill={INK} />
        {/* losers (left, heavy) */}
        {[100, 150, 200].map((x, i) => (
          <Person key={i} x={x} y={322} s={0.85} c={RISK_D} pack={null} />
        ))}
        {/* winner (right) */}
        <Person x={470} y={322} s={1} c={SAFE} pack={null} wave={1} />
        {Array.from({ length: 6 }, (_, i) => {
          const gone = i >= 3 && cut > 0.4;
          return gone ? null : <Coin key={i} x={520} y={306 - i * 18} r={11} label="$" />;
        })}
      </g>
      {/* coins moving to the losers' side */}
      {cut > 0.4 && cut < 1 && [0, 1, 2].map((i) => <Coin key={i} x={lerp(520, 160, seg(cut, 0.4 + i * 0.1, 0.9))} y={lerp(240, 280, seg(cut, 0.4, 0.9)) - i * 18} r={11} label="$" />)}
      {/* scissors */}
      <g transform={`translate(${lerp(600, 540, seg(p, 0.2, 0.4))} 228) rotate(${cut * 30})`} opacity={seg(p, 0.2, 0.35)}>
        <circle cx={-14} cy={18} r={11} fill="none" stroke={INK} strokeWidth={4} />
        <circle cx={14} cy={18} r={11} fill="none" stroke={INK} strokeWidth={4} />
        <path d="M-8 9 L18 -34 M8 9 L-18 -34" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      </g>
      <T x={140} y={392} s={24} w={800} a="middle" fill={RISK_D} op={e}>
        {L(lang, "người thua", "losers")}
      </T>
      <T x={480} y={392} s={24} w={800} a="middle" fill={SAFE} op={e}>
        {L(lang, "người thắng", "winners")}
      </T>
      <g opacity={seg(p, 0.15, 0.3)}>
        <path d="M70 120 Q160 150 220 124" stroke={MOSS} strokeWidth={3} fill="none" />
        <path d="M236 128 Q300 150 360 122" stroke={MOSS} strokeWidth={3} fill="none" />
        <T x={60} y={84} s={24} w={800}>
          {L(lang, "Lưới HLP rách", "HLP net torn")}
        </T>
      </g>
      <g opacity={seg(p, 0.7, 0.9)}>
        <Pill x={420} y={110} text={L(lang, "Lãi bị cắt bớt", "Gains cut back")} bg={RISK_D} fg="#fff" s={24} />
      </g>
    </g>
  );
}

function Hazards({ p, e, lang }: P) {
  const cards = [
    { t: [L(lang, "Tin tặc", "Hackers"), L(lang, "12/2024:", "Dec 2024:"), L(lang, "chỉ 4 máy", "4 machines")], icon: "hack" },
    { t: [L(lang, "Cây cầu", "The bridge"), L(lang, "giữ tiền", "holds the"), L(lang, "nạp vào sàn", "deposits")], icon: "bridge" },
    { t: [L(lang, "Luật pháp", "The rules"), L(lang, "còn chưa rõ", "still unclear"), L(lang, "ở nhiều nước", "in many places")], icon: "law" },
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
                  <line x1={0} y1={-50} x2={0} y2={46} stroke={INK} strokeWidth={6} />
                  <line x1={-56} y1={-34} x2={56} y2={-34} stroke={INK} strokeWidth={6} />
                  <path d="M-56 -34 L-74 10 H-38Z M56 -34 L38 10 H74Z" fill={AMBER} stroke={INK} strokeWidth={3} />
                  <rect x={-26} y={46} width={52} height={10} rx={4} fill={INK} />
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
  updown: UpDown,
  rope: Rope,
  ledger: Ledger,
  board: Board,
  oil: Oil,
  whale: Whale,
  deposit: Deposit,
  climb: Climb,
  fees: Fees,
  cliff: Cliff,
  margin: Margin,
  scam: Scam,
  team: Team,
  validators: Validators,
  net: Net,
  origin: Origin,
  airdrop: Airdrop,
  crash: Crash,
  jelly: Jelly,
  adl: Adl,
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
