"use client";
/**
 * One drawing per screen, in a 600 × 420 SVG space inside the vault plate.
 * q = how far the drawing has played (0 → 1): it plays by itself and scrolling pushes it ahead.
 * Recurring cast: the VAULT (steel safe with orange coins), the BOOK (green ledger page) and anh Khang.
 * Labels are never smaller than 24 units so they stay readable on a 390px phone.
 */
import type { ReactNode } from "react";
import type { SceneKey, Tone } from "@/data/story";
import type { Lang } from "@/lib/i18n";
import { asset } from "@/lib/asset";
import { useClock, seg, smooth, lerp } from "@/hooks/useTime";

export const INK = "#2a1e10";
export const SOFT = "#5e4a30";
export const ORANGE = "#f39a1e";
export const ORANGE_D = "#b5620a";
export const STEEL = "#6b7077";
export const STEEL_D = "#3d4147";
export const STEEL_L = "#c9cdd2";
export const PAPER = "#fffaf0";
export const GREEN = "#2b6a3f";
export const GREEN_L = "#d7ebd9";
export const RED = "#a8301c";
export const RED_L = "#f6d3c9";
export const AMBER = "#7a5600";
export const AMBER_L = "#ffe8a3";

type P = { q: number; lang: Lang; reduced: boolean; active: boolean; tone: Tone };
const L = (lang: Lang, vi: string, en: string) => (lang === "vi" ? vi : en);
const ap = (q: number, a: number, b: number) => smooth(seg(q, a, b));

/* ---------------- primitives ---------------- */

export function tw(text: string, s: number, bold = false) {
  let n = 0;
  for (const ch of text) n += /[mwMW]/.test(ch) ? 0.86 : /[A-ZĐÂÊÔƠƯ0-9@%₿]/.test(ch) ? 0.68 : /[\s]/.test(ch) ? 0.27 : /[.,:·'’!|()/]/.test(ch) ? 0.3 : /[iljtfrỉịìíĩ]/.test(ch) ? 0.34 : 0.6;
  return n * s * (bold ? 1.07 : 1);
}

function T({ x, y, children, s = 26, w = 700, fill = INK, a = "start", op = 1, mono = false }: { x: number; y: number; children: ReactNode; s?: number; w?: number; fill?: string; a?: "start" | "middle" | "end"; op?: number; mono?: boolean }) {
  return (
    <text x={x} y={y} fontSize={s} fontWeight={w} fill={fill} textAnchor={a} opacity={op} fontFamily={mono ? "var(--font-mono)" : undefined}>
      {children}
    </text>
  );
}

export function Coin({ x, y, r = 14, op = 1 }: { x: number; y: number; r?: number; op?: number }) {
  return (
    <g opacity={op}>
      <circle cx={x} cy={y} r={r} fill={ORANGE} stroke={ORANGE_D} strokeWidth={Math.max(2, r * 0.16)} />
      <text x={x} y={y + r * 0.42} fontSize={r * 1.15} fontWeight={800} fill="#fff" textAnchor="middle">
        ₿
      </text>
    </g>
  );
}

/** coins stacked inside a box, filling from the bottom. level 0 → 1 */
function Hoard({ x, y, w, h, level, r = 13 }: { x: number; y: number; w: number; h: number; level: number; r?: number }) {
  const d = r * 2 + 2;
  const cols = Math.max(1, Math.floor(w / d));
  const rows = Math.max(1, Math.floor(h / (d * 0.86)));
  const n = Math.round(level * cols * rows);
  const out: ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const row = Math.floor(i / cols);
    const col = i % cols;
    const off = row % 2 ? d / 2 : 0;
    const cx = x + r + 1 + col * d + off;
    if (cx + r > x + w) continue;
    out.push(<Coin key={i} x={cx} y={y + h - r - 1 - row * d * 0.86} r={r} />);
  }
  return <g>{out}</g>;
}

/**
 * The vault. level = how full (0 → 1). open = door swing (0 shut → 1 wide open).
 * The door hinges on the left; when shut you see the dial, when open you see the coins.
 */
export function Vault({ x, y, w, h, level = 1, open = 0, r = 12, plate, plateColor = STEEL_D, glow }: { x: number; y: number; w: number; h: number; level?: number; open?: number; r?: number; plate?: string; plateColor?: string; glow?: string }) {
  const ix = x + 12;
  const iy = y + 12;
  const iw = w - 24;
  const ih = h - 24;
  const dw = iw * (1 - open * 0.9);
  return (
    <g>
      {glow && <rect x={x - 6} y={y - 6} width={w + 12} height={h + 12} rx={22} fill="none" stroke={glow} strokeWidth={5} />}
      <rect x={x + 14} y={y + h - 2} width={20} height={14} rx={3} fill={STEEL_D} />
      <rect x={x + w - 34} y={y + h - 2} width={20} height={14} rx={3} fill={STEEL_D} />
      <rect x={x} y={y} width={w} height={h} rx={18} fill={STEEL} />
      <rect x={ix} y={iy} width={iw} height={ih} rx={10} fill="#24272b" />
      <Hoard x={ix + 8} y={iy + 8} w={iw - 16} h={ih - 12} level={level} r={r} />
      {/* door */}
      {dw > 2 && (
        <g>
          <rect x={ix} y={iy} width={dw} height={ih} rx={10} fill={STEEL_L} stroke={STEEL_D} strokeWidth={3} />
          {dw > iw * 0.5 && (
            <g opacity={seg(dw / iw, 0.5, 0.9)}>
              <circle cx={ix + dw / 2} cy={iy + ih / 2} r={Math.min(iw, ih) * 0.2} fill="#e8eaec" stroke={STEEL_D} strokeWidth={4} />
              <circle cx={ix + dw / 2} cy={iy + ih / 2} r={Math.min(iw, ih) * 0.06} fill={STEEL_D} />
              {[0, 1, 2, 3].map((i) => {
                const a = (i * Math.PI) / 2 + 0.4;
                const rr = Math.min(iw, ih) * 0.2;
                return <line key={i} x1={ix + dw / 2} y1={iy + ih / 2} x2={ix + dw / 2 + Math.cos(a) * rr} y2={iy + ih / 2 + Math.sin(a) * rr} stroke={STEEL_D} strokeWidth={4} strokeLinecap="round" />;
              })}
              <rect x={ix + dw - 22} y={iy + ih / 2 - 26} width={10} height={52} rx={5} fill={STEEL_D} />
            </g>
          )}
        </g>
      )}
      {plate && (
        <g>
          <rect x={x + w / 2 - tw(plate, 24, true) / 2 - 14} y={y - 20} width={tw(plate, 24, true) + 28} height={36} rx={8} fill={plateColor} />
          <T x={x + w / 2} y={y + 6} s={24} fill="#fff" a="middle">
            {plate}
          </T>
        </g>
      )}
    </g>
  );
}

/** a ledger page with ruled lines */
function Book({ x, y, w, h, title, rows, k = 1, accent = GREEN }: { x: number; y: number; w: number; h: number; title: string; rows: { l: string; r: string; c?: string }[]; k?: number; accent?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={PAPER} stroke={accent} strokeWidth={3} />
      <rect x={x} y={y} width={w} height={44} rx={10} fill={accent} />
      <rect x={x} y={y + 30} width={w} height={14} fill={accent} />
      <T x={x + 16} y={y + 31} s={24} fill="#fff">
        {title}
      </T>
      {rows.map((r, i) => {
        const o = seg(k, i / rows.length, (i + 0.8) / rows.length);
        return (
          <g key={i} opacity={o}>
            <line x1={x + 12} x2={x + w - 12} y1={y + 44 + (i + 1) * 46} y2={y + 44 + (i + 1) * 46} stroke="rgba(43,106,63,.25)" strokeWidth={2} />
            <T x={x + 16} y={y + 44 + (i + 1) * 46 - 13} s={24} w={600} fill={SOFT}>
              {r.l}
            </T>
            <T x={x + w - 16} y={y + 44 + (i + 1) * 46 - 13} s={26} fill={r.c ?? INK} a="end" mono>
              {r.r}
            </T>
          </g>
        );
      })}
    </g>
  );
}

function Stamp({ x, y, text, k = 1, color = RED, rot = -8, s = 30 }: { x: number; y: number; text: string; k?: number; color?: string; rot?: number; s?: number }) {
  if (k <= 0) return null;
  const w = tw(text, s, true) + 34;
  const sc = 1 + (1 - k) * 0.9;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${sc})`} opacity={Math.min(1, k * 1.6)}>
      <rect x={-w / 2} y={-s * 0.95} width={w} height={s * 1.9} rx={8} fill="rgba(255,255,255,.88)" stroke={color} strokeWidth={4.5} />
      <T x={0} y={s * 0.36} s={s} fill={color} a="middle" w={900}>
        {text}
      </T>
    </g>
  );
}

function Person({ x, y, s = 1, color = "#3a6ea5", label, op = 1 }: { x: number; y: number; s?: number; color?: string; label?: string; op?: number }) {
  return (
    <g opacity={op}>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <circle cx={0} cy={-58} r={20} fill="#f1c9a5" />
        <path d="M-20 -66 Q0 -88 20 -66 Q14 -78 0 -79 Q-14 -78 -20 -66Z" fill="#2a1e10" />
        <path d="M-32 0 Q-32 -34 0 -34 Q32 -34 32 0Z" fill={color} />
      </g>
      {label && (
        <T x={x} y={y + 30 * s} s={24} a="middle">
          {label}
        </T>
      )}
    </g>
  );
}

function Key({ x, y, s = 1, color = ORANGE_D, rot = 0 }: { x: number; y: number; s?: number; color?: string; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <circle cx={0} cy={0} r={14} fill="none" stroke={color} strokeWidth={7} />
      <path d="M14 0H54M42 0V12M52 0V10" stroke={color} strokeWidth={7} strokeLinecap="round" />
    </g>
  );
}

function Arrow({ x1, y1, x2, y2, k = 1, color = SOFT, w = 4, dash }: { x1: number; y1: number; x2: number; y2: number; k?: number; color?: string; w?: number; dash?: boolean }) {
  const ex = lerp(x1, x2, k);
  const ey = lerp(y1, y2, k);
  const a = Math.atan2(y2 - y1, x2 - x1);
  if (k <= 0.02) return null;
  return (
    <g>
      <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={color} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash ? "8 10" : undefined} />
      <path d={`M${ex} ${ey} l${-14 * Math.cos(a - 0.5)} ${-14 * Math.sin(a - 0.5)} M${ex} ${ey} l${-14 * Math.cos(a + 0.5)} ${-14 * Math.sin(a + 0.5)}`} stroke={color} strokeWidth={w} strokeLinecap="round" />
    </g>
  );
}

function Bar({ x, y, w, h, k, fill, bg = "rgba(42,30,16,.08)", r = 8 }: { x: number; y: number; w: number; h: number; k: number; fill: string; bg?: string; r?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={r} fill={bg} />
      {k > 0.005 && <rect x={x} y={y} width={Math.max(r * 2, w * k)} height={h} rx={r} fill={fill} />}
    </g>
  );
}

const Logo = ({ x, y, w, op = 1 }: { x: number; y: number; w: number; op?: number }) => <image href={asset("/mtgox-logo.png")} x={x} y={y} width={w} height={(w * 541) / 1132} opacity={op} />;

/* ---------------- scenes ---------------- */

function Biggest({ q, lang }: P) {
  const k = ap(q, 0.15, 0.75);
  const share = 0.7 * k;
  return (
    <g>
      <Logo x={150} y={34} w={300} op={ap(q, 0, 0.2)} />
      <T x={300} y={222} s={26} w={600} fill={SOFT} a="middle" op={ap(q, 0.08, 0.25)}>
        {L(lang, "Lượt mua bán bitcoin, đầu 2013", "Bitcoin trades, early 2013")}
      </T>
      <rect x={50} y={244} width={500} height={70} rx={14} fill="rgba(42,30,16,.1)" />
      <rect x={50} y={244} width={Math.max(28, 500 * share)} height={70} rx={14} fill={ORANGE} />
      {Array.from({ length: 9 }, (_, i) => (
        <line key={i} x1={50 + (i + 1) * 50} x2={50 + (i + 1) * 50} y1={244} y2={314} stroke="rgba(255,255,255,.5)" strokeWidth={2} />
      ))}
      <T x={66} y={290} s={32} fill="#fff" op={seg(k, 0.4, 0.7)}>
        Mt. Gox {Math.round(share * 100)}%+
      </T>
      <T x={300} y={362} s={26} w={600} fill={SOFT} a="middle" op={ap(q, 0.75, 0.95)}>
        {L(lang, "Các sàn khác cộng lại: chưa tới 30%", "All other exchanges: under 30%")}
      </T>
    </g>
  );
}

function Magic({ q, lang }: P) {
  const flip = ap(q, 0.05, 0.3);
  const sx = Math.abs(Math.cos(flip * Math.PI));
  const isCoin = flip > 0.5;
  const a1 = ap(q, 0.35, 0.55);
  const arr = ap(q, 0.55, 0.75);
  const a2 = ap(q, 0.7, 0.9);
  return (
    <g>
      <g transform={`translate(110 120) scale(${sx} 1)`}>
        {isCoin ? (
          <Coin x={0} y={0} r={62} />
        ) : (
          <g>
            <rect x={-56} y={-80} width={112} height={160} rx={12} fill="#6b3f1d" stroke={INK} strokeWidth={4} />
            <rect x={-44} y={-68} width={88} height={136} rx={8} fill="#a86a2c" />
            <path d="M0 -36 L10 -10 L38 -10 L16 6 L24 34 L0 18 L-24 34 L-16 6 L-38 -10 L-10 -10Z" fill="#f6d79a" />
          </g>
        )}
      </g>
      <T x={110} y={238} s={24} w={600} fill={SOFT} a="middle" op={ap(q, 0.05, 0.2)}>
        {isCoin ? "2010 · bitcoin" : L(lang, "thẻ bài", "trading card")}
      </T>
      {/* McCaleb → Karpelès */}
      <g opacity={a1}>
        <circle cx={300} cy={118} r={56} fill="#d9d3c6" stroke={INK} strokeWidth={3} />
        <T x={300} y={130} s={34} fill={SOFT} a="middle">
          JM
        </T>
        <T x={300} y={208} s={26} a="middle">
          Jed McCaleb
        </T>
        <T x={300} y={240} s={24} w={600} fill={SOFT} a="middle">
          2010
        </T>
      </g>
      <Arrow x1={366} y1={118} x2={420} y2={118} k={arr} color={ORANGE_D} w={5} />
      <g opacity={a2}>
        <defs>
          <clipPath id="kp-clip">
            <circle cx={494} cy={118} r={60} />
          </clipPath>
        </defs>
        <image href={asset("/karpeles.jpg")} x={428} y={58} width={132} height={122} clipPath="url(#kp-clip)" preserveAspectRatio="xMidYMid slice" />
        <circle cx={494} cy={118} r={60} fill="none" stroke={INK} strokeWidth={3} />
        <T x={494} y={208} s={26} a="middle">
          Mark Karpelès
        </T>
        <T x={494} y={240} s={24} w={600} fill={SOFT} a="middle">
          {L(lang, "mua lại 3/2011", "bought it Mar 2011")}
        </T>
      </g>
      <g opacity={ap(q, 0.85, 1)}>
        <rect x={60} y={292} width={480} height={84} rx={14} fill={PAPER} stroke={ORANGE_D} strokeWidth={3} />
        <T x={300} y={330} s={26} a="middle" fill={ORANGE_D}>
          Magic: The Gathering
        </T>
        <T x={300} y={362} s={26} a="middle" fill={ORANGE_D}>
          Online eXchange
        </T>
      </g>
    </g>
  );
}

function Custody({ q, lang }: P) {
  const fly = ap(q, 0.15, 0.5);
  const write = ap(q, 0.45, 0.75);
  const key = ap(q, 0.7, 0.95);
  const cx = lerp(110, 290, fly);
  const cy = lerp(200, 180, fly) - Math.sin(fly * Math.PI) * 70;
  return (
    <g>
      <Person x={92} y={300} s={1.2} label={L(lang, "Bạn", "You")} />
      <Vault x={220} y={100} w={170} h={210} level={0.55} open={0.9} r={12} plate={L(lang, "Két của sàn", "Exchange vault")} />
      {fly < 1 && <Coin x={cx} y={cy} r={20} />}
      <Book x={412} y={110} w={168} h={150} title={L(lang, "Sổ ghi", "The book")} rows={[{ l: L(lang, "Bạn", "You"), r: "10" }, { l: "...", r: "..." }]} k={write} />
      <g opacity={key}>
        <Key x={240} y={356} s={0.9} />
        <T x={300} y={366} s={26}>
          {L(lang, "Sàn giữ chìa khoá", "Exchange holds key")}
        </T>
      </g>
    </g>
  );
}

function Deposit({ q, lang }: P) {
  const k = ap(q, 0.05, 0.35);
  const fly = ap(q, 0.35, 0.8);
  const mix = ap(q, 0.75, 1);
  return (
    <g>
      {/* phone */}
      <rect x={40} y={30} width={210} height={360} rx={30} fill="#1d1f22" />
      <rect x={52} y={50} width={186} height={322} rx={20} fill="#fff" />
      <Logo x={78} y={62} w={130} />
      <T x={145} y={160} s={24} w={600} fill={SOFT} a="middle">
        {L(lang, "Số dư", "Balance")}
      </T>
      <T x={145} y={210} s={44} a="middle" mono op={k}>
        {(10 * k).toFixed(2).replace(".", lang === "vi" ? "," : ".")}
      </T>
      <T x={145} y={242} s={24} w={600} fill={SOFT} a="middle">
        BTC
      </T>
      {[L(lang, "Mua", "Buy"), L(lang, "Bán", "Sell"), L(lang, "Rút", "Withdraw")].map((b, i) => (
        <g key={i}>
          <rect x={62} y={268 + i * 34} width={166} height={28} rx={8} fill={i === 2 ? GREEN : "#efe7d6"} />
          <T x={145} y={290 + i * 34} s={24} a="middle" fill={i === 2 ? "#fff" : INK}>
            {b}
          </T>
        </g>
      ))}
      {/* the coins go into the shared vault */}
      <Vault x={350} y={90} w={210} h={220} level={0.45 + 0.12 * fly} open={0.92} r={12} plate={L(lang, "Két chung", "Shared vault")} />
      {Array.from({ length: 5 }, (_, i) => {
        const t = seg(fly, i * 0.12, i * 0.12 + 0.5);
        if (t <= 0 || t >= 1) return null;
        const x = lerp(240, 440, t);
        const y = lerp(200, 260, t) - Math.sin(t * Math.PI) * 90;
        return <Coin key={i} x={x} y={y} r={16} />;
      })}
      <T x={455} y={358} s={24} w={600} fill={SOFT} a="middle" op={mix}>
        {L(lang, "trộn chung với", "mixed with")}
      </T>
      <T x={455} y={390} s={24} w={600} fill={SOFT} a="middle" op={mix}>
        {L(lang, "tiền người khác", "everyone else's")}
      </T>
    </g>
  );
}

function TwoNums({ q, lang }: P) {
  const a = ap(q, 0.05, 0.35);
  const b = ap(q, 0.4, 0.8);
  const vaultB = 1 - 0.55 * b;
  const row = (y: number, vk: number, ok: boolean, label: string, op: number) => (
    <g opacity={op}>
      <T x={40} y={y} s={26}>
        {label}
      </T>
      <T x={40} y={y + 46} s={24} w={600} fill={GREEN}>
        {L(lang, "Sổ ghi", "Book")}
      </T>
      <Bar x={170} y={y + 26} w={330} h={28} k={1} fill={GREEN} />
      <T x={40} y={y + 90} s={24} w={600} fill={STEEL_D}>
        {L(lang, "Kho thật", "Vault")}
      </T>
      <Bar x={170} y={y + 70} w={330} h={28} k={vk} fill={ORANGE} />
      <g transform={`translate(540 ${y + 62})`}>
        <circle r={24} fill={ok ? GREEN : RED} />
        <path d={ok ? "M-10 0l7 7 13-14" : "M-8 -8l16 16M8 -8l-16 16"} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
  );
  return (
    <g>
      {row(48, 1, true, L(lang, "Sổ = Két: sàn khoẻ", "Book = Vault: healthy"), a)}
      {row(232, vaultB, b < 0.5, L(lang, "Sổ > Két: thiếu tiền", "Book > Vault: money missing"), ap(q, 0.3, 0.45))}
    </g>
  );
}

function Withdraw({ q, lang }: P) {
  const fly = ap(q, 0.1, 0.65);
  const lock = ap(q, 0.65, 0.9);
  return (
    <g>
      <Vault x={36} y={110} w={190} h={210} level={0.5 - 0.1 * fly} open={0.92} r={12} plate={L(lang, "Sàn", "Exchange")} />
      {Array.from({ length: 6 }, (_, i) => {
        const t = seg(fly, i * 0.1, i * 0.1 + 0.5);
        if (t <= 0 || t >= 1) return null;
        return <Coin key={i} x={lerp(200, 440, t)} y={lerp(220, 210, t) - Math.sin(t * Math.PI) * 80} r={16} />;
      })}
      {/* hardware wallet */}
      <rect x={390} y={130} width={170} height={170} rx={24} fill="#1d1f22" />
      <rect x={410} y={150} width={130} height={70} rx={10} fill="#2f3337" />
      <T x={475} y={196} s={30} fill="#fff" a="middle" mono>
        {(10 * fly).toFixed(0)} BTC
      </T>
      <circle cx={445} cy={262} r={16} fill="#2f3337" />
      <circle cx={505} cy={262} r={16} fill="#2f3337" />
      <g opacity={lock}>
        <Key x={392} y={346} s={0.9} color={GREEN} />
        <T x={452} y={355} s={24} fill={GREEN}>
          {L(lang, "Khang giữ", "Khang's key")}
        </T>
      </g>
      <T x={475} y={112} s={24} w={600} fill={SOFT} a="middle">
        {L(lang, "Ví riêng", "Own wallet")}
      </T>
    </g>
  );
}

function Cent({ q, lang }: P) {
  const k = ap(q, 0.05, 0.85);
  const pts: [number, number][] = [
    [0, 0.84], [0.1, 0.86], [0.2, 0.85], [0.3, 0.88], [0.4, 0.86], [0.5, 0.87], [0.56, 0.86], [0.6, 0.0], [0.64, 0.12], [0.72, 0.3], [0.8, 0.42], [0.9, 0.46], [1, 0.48],
  ];
  const X = (t: number) => 60 + t * 480;
  const Y = (v: number) => 340 - v * 250;
  const n = pts.filter((p) => p[0] <= k).length;
  const d = pts.slice(0, Math.max(1, n)).map((p, i) => `${i ? "L" : "M"}${X(p[0])} ${Y(p[1])}`).join(" ");
  const crashed = k >= 0.6;
  return (
    <g>
      <line x1={60} x2={540} y1={340} y2={340} stroke="rgba(42,30,16,.25)" strokeWidth={2} />
      <path d={d} fill="none" stroke={crashed ? RED : GREEN} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
      <T x={70} y={96} s={28} fill={GREEN}>
        ~17 USD
      </T>
      {crashed && (
        <g>
          <circle cx={X(0.6)} cy={Y(0)} r={10} fill={RED} />
          <T x={X(0.6) + 18} y={Y(0) - 6} s={34} fill={RED}>
            {L(lang, "0,01 USD", "$0.01")}
          </T>
          <T x={X(0.6) + 18} y={Y(0) + 26} s={24} w={600} fill={SOFT}>
            {L(lang, "chỉ trong vài phút", "within minutes")}
          </T>
        </g>
      )}
      <T x={300} y={392} s={24} w={600} fill={SOFT} a="middle">
        {L(lang, "Giá bitcoin trên Mt. Gox · 19/6/2011", "Bitcoin on Mt. Gox · 19 Jun 2011")}
      </T>
    </g>
  );
}

function Leak({ q, lang, active, reduced }: P) {
  const t = useClock(active, reduced, 24);
  const k = ap(q, 0, 1);
  const level = 0.9 - 0.65 * k;
  return (
    <g>
      {/* front: the book still says full */}
      <Book x={24} y={70} w={210} h={150} title={L(lang, "Sổ ghi", "The book")} rows={[{ l: L(lang, "Nợ khách", "Owed"), r: L(lang, "đủ", "full"), c: GREEN }, { l: L(lang, "Kiểm két", "Count"), r: L(lang, "chưa", "never"), c: RED }]} k={1} />
      <Vault x={262} y={70} w={190} h={230} level={level} open={0.92} r={12} plate={L(lang, "Két", "Vault")} />
      {/* hole and drips out the back */}
      <ellipse cx={452} cy={270} rx={9} ry={14} fill="#111" />
      {Array.from({ length: 5 }, (_, i) => {
        const ph = reduced ? i / 5 : ((t * 0.7 + i / 5) % 1);
        const x = 460 + ph * 90;
        const y = 270 + ph * ph * 80;
        return <Coin key={i} x={x} y={y} r={11} op={1 - ph * 0.6} />;
      })}
      <path d="M470 360 Q520 360 560 380" stroke={RED} strokeWidth={4} fill="none" strokeDasharray="8 8" />
      <T x={572} y={410} s={24} fill={RED} a="end">
        {L(lang, "→ kẻ gian", "→ thieves")}
      </T>
      <T x={130} y={300} s={24} w={600} fill={SOFT} a="middle">
        {L(lang, "Khách vẫn thấy đủ", "Customers see it all")}
      </T>
      <T x={130} y={334} s={24} w={700} fill={RED} a="middle" op={ap(q, 0.4, 0.7)}>
        {L(lang, "Két vơi dần", "Vault drains")}
      </T>
    </g>
  );
}

function Signs({ q, lang }: P) {
  const items = [
    { d: L(lang, "5/2013", "May 2013"), t: L(lang, "Dwolla ngừng chuyển tiền", "Dwolla stops transfers") },
    { d: L(lang, "6/2013", "Jun 2013"), t: L(lang, "Dừng rút đô la Mỹ", "USD withdrawals paused") },
    { d: L(lang, "8/2013", "Aug 2013"), t: L(lang, "Rút bitcoin trục trặc", "Bitcoin withdrawals stall") },
    { d: L(lang, "2/2014", "Feb 2014"), t: L(lang, "3.300+ bài than phiền", "3,300+ complaint posts") },
  ];
  return (
    <g>
      {items.map((it, i) => {
        const k = ap(q, 0.08 + i * 0.2, 0.25 + i * 0.2);
        const y = 34 + i * 92;
        return (
          <g key={i} opacity={k} transform={`translate(${(1 - k) * 40} 0)`}>
            <rect x={30} y={y} width={540} height={76} rx={14} fill={PAPER} stroke={i === 3 ? RED : AMBER} strokeWidth={3} />
            <rect x={30} y={y} width={128} height={76} rx={14} fill={i === 3 ? RED : AMBER} />
            <rect x={140} y={y} width={18} height={76} fill={i === 3 ? RED : AMBER} />
            <T x={94} y={y + 48} s={26} fill="#fff" a="middle">
              {it.d}
            </T>
            <T x={178} y={y + 48} s={27}>
              {it.t}
            </T>
            {/* hourglass */}
            <path d={`M532 ${y + 20} h20 l-10 18 l10 18 h-20 l10 -18z`} fill="none" stroke={SOFT} strokeWidth={3} strokeLinejoin="round" />
          </g>
        );
      })}
    </g>
  );
}

function Lock({ q, lang }: P) {
  const drop = ap(q, 0.1, 0.4);
  const grey = ap(q, 0.35, 0.5);
  const diverge = ap(q, 0.5, 0.95);
  return (
    <g>
      <rect x={40} y={150} width={280} height={96} rx={20} fill={grey > 0.5 ? "#b9b5ad" : GREEN} />
      <T x={150} y={212} s={36} fill="#fff" a="middle">
        {L(lang, "RÚT", "WITHDRAW")}
      </T>
      <g transform={`translate(290 ${lerp(-40, 130, drop)})`}>
        <rect x={-38} y={-6} width={76} height={60} rx={10} fill={RED} />
        <path d="M-22 -6 V-26 a22 22 0 0 1 44 0 V-6" fill="none" stroke={RED} strokeWidth={10} />
        <circle cx={0} cy={22} r={8} fill="#fff" />
      </g>
      <T x={190} y={300} s={30} a="middle" fill={RED} op={grey}>
        7/2/2014
      </T>
      {/* Mt. Gox price slipping below other exchanges */}
      <g opacity={ap(q, 0.45, 0.6)}>
        <T x={470} y={64} s={24} w={600} fill={SOFT} a="middle">
          {L(lang, "Giá 1 BTC", "Price of 1 BTC")}
        </T>
        <rect x={360} y={330 - 220} width={70} height={220} rx={8} fill={STEEL_L} />
        <rect x={492} y={330 - 220 * (1 - 0.55 * diverge)} width={70} height={220 * (1 - 0.55 * diverge)} rx={8} fill={ORANGE} />
        <T x={395} y={364} s={24} a="middle" w={600}>
          {L(lang, "Sàn khác", "Others")}
        </T>
        <T x={527} y={364} s={24} a="middle" w={600}>
          Mt. Gox
        </T>
      </g>
    </g>
  );
}

function Blank({ q, lang }: P) {
  const fade = ap(q, 0.2, 0.6);
  return (
    <g>
      <rect x={40} y={30} width={520} height={350} rx={16} fill="#fff" stroke={STEEL_D} strokeWidth={3} />
      <rect x={40} y={30} width={520} height={50} rx={16} fill={STEEL_L} />
      <rect x={40} y={64} width={520} height={16} fill={STEEL_L} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={70 + i * 24} cy={55} r={8} fill={["#e0695a", "#e8b84a", "#62b46b"][i]} />
      ))}
      <rect x={150} y={40} width={380} height={30} rx={8} fill="#fff" />
      <T x={166} y={64} s={24} w={600} fill={SOFT} mono>
        mtgox.com
      </T>
      <g opacity={1 - fade}>
        <Logo x={80} y={100} w={180} />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={80} y={210 + i * 36} width={[420, 360, 400, 300][i]} height={18} rx={6} fill="#ece6d8" />
        ))}
      </g>
      <g opacity={ap(q, 0.6, 0.85)}>
        <circle cx={300} cy={210} r={30} fill="none" stroke={STEEL_L} strokeWidth={8} />
        <path d="M300 180 a30 30 0 0 1 30 30" fill="none" stroke={STEEL} strokeWidth={8} strokeLinecap="round" />
        <T x={300} y={290} s={28} a="middle" fill={STEEL_D}>
          {L(lang, "Không truy cập được", "Site can't be reached")}
        </T>
      </g>
    </g>
  );
}

function Bankrupt({ q, lang }: P) {
  const open = ap(q, 0.1, 0.5);
  const st = ap(q, 0.55, 0.75);
  return (
    <g>
      <Vault x={40} y={60} w={240} h={290} level={0.02} open={open} r={12} plate={L(lang, "Két", "Vault")} glow={open > 0.9 ? RED : undefined} />
      <Book x={300} y={80} w={286} h={196} title={L(lang, "Sổ ghi · 28/2/2014", "Book · 28 Feb 2014")} rows={[{ l: L(lang, "Của khách", "Customers"), r: "744.408".replace(/\./g, lang === "vi" ? "." : ",") }, { l: L(lang, "Của sàn", "Exchange"), r: "100.000".replace(/\./g, lang === "vi" ? "." : ",") }, { l: L(lang, "Trong két", "In vault"), r: "≈ 0", c: RED }]} k={ap(q, 0.3, 0.7)} />
      <Stamp x={443} y={330} text={L(lang, "PHÁ SẢN", "BANKRUPT")} k={st} s={36} />
    </g>
  );
}

function Found({ q, lang }: P) {
  const open = ap(q, 0.1, 0.35);
  const fly = ap(q, 0.35, 0.85);
  return (
    <g>
      {/* old dusty box */}
      <g>
        <rect x={40} y={190} width={200} height={130} rx={10} fill="#8a7357" stroke={INK} strokeWidth={3} />
        <g transform={`rotate(${-open * 35} 40 190)`}>
          <rect x={34} y={168} width={212} height={30} rx={6} fill="#a38a6b" stroke={INK} strokeWidth={3} />
        </g>
        <T x={140} y={262} s={24} fill="#fff" a="middle">
          {L(lang, "Ví cũ", "Old wallet")}
        </T>
        <T x={140} y={294} s={24} w={600} fill="#fff" a="middle">
          {L(lang, "trước 6/2011", "pre-Jun 2011")}
        </T>
      </g>
      {Array.from({ length: 8 }, (_, i) => {
        const t = seg(fly, i * 0.07, i * 0.07 + 0.45);
        if (t <= 0 || t >= 1) return null;
        return <Coin key={i} x={lerp(140, 440, t)} y={lerp(190, 230, t) - Math.sin(t * Math.PI) * 120} r={16} />;
      })}
      <Vault x={350} y={110} w={210} h={240} level={0.24 * fly} open={0.92} r={12} plate={L(lang, "Két", "Vault")} />
      <T x={455} y={404} s={28} fill={GREEN} a="middle" op={ap(q, 0.8, 1)} mono>
        +200.000
      </T>
    </g>
  );
}

function Trustee({ q, lang }: P) {
  const key = ap(q, 0.2, 0.6);
  const clip = ap(q, 0.6, 0.9);
  return (
    <g>
      {/* courthouse */}
      <g>
        <path d="M30 120 L150 60 L270 120Z" fill={STEEL_L} stroke={STEEL_D} strokeWidth={3} />
        <rect x={40} y={120} width={220} height={16} fill={STEEL} />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={58 + i * 52} y={140} width={24} height={110} fill={STEEL_L} stroke={STEEL_D} strokeWidth={2} />
        ))}
        <rect x={30} y={250} width={240} height={18} fill={STEEL} />
        <T x={150} y={306} s={26} a="middle">
          {L(lang, "Toà án Tokyo", "Tokyo court")}
        </T>
      </g>
      {/* key passes to the trustee */}
      <Key x={lerp(170, 380, key)} y={lerp(200, 150, key) - Math.sin(key * Math.PI) * 50} s={0.9} />
      <Person x={470} y={250} s={1.25} color={STEEL_D} label={L(lang, "Người quản lý", "Trustee")} />
      <g opacity={clip}>
        <rect x={40} y={334} width={520} height={60} rx={12} fill={PAPER} stroke={GREEN} strokeWidth={3} />
        <T x={300} y={373} s={26} a="middle" fill={GREEN}>
          {L(lang, "20.658 người đòi lại bitcoin", "20,658 people claim bitcoin")}
        </T>
      </g>
    </g>
  );
}

function Flip({ q, lang }: P) {
  const k = ap(q, 0.05, 0.7);
  const X = (t: number) => 60 + t * 470;
  const debtY = 250;
  // value of remaining coins rises past the debt line
  const vY = (t: number) => 330 - Math.pow(t, 2.2) * 250;
  const n = 40;
  const d = Array.from({ length: Math.max(2, Math.round(n * k)) }, (_, i) => {
    const t = i / n;
    return `${i ? "L" : "M"}${X(t)} ${vY(t)}`;
  }).join(" ");
  const crossT = Math.pow(80 / 250, 1 / 2.2);
  const cross = k > crossT;
  return (
    <g>
      <line x1={60} x2={530} y1={debtY} y2={debtY} stroke={RED} strokeWidth={4} strokeDasharray="10 8" />
      <T x={530} y={debtY + 34} s={24} fill={RED} a="end">
        {L(lang, "Tổng nợ khách (giá 2014)", "Total owed (2014 prices)")}
      </T>
      <path d={d} fill="none" stroke={ORANGE} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      <T x={X(Math.min(k, 1)) - 6} y={vY(Math.min(k, 1)) - 14} s={24} fill={ORANGE_D} a="end" op={ap(q, 0.3, 0.5)}>
        {L(lang, "Giá trị bitcoin còn lại", "Value of coins left")}
      </T>
      {cross && (
        <g opacity={ap(q, 0.55, 0.7)}>
          <rect x={70} y={debtY - 110} width={230} height={46} rx={10} fill={AMBER_L} stroke={AMBER} strokeWidth={2.5} />
          <Arrow x1={300} y1={debtY - 87} x2={470} y2={debtY - 40} color={AMBER} w={3} />
          <T x={185} y={debtY - 78} s={24} a="middle" fill={AMBER}>
            {L(lang, "phần dư → cổ đông", "surplus → owners")}
          </T>
        </g>
      )}
      <g opacity={ap(q, 0.75, 0.95)}>
        <rect x={60} y={340} width={480} height={56} rx={12} fill={GREEN} />
        <T x={300} y={377} s={26} a="middle" fill="#fff">
          {L(lang, "22/6/2018: trả khách bằng bitcoin", "22 Jun 2018: repay in bitcoin")}
        </T>
      </g>
    </g>
  );
}

function Verdict({ q, lang }: P) {
  const a = ap(q, 0.05, 0.3);
  const s1 = ap(q, 0.35, 0.55);
  const s2 = ap(q, 0.55, 0.75);
  return (
    <g>
      <g opacity={a}>
        <rect x={36} y={40} width={230} height={286} rx={14} fill="#fff" stroke={INK} strokeWidth={3} />
        <image href={asset("/karpeles.jpg")} x={46} y={50} width={210} height={230} preserveAspectRatio="xMidYMid slice" />
        <T x={151} y={312} s={24} a="middle">
          Mark Karpelès
        </T>
      </g>
      <g opacity={s1}>
        <T x={430} y={66} s={24} w={600} fill={SOFT} a="middle">
          {L(lang, "Sửa dữ liệu sổ sách", "Falsifying records")}
        </T>
      </g>
      <Stamp x={430} y={112} text={L(lang, "CÓ TỘI", "GUILTY")} k={s1} s={28} rot={-4} />
      <g opacity={s2}>
        <T x={430} y={176} s={24} w={600} fill={SOFT} a="middle">
          {L(lang, "Biển thủ tiền khách", "Embezzlement")}
        </T>
      </g>
      <Stamp x={430} y={222} text={L(lang, "VÔ TỘI", "NOT GUILTY")} k={s2} s={28} rot={3} color={GREEN} />
      <g opacity={ap(q, 0.78, 0.95)}>
        <rect x={300} y={276} width={260} height={92} rx={12} fill={PAPER} stroke={SOFT} strokeWidth={2.5} />
        <T x={430} y={314} s={26} a="middle">
          {L(lang, "2,5 năm tù", "2.5 years")}
        </T>
        <T x={430} y={350} s={24} w={600} fill={SOFT} a="middle">
          {L(lang, "treo 4 năm", "suspended 4 yrs")}
        </T>
      </g>
    </g>
  );
}

function Hackers({ q, lang, active, reduced }: P) {
  const t = useClock(active, reduced, 24);
  const path = ap(q, 0.1, 0.6);
  const nodes = [
    { x: 135, y: 190, t: L(lang, "Máy chủ Mt. Gox", "Mt. Gox server"), s: "Tokyo" },
    { x: 300, y: 340, t: "BTC-e", s: L(lang, "sàn rửa tiền", "launders money") },
    { x: 465, y: 190, t: L(lang, "Môi giới", "Broker"), s: "New York" },
  ];
  const seg2 = (a: (typeof nodes)[0], b: (typeof nodes)[0], k: number) => (k > 0 ? <line x1={a.x} y1={a.y} x2={lerp(a.x, b.x, k)} y2={lerp(a.y, b.y, k)} stroke={RED} strokeWidth={4} strokeDasharray="10 8" /> : null);
  const ph = reduced ? 0.5 : (t * 0.35) % 1;
  const coinAt = ph < 0.5 ? { x: lerp(135, 300, ph * 2), y: lerp(190, 340, ph * 2) } : { x: lerp(300, 465, (ph - 0.5) * 2), y: lerp(340, 190, (ph - 0.5) * 2) };
  return (
    <g>
      {seg2(nodes[0], nodes[1], seg(path, 0, 0.5))}
      {seg2(nodes[1], nodes[2], seg(path, 0.5, 1))}
      {path >= 1 && <Coin x={coinAt.x} y={coinAt.y} r={14} />}
      {nodes.map((n, i) => (
        <g key={i} opacity={ap(q, i * 0.2, i * 0.2 + 0.2)}>
          <rect x={n.x - 115} y={n.y - 44} width={230} height={88} rx={14} fill={i === 1 ? RED : i === 0 ? STEEL_D : STEEL} />
          <T x={n.x} y={n.y - 6} s={24} fill="#fff" a="middle">
            {n.t}
          </T>
          <T x={n.x} y={n.y + 26} s={24} w={600} fill="#f5e9e2" a="middle">
            {n.s}
          </T>
        </g>
      ))}
      <g opacity={ap(q, 0.65, 0.9)}>
        <T x={300} y={52} s={28} a="middle" fill={RED} mono>
          {L(lang, "~647.000 BTC", "~647,000 BTC")}
        </T>
        <T x={300} y={84} s={24} w={600} fill={SOFT} a="middle">
          {L(lang, "Bilyuchenko · Verner (bị cáo buộc)", "Bilyuchenko · Verner (accused)")}
        </T>
      </g>
    </g>
  );
}

function NoCheck({ q, lang }: P) {
  const m = ap(q, 0.1, 0.6);
  const neq = ap(q, 0.55, 0.7);
  const fix = ap(q, 0.75, 0.95);
  const mx = lerp(150, 440, m);
  return (
    <g>
      <Book x={30} y={60} w={230} h={150} title={L(lang, "Sổ ghi", "The book")} rows={[{ l: L(lang, "Nợ khách", "Owed"), r: "744k" }, { l: L(lang, "Kiểm két", "Counted"), r: "—", c: RED }]} />
      <Vault x={345} y={50} w={200} h={200} level={0.18} open={0.92} r={11} plate={L(lang, "Két", "Vault")} />
      <T x={300} y={170} s={64} a="middle" fill={RED} op={neq}>
        ≠
      </T>
      <g transform={`translate(${mx} 150)`} opacity={1 - fix}>
        <circle r={44} fill="rgba(255,255,255,.35)" stroke={INK} strokeWidth={7} />
        <line x1={32} y1={32} x2={66} y2={66} stroke={INK} strokeWidth={12} strokeLinecap="round" />
      </g>
      <g opacity={fix}>
        <rect x={60} y={290} width={480} height={96} rx={14} fill={GREEN_L} stroke={GREEN} strokeWidth={3} />
        <circle cx={108} cy={338} r={24} fill={GREEN} />
        <path d="M97 338l8 8 15-16" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <T x={148} y={330} s={26} fill={GREEN}>
          {L(lang, "Đếm két định kỳ,", "Count the vault often,")}
        </T>
        <T x={148} y={364} s={26} fill={GREEN}>
          {L(lang, "công bố cho khách xem", "and show customers")}
        </T>
      </g>
    </g>
  );
}

function Repay({ q, lang, active, reduced }: P) {
  const t = useClock(active, reduced, 24);
  const k = ap(q, 0.05, 0.95);
  const left = Math.round(lerp(141686, 34400, k));
  const ex = ["Kraken", "Bitstamp", "Bitbank"];
  return (
    <g>
      <Vault x={30} y={80} w={210} h={250} level={0.75 - 0.57 * k} open={0.92} r={12} plate={L(lang, "Két", "Vault")} />
      <T x={135} y={378} s={28} a="middle" mono fill={STEEL_D}>
        {left.toLocaleString(lang === "vi" ? "vi-VN" : "en-US")} BTC
      </T>
      {ex.map((n, i) => {
        const y = 80 + i * 110;
        return (
          <g key={i} opacity={ap(q, 0.05 + i * 0.1, 0.2 + i * 0.1)}>
            <rect x={380} y={y} width={190} height={74} rx={14} fill={GREEN_L} stroke={GREEN} strokeWidth={3} />
            <T x={475} y={y + 46} s={26} a="middle" fill={GREEN}>
              {n}
            </T>
            {[0, 1].map((j) => {
              const ph = reduced ? 0.5 : (t * 0.5 + i * 0.33 + j * 0.5) % 1;
              return <Coin key={j} x={lerp(230, 372, ph)} y={lerp(200, y + 37, ph) - Math.sin(ph * Math.PI) * 30} r={11} op={k > 0.05 ? 1 : 0} />;
            })}
          </g>
        );
      })}
    </g>
  );
}

function Calendar({ q, lang }: P) {
  const years = ["2023", "2024", "2025", "2026", "2027"];
  const tears = ap(q, 0.05, 0.8) * 4;
  const cur = Math.min(4, Math.floor(tears));
  const part = tears - cur;
  const page = (i: number, dx = 0, dy = 0, rot = 0, op = 1) => (
    <g key={i} transform={`translate(${dx} ${dy}) rotate(${rot} 300 120)`} opacity={op}>
      <rect x={170} y={70} width={260} height={250} rx={14} fill="#fff" stroke={INK} strokeWidth={3} />
      <rect x={170} y={70} width={260} height={64} rx={14} fill={i === 4 ? GREEN : RED} />
      <rect x={170} y={118} width={260} height={16} fill={i === 4 ? GREEN : RED} />
      <T x={300} y={115} s={28} fill="#fff" a="middle">
        {L(lang, "Tháng 10", "October")}
      </T>
      <T x={300} y={232} s={96} a="middle" w={900}>
        31
      </T>
      <T x={300} y={290} s={36} a="middle" mono>
        {years[i]}
      </T>
    </g>
  );
  return (
    <g>
      {/* rings */}
      {[220, 300, 380].map((x) => (
        <rect key={x} x={x - 6} y={56} width={12} height={30} rx={6} fill={STEEL_D} />
      ))}
      {cur < 4 && page(cur + 1)}
      {page(cur, part * 160, part * 220, part * 28, 1 - part * 0.9)}
      {cur > 0 && <Stamp x={150} y={360} text={L(lang, `DỜI ${cur} LẦN`, `MOVED ${cur}×`)} k={1} s={26} rot={-6} />}
      {cur >= 4 && <Stamp x={470} y={350} text={L(lang, "HẠN MỚI", "NEW DEADLINE")} k={ap(q, 0.8, 0.95)} s={26} color={GREEN} rot={5} />}
    </g>
  );
}

function Khang({ q, lang }: P) {
  const a = ap(q, 0.05, 0.4);
  const b = ap(q, 0.45, 0.85);
  const vi = lang === "vi";
  const col = (x: number, title: string, btc: number, usd: string, k: number, color: string) => (
    <g opacity={Math.min(1, k * 2)}>
      <T x={x + 115} y={56} s={28} a="middle">
        {title}
      </T>
      {/* BTC coins stack */}
      <Hoard x={x + 20} y={80} w={90} h={190} level={(btc / 10) * k} r={13} />
      <rect x={x + 18} y={78} width={94} height={194} rx={10} fill="none" stroke="rgba(42,30,16,.2)" strokeWidth={2} />
      <T x={x + 65} y={304} s={24} a="middle" mono>
        {btc.toString().replace(".", vi ? "," : ".")} BTC
      </T>
      {/* USD bar */}
      <rect x={x + 152} y={272 - 190 * k * (usd === "90.000" || usd === "90,000" ? 1 : 0.066)} width={70} height={190 * k * (usd === "90.000" || usd === "90,000" ? 1 : 0.066)} rx={8} fill={color} />
      <T x={x + 187} y={304} s={24} a="middle" mono fill={color}>
        ${usd}
      </T>
    </g>
  );
  return (
    <g>
      {col(20, vi ? "2/2014 · mất" : "Feb 2014 · lost", 10, vi ? "6.000" : "6,000", a, RED)}
      {col(320, vi ? "7/2024 · nhận lại" : "Jul 2024 · back", 1.5, vi ? "90.000" : "90,000", b, GREEN)}
      <line x1={300} x2={300} y1={40} y2={320} stroke="rgba(42,30,16,.18)" strokeWidth={2} />
      <T x={300} y={384} s={24} w={600} fill={SOFT} a="middle" op={ap(q, 0.85, 1)}>
        {L(lang, "Ít bitcoin hơn, nhiều đô la hơn (ước tính)", "Fewer coins, more dollars (estimate)")}
      </T>
    </g>
  );
}

function Again({ q, lang }: P) {
  const a = ap(q, 0.05, 0.4);
  const b = ap(q, 0.4, 0.8);
  const v = (x: number, title: string, k: number) => (
    <g opacity={Math.min(1, k * 2)}>
      <Vault x={x} y={70} w={210} h={220} level={0.08} open={k} r={12} plate={title} />
      <rect x={x + 20} y={314} width={170} height={52} rx={10} fill={GREEN_L} stroke={GREEN} strokeWidth={2.5} />
      <T x={x + 105} y={349} s={24} a="middle" fill={GREEN}>
        {L(lang, "Sổ: vẫn đủ", "Book: full")}
      </T>
    </g>
  );
  return (
    <g>
      {v(50, "Mt. Gox · 2014", a)}
      {v(340, "FTX · 2022", b)}
      <T x={300} y={190} s={48} a="middle" fill={RED} op={ap(q, 0.75, 0.9)}>
        =
      </T>
    </g>
  );
}

function Price({ q, lang }: P) {
  const k = ap(q, 0.05, 0.8);
  const pts: [number, number][] = [[0, 0.6], [0.15, 0.62], [0.3, 0.58], [0.45, 0.64], [0.55, 0.62], [0.62, 0.3], [0.75, 0.34], [0.88, 0.32], [1, 0.36]];
  const X = (t: number) => 60 + t * 480;
  const Y = (v: number) => 330 - v * 240;
  const n = pts.filter((p) => p[0] <= k).length;
  const d = pts.slice(0, Math.max(1, n)).map((p, i) => `${i ? "L" : "M"}${X(p[0])} ${Y(p[1])}`).join(" ");
  const fell = k >= 0.62;
  return (
    <g>
      <line x1={60} x2={540} y1={330} y2={330} stroke="rgba(42,30,16,.25)" strokeWidth={2} />
      <path d={d} fill="none" stroke={fell ? RED : STEEL_D} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
      <g opacity={ap(q, 0.3, 0.5)}>
        <rect x={X(0.55) - 90} y={40} width={180} height={52} rx={10} fill={AMBER_L} stroke={AMBER} strokeWidth={2.5} />
        <T x={X(0.55)} y={74} s={24} a="middle" fill={AMBER}>
          {L(lang, "\"Sắp trả tiền\"", "\"Repaying soon\"")}
        </T>
        <line x1={X(0.55)} x2={X(0.55)} y1={92} y2={Y(0.62) - 10} stroke={AMBER} strokeWidth={2.5} strokeDasharray="6 6" />
      </g>
      {fell && (
        <g>
          <T x={540} y={Y(0.3) + 50} s={30} fill={RED} a="end">
            {L(lang, "−6,5% · 61.060 USD", "−6.5% · $61,060")}
          </T>
        </g>
      )}
      <T x={300} y={392} s={24} w={600} fill={SOFT} a="middle">
        {L(lang, "Giá bitcoin · tháng 6/2024 (minh hoạ)", "Bitcoin price · June 2024 (sketch)")}
      </T>
    </g>
  );
}

function Sum({ q, lang }: P) {
  const a = ap(q, 0.05, 0.35);
  const b = ap(q, 0.3, 0.6);
  const c = ap(q, 0.6, 0.9);
  return (
    <g>
      <g opacity={a}>
        <rect x={24} y={36} width={268} height={170} rx={16} fill={GREEN_L} stroke={GREEN} strokeWidth={3} />
        <T x={44} y={80} s={28} fill={GREEN}>
          {L(lang, "Mặt sáng", "The good")}
        </T>
        <T x={44} y={124} s={24} w={600}>
          {L(lang, "Trả bằng chính", "Repaid in bitcoin")}
        </T>
        <T x={44} y={156} s={24} w={600}>
          {L(lang, "bitcoin, giá đã tăng", "after it rose")}
        </T>
      </g>
      <g opacity={b}>
        <rect x={308} y={36} width={268} height={170} rx={16} fill={RED_L} stroke={RED} strokeWidth={3} />
        <T x={328} y={80} s={28} fill={RED}>
          {L(lang, "Mặt tối", "The bad")}
        </T>
        <T x={328} y={124} s={24} w={600}>
          {L(lang, "~650.000 BTC mất,", "~650,000 BTC gone,")}
        </T>
        <T x={328} y={156} s={24} w={600}>
          {L(lang, "chờ hơn 12 năm", "12+ years of waiting")}
        </T>
      </g>
      <g opacity={c}>
        <rect x={24} y={232} width={552} height={150} rx={16} fill={PAPER} stroke={INK} strokeWidth={3} />
        <Key x={70} y={306} s={1.1} color={ORANGE_D} />
        <T x={160} y={294} s={28}>
          {L(lang, "Sàn: để mua bán", "Exchange: to trade")}
        </T>
        <T x={160} y={336} s={28}>
          {L(lang, "Ví riêng: để cất giữ", "Own wallet: to keep")}
        </T>
      </g>
    </g>
  );
}

const MAP: Record<SceneKey, (p: P) => ReactNode> = {
  biggest: Biggest, magic: Magic, custody: Custody,
  deposit: Deposit, twonums: TwoNums, withdraw: Withdraw,
  cent: Cent, leak: Leak, signs: Signs,
  lock: Lock, blank: Blank, bankrupt: Bankrupt,
  found: Found, trustee: Trustee, flip: Flip,
  verdict: Verdict, hackers: Hackers, nocheck: NoCheck,
  repay: Repay, calendar: Calendar, khang: Khang,
  again: Again, price: Price, sum: Sum,
};

export default function Scene({ k, ...p }: { k: SceneKey } & P) {
  const C = MAP[k];
  return (
    <svg viewBox={`0 0 600 420`} className="absolute inset-0 h-full w-full" role="img" aria-hidden>
      <C {...p} />
    </svg>
  );
}
