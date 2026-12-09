"use client";
/**
 * One short conversation per screen, drawn in a 600 × 420 SVG space inside the chat window.
 * q = how far the conversation has played (0 → 1): it plays by itself and scrolling pushes it ahead.
 * Outgoing bubbles (Vy) are blue on the right; incoming ones are white on the left; grey pills are system notes.
 * Labels are never smaller than 26 units so they stay about 14px on a 390px phone.
 */
import type { ReactNode } from "react";
import type { SceneKey, Tone } from "@/data/story";
import type { Lang } from "@/lib/i18n";
import { asset } from "@/lib/asset";
import { useClock, seg, smooth } from "@/hooks/useTime";

const W = 600;
const H = 420;
const INK = "#0f1b2a";
const SOFT = "#3d5568";
const OUT = "#0070b8";
const TON = "#0088cc";
const DEEP = "#0068a8";
const SKYL = "#9fd4f2";
const PALE = "#e6f2fb";
const GREEN = "#1f6b41";
const GREEN_S = "#d3eedd";
const RED = "#a8361f";
const RED_S = "#f8dbd2";
const AMBER = "#7a5a00";
const AMBER_S = "#ffe58a";
const GREY = "#7d8e9c";
const ICE = "#dff3fb";

type P = { q: number; lang: Lang; reduced: boolean; active: boolean; tone: Tone };
const L = (lang: Lang, vi: string, en: string) => (lang === "vi" ? vi : en);
const ap = (q: number, a: number, b: number) => smooth(seg(q, a, b));

/* ---------------- primitives ---------------- */

/** rough text width for Be Vietnam Pro */
function tw(text: string, s: number, bold = false) {
  let n = 0;
  for (const ch of text) n += /[mwMW]/.test(ch) ? 0.86 : /[A-ZĐÂÊÔƠƯ0-9@%]/.test(ch) ? 0.68 : /[\s]/.test(ch) ? 0.27 : /[.,:·'’!|()/]/.test(ch) ? 0.3 : /[iljtfrỉịìíĩ]/.test(ch) ? 0.34 : 0.6;
  return n * s * (bold ? 1.07 : 1);
}

function T({ x, y, children, s = 26, w = 600, fill = INK, a = "start", op = 1 }: { x: number; y: number; children: ReactNode; s?: number; w?: number; fill?: string; a?: "start" | "middle" | "end"; op?: number }) {
  return (
    <text x={x} y={y} fontSize={s} fontWeight={w} fill={fill} textAnchor={a} opacity={op}>
      {children}
    </text>
  );
}

function TicksAt({ x, y, k = 1, color = SKYL, s = 1 }: { x: number; y: number; k?: number; color?: string; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 6l4 4 8-8" fill="none" stroke={color} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - Math.min(1, k * 2)} />
      <path d="M9 10l8-8" fill="none" stroke={color} strokeWidth={2.6} strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - Math.max(0, Math.min(1, k * 2 - 1))} />
    </g>
  );
}

/**
 * chat bubble. side "out": x is the right edge (blue, tail bottom-right); "in": x is the left edge (white, tail bottom-left).
 * k: 0 → 1 pop-in. Returns nothing visible at k = 0.
 */
function Bubble({ x, y, lines, side = "in", k = 1, s = 26, w, fill, color, bold = false, meta, ticks, header, headerColor }: { x: number; y: number; lines: string[]; side?: "in" | "out"; k?: number; s?: number; w?: number; fill?: string; color?: string; bold?: boolean; meta?: string; ticks?: number; header?: string; headerColor?: string }) {
  const lh = s * 1.3;
  const padX = 18;
  const padY = 14;
  const hh = header ? 30 : 0;
  const mh = meta || ticks !== undefined ? 26 : 0;
  const bw = w ?? Math.max(...lines.map((l) => tw(l, s, bold)), header ? tw(header, 22, true) : 0, meta ? tw(meta, 22) + (ticks !== undefined ? 30 : 0) : 0) + padX * 2;
  const bh = padY * 2 + hh + lines.length * lh + mh - (s * 1.3 - s) * 0.5;
  const x0 = side === "out" ? x - bw : x;
  const bg = fill ?? (side === "out" ? OUT : "#ffffff");
  const fg = color ?? (side === "out" ? "#ffffff" : INK);
  const r = 20;
  const tailX = side === "out" ? x0 + bw : x0;
  const sc = 0.86 + 0.14 * k;
  const ox = side === "out" ? x : x0;
  const oy = y + bh;
  if (k <= 0) return null;
  return (
    <g opacity={Math.min(1, k * 1.6)} transform={`translate(${ox} ${oy}) scale(${sc}) translate(${-ox} ${-oy})`}>
      <rect x={x0} y={y} width={bw} height={bh} rx={r} fill={bg} stroke={side === "in" && !fill ? "rgba(15,27,42,.08)" : undefined} />
      <path d={side === "out" ? `M${tailX - 16} ${y + bh - 2} Q${tailX - 2} ${y + bh} ${tailX + 9} ${y + bh + 3} Q${tailX - 1} ${y + bh - 8} ${tailX} ${y + bh - 18} Z` : `M${tailX + 16} ${y + bh - 2} Q${tailX + 2} ${y + bh} ${tailX - 9} ${y + bh + 3} Q${tailX + 1} ${y + bh - 8} ${tailX} ${y + bh - 18} Z`} fill={bg} />
      {header && (
        <text x={x0 + padX} y={y + padY + 20} fontSize={22} fontWeight={800} fill={headerColor ?? DEEP}>
          {header}
        </text>
      )}
      {lines.map((l, i) => (
        <text key={i} x={x0 + padX} y={y + padY + hh + s * 0.95 + i * lh} fontSize={s} fontWeight={bold ? 800 : 500} fill={fg}>
          {l}
        </text>
      ))}
      {(meta || ticks !== undefined) && (
        <g>
          {meta && (
            <text x={x0 + bw - padX - (ticks !== undefined ? 30 : 0)} y={y + bh - 12} fontSize={22} fontWeight={600} fill={side === "out" ? "#d6ecfa" : SOFT} textAnchor="end">
              {meta}
            </text>
          )}
          {ticks !== undefined && <TicksAt x={x0 + bw - padX - 20} y={y + bh - 28} k={ticks} color={side === "out" ? SKYL : TON} />}
        </g>
      )}
    </g>
  );
}

/** grey system note in the middle of the chat */
function Pill({ cx, y, text, k = 1, fill = "rgba(15,27,42,.58)", color = "#fff", s = 24, border }: { cx: number; y: number; text: string; k?: number; fill?: string; color?: string; s?: number; border?: string }) {
  const w = tw(text, s, true) + 32;
  return (
    <g opacity={k}>
      <rect x={cx - w / 2} y={y} width={w} height={s * 1.6} rx={s * 0.8} fill={fill} stroke={border} strokeWidth={border ? 2.5 : 0} />
      <text x={cx} y={y + s * 1.12} fontSize={s} fontWeight={700} fill={color} textAnchor="middle">
        {text}
      </text>
    </g>
  );
}

function Avatar({ cx, cy, r = 26, letter = "", fill = DEEP, img }: { cx: number; cy: number; r?: number; letter?: string; fill?: string; img?: string }) {
  if (img) return <image href={asset(img)} x={cx - r} y={cy - r} width={r * 2} height={r * 2} />;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} />
      <text x={cx} y={cy + r * 0.36} fontSize={r * 1.02} fontWeight={900} fill="#fff" textAnchor="middle">
        {letter}
      </text>
    </g>
  );
}

function Card({ x, y, w, h, r = 22, fill = "#fff", stroke, sw = 2, op = 1, children }: { x: number; y: number; w: number; h: number; r?: number; fill?: string; stroke?: string; sw?: number; op?: number; children?: ReactNode }) {
  return (
    <g opacity={op}>
      <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={stroke} strokeWidth={stroke ? sw : 0} />
      {children}
    </g>
  );
}

function Check({ x, y, s = 1, color = GREEN }: { x: number; y: number; s?: number; color?: string }) {
  return <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 10l7 7 15-15" fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />;
}
function Cross({ x, y, s = 1, color = RED }: { x: number; y: number; s?: number; color?: string }) {
  return <path transform={`translate(${x} ${y}) scale(${s})`} d="M2 2l16 16M18 2L2 18" fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" />;
}

/** a small computer that keeps a copy of the record */
function Keeper({ x, y, w = 70, on = 0, red = false }: { x: number; y: number; w?: number; on?: number; red?: boolean }) {
  const h = w * 0.68;
  const c = red ? RED : on > 0.5 ? GREEN : DEEP;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill="#fff" stroke={c} strokeWidth={3} />
      <rect x={x + 8} y={y + 8} width={w - 16} height={h - 22} rx={3} fill={red ? RED_S : on > 0.5 ? GREEN_S : PALE} />
      <rect x={x + w / 2 - 12} y={y + h} width={24} height={7} fill={c} />
      {on > 0.5 && !red && <Check x={x + w / 2 - 11} y={y + 8} s={0.95} />}
      {red && <Cross x={x + w / 2 - 9} y={y + 9} s={0.9} />}
    </g>
  );
}

/* ---------------- scenes ---------------- */

function Intro({ q, lang }: P) {
  const k1 = ap(q, 0, 0.12);
  const k2 = ap(q, 0.14, 0.3);
  const k3 = ap(q, 0.34, 0.46);
  const votes = Math.round(seg(q, 0.48, 0.82) * 5);
  const k4 = ap(q, 0.84, 0.96);
  return (
    <g>
      <Bubble side="out" x={576} y={18} lines={[L(lang, "TON là gì vậy anh?", "What's TON?")]} k={k1} ticks={k1} />
      <Bubble side="in" x={24} y={92} lines={L(lang, "Một cuốn sổ tiền chung,|khoảng 400 máy cùng giữ.", "One shared money record,|kept by about 400 computers.").split("|")} k={k2} />
      <Card x={24} y={214} w={330} h={192} op={k3}>
        <T x={44} y={252} s={26} w={800}>{L(lang, "Sổ chung", "Shared record")}</T>
        <T x={44} y={294} s={26} w={500} fill={SOFT}>Vy</T>
        <T x={334} y={294} s={26} w={700} a="end">12 Gram</T>
        <T x={44} y={332} s={26} w={500} fill={SOFT}>Phong</T>
        <T x={334} y={332} s={26} w={700} a="end">5 Gram</T>
        <rect x={36} y={348} width={306} height={46} rx={10} fill={k4 > 0 ? GREEN_S : PALE} />
        <T x={48} y={380} s={26} w={700} fill={k4 > 0 ? GREEN : DEEP}>Vy → Phong: 2</T>
        <T x={330} y={380} s={26} w={800} fill={k4 > 0 ? GREEN : DEEP} a="end">{votes}/6</T>
      </Card>
      <g opacity={k3}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <Keeper key={i} x={384 + (i % 2) * 100} y={222 + Math.floor(i / 2) * 64} w={72} on={i < votes ? 1 : 0} />
        ))}
      </g>
    </g>
  );
}

function Rename({ q, lang }: P) {
  const k1 = ap(q, 0, 0.14);
  const strike = ap(q, 0.22, 0.4);
  const name = "Gram · GRAM";
  const typed = name.slice(0, Math.round(seg(q, 0.44, 0.7) * name.length));
  const k4 = ap(q, 0.76, 0.92);
  const oldW = tw("Toncoin · TON", 40, true);
  return (
    <g>
      <Card x={24} y={18} w={552} h={300} op={k1}>
        <Avatar cx={66} cy={62} r={24} img="/ton-logo.png" />
        <T x={102} y={60} s={26} w={800}>TON</T>
        <T x={102} y={88} s={22} w={500} fill={SOFT}>{L(lang, "kênh tin tức", "news channel")}</T>
        <T x={48} y={146} s={26} w={600}>{L(lang, "Đồng coin đổi tên:", "The coin has a new name:")}</T>
        <T x={48} y={200} s={40} w={800} fill={SOFT}>Toncoin · TON</T>
        <line x1={44} y1={186} x2={44 + (oldW + 8) * strike} y2={186} stroke={RED} strokeWidth={5} strokeLinecap="round" />
        <T x={48} y={262} s={52} w={900} fill={DEEP}>{typed}</T>
        <T x={552} y={302} s={22} w={600} fill={SOFT} a="end">{L(lang, "15/6/2026 · đã sửa", "15 Jun 2026 · edited")}</T>
      </Card>
      <Pill cx={190} y={338} text={L(lang, "81% đồng ý", "81% in favour")} k={k4} fill={GREEN_S} color={GREEN} s={26} />
      <Pill cx={440} y={338} text={L(lang, "Không cần đổi gì", "Nothing to swap")} k={k4} fill="#fff" color={INK} s={26} border={TON} />
    </g>
  );
}

function Three({ q, lang }: P) {
  const rows = [
    { img: "/ton-logo.png", t: "TON", s: L(lang, "mạng giữ sổ tiền", "the money network"), letter: "" },
    { img: "", t: "Gram", s: L(lang, "đồng tiền của mạng", "the network's coin"), letter: "G" },
    { img: "/telegram-logo.png", t: "Telegram", s: L(lang, "ứng dụng nhắn tin", "the chat app"), letter: "" },
  ];
  return (
    <g>
      <Card x={24} y={18} w={552} h={384} />
      {rows.map((r, i) => {
        const k = ap(q, 0.08 + i * 0.22, 0.3 + i * 0.22);
        const y = 18 + i * 128;
        return (
          <g key={i} opacity={k} transform={`translate(${(1 - k) * 40} 0)`}>
            {r.img ? <Avatar cx={92} cy={y + 64} r={40} img={r.img} /> : <Avatar cx={92} cy={y + 64} r={40} letter={r.letter} fill="#1c3a5e" />}
            <T x={152} y={y + 58} s={32} w={800}>{r.t}</T>
            <T x={152} y={y + 94} s={26} w={500} fill={SOFT}>{r.s}</T>
            {i < 2 && <line x1={152} y1={y + 128} x2={556} y2={y + 128} stroke="rgba(15,27,42,.1)" strokeWidth={2} />}
          </g>
        );
      })}
      <Pill cx={470} y={300} text={L(lang, "số 1 từ 5/2026", "No. 1 since 5/2026")} k={ap(q, 0.78, 0.92)} fill={PALE} color={DEEP} s={22} />
    </g>
  );
}

function MiniApp({ q, lang }: P) {
  const k1 = ap(q, 0, 0.14);
  const k2 = ap(q, 0.16, 0.3);
  const up = ap(q, 0.34, 0.62);
  const tiles = [
    { t: L(lang, "Trò chơi", "Games") },
    { t: L(lang, "Cửa hàng", "Shop") },
    { t: L(lang, "Ví", "Wallet") },
  ];
  const sy = 420 - up * 250;
  return (
    <g>
      <Bubble side="in" x={24} y={16} lines={[L(lang, "Chơi game, mua sắm, giữ tiền", "Play, shop, keep money")]} k={k1} header="Bot" />
      <g opacity={k2}>
        <rect x={24} y={112} width={300} height={48} rx={14} fill="#fff" stroke={TON} strokeWidth={2.5} />
        <T x={174} y={145} s={26} w={800} fill={DEEP} a="middle">{L(lang, "Mở ứng dụng", "Open app")}</T>
      </g>
      <g opacity={up > 0 ? 1 : 0}>
        <rect x={16} y={sy} width={568} height={270} rx={28} fill="#fff" stroke="rgba(15,27,42,.12)" />
        <rect x={270} y={sy + 12} width={60} height={6} rx={3} fill="#c5d3df" />
        {tiles.map((t, i) => {
          const x = 40 + i * 180;
          const y = sy + 36;
          return (
            <g key={i}>
              <rect x={x} y={y} width={160} height={150} rx={20} fill={[AMBER_S, GREEN_S, PALE][i]} />
              {i === 0 && (
                <g>
                  <rect x={x + 40} y={y + 30} width={80} height={46} rx={20} fill={AMBER} />
                  <circle cx={x + 62} cy={y + 53} r={7} fill="#fff" />
                  <circle cx={x + 98} cy={y + 53} r={7} fill="#fff" />
                </g>
              )}
              {i === 1 && (
                <g>
                  <path d={`M${x + 50} ${y + 42} h60 l-6 42 h-48 Z`} fill={GREEN} />
                  <path d={`M${x + 64} ${y + 42} q16 -26 32 0`} fill="none" stroke={GREEN} strokeWidth={5} />
                </g>
              )}
              {i === 2 && (
                <g>
                  <rect x={x + 44} y={y + 28} width={72} height={52} rx={10} fill={DEEP} />
                  <rect x={x + 92} y={y + 46} width={30} height={18} rx={6} fill={SKYL} />
                </g>
              )}
              <T x={x + 80} y={y + 128} s={26} w={800} a="middle">{t.t}</T>
            </g>
          );
        })}
        <T x={300} y={sy + 232} s={24} w={600} fill={SOFT} a="middle">{L(lang, "chạy ngay trong Telegram · không cần tải", "runs inside Telegram · nothing to install")}</T>
      </g>
    </g>
  );
}

function Tap({ q, lang, active, reduced }: P) {
  const t = useClock(active, reduced);
  const pulse = reduced ? 1 : 1 + 0.04 * Math.max(0, Math.sin(t * 9));
  const pts = Math.round(seg(q, 0, 0.6) * 1240);
  const b1 = ap(q, 0.2, 0.42);
  const b2 = ap(q, 0.4, 0.66);
  const k4 = ap(q, 0.76, 0.94);
  const fl = (i: number) => ((t * 1.3 + i * 0.37) % 1);
  return (
    <g>
      <T x={40} y={50} s={26} w={700} fill={SOFT}>{L(lang, "Điểm:", "Points:")}</T>
      <T x={40 + tw(L(lang, "Điểm:", "Points:"), 26, true) + 12} y={50} s={30} w={900} fill={AMBER}>{pts.toLocaleString(lang === "vi" ? "vi-VN" : "en-US")}</T>
      <g transform={`translate(160 206) scale(${pulse})`}>
        <circle r={116} fill="#e0b52a" />
        <circle r={98} fill="#ffd24a" stroke="#c99a00" strokeWidth={6} />
        <text y={14} fontSize={46} fontWeight={900} fill="#5c4300" textAnchor="middle">{L(lang, "CHẠM", "TAP")}</text>
      </g>
      {!reduced &&
        [0, 1, 2].map((i) => (
          <T key={i} x={120 + i * 52} y={110 - fl(i) * 60} s={28} w={900} fill={AMBER} op={1 - fl(i)}>
            +1
          </T>
        ))}
      <g opacity={b1}>
        <T x={340} y={110} s={26} w={800}>Notcoin</T>
        <rect x={340} y={124} width={236 * 0.117 * b1 + 6} height={30} rx={8} fill={DEEP} />
        <T x={386} y={148} s={26} w={800} fill={DEEP}>{L(lang, "35 triệu", "35 million")}</T>
      </g>
      <g opacity={b2}>
        <T x={340} y={206} s={26} w={800}>Hamster Kombat</T>
        <rect x={340} y={220} width={236 * b2} height={30} rx={8} fill={AMBER} />
        <T x={340} y={286} s={26} w={800} fill={AMBER}>{L(lang, "300 triệu*", "300 million*")}</T>
        <T x={340} y={318} s={22} w={500} fill={SOFT}>{L(lang, "*theo nhà làm game", "*makers' claim")}</T>
      </g>
      <g opacity={k4}>
        <rect x={24} y={346} width={552} height={60} rx={16} fill={RED_S} />
        <path d="M50 362 v26 m-9 -9 l9 10 9 -10" fill="none" stroke={RED} strokeWidth={4} strokeLinecap="round" />
        <T x={80} y={385} s={24} w={800} fill={RED}>{L(lang, "Sau ngày phát coin: phần lớn vắng người", "After the handouts: most emptied out")}</T>
      </g>
    </g>
  );
}

function Ads({ q, lang }: P) {
  const k1 = ap(q, 0, 0.16);
  const k2 = ap(q, 0.2, 0.36);
  const fill = ap(q, 0.42, 0.78);
  const k4 = ap(q, 0.8, 0.95);
  return (
    <g>
      <Card x={24} y={16} w={552} h={224} op={k1}>
        <Avatar cx={64} cy={58} r={24} letter="P" />
        <T x={100} y={56} s={26} w={800}>{L(lang, "Kênh của Phong", "Phong's channel")}</T>
        <T x={100} y={84} s={22} w={500} fill={SOFT}>{L(lang, "từ 1.000 người theo dõi", "1,000+ followers")}</T>
        <rect x={44} y={106} width={420} height={14} rx={7} fill="#e3edf6" />
        <rect x={44} y={130} width={330} height={14} rx={7} fill="#e3edf6" />
        <g opacity={k2}>
          <rect x={44} y={160} width={512} height={62} rx={14} fill={PALE} stroke={TON} strokeWidth={2} />
          <rect x={58} y={174} width={112} height={34} rx={10} fill={TON} />
          <T x={114} y={199} s={22} w={800} fill="#fff" a="middle">{L(lang, "Q.cáo", "Ad")}</T>
          <T x={186} y={200} s={24} w={700} fill={DEEP}>{L(lang, "trả bằng Gram", "paid in Gram")}</T>
        </g>
      </Card>
      <T x={24} y={286} s={26} w={800}>{L(lang, "Tiền quảng cáo chia đôi", "The ad money, split")}</T>
      <rect x={24} y={304} width={552} height={60} rx={14} fill="#e3edf6" />
      <rect x={24} y={304} width={276 * fill} height={60} rx={14} fill={GREEN} />
      <rect x={300} y={304} width={276 * fill} height={60} rx={0} fill={DEEP} />
      <g opacity={k4}>
        <T x={44} y={344} s={26} w={800} fill="#fff">50% → Phong</T>
        <T x={320} y={344} s={26} w={800} fill="#fff">50% → Telegram</T>
        <T x={24} y={404} s={22} w={500} fill={SOFT}>{L(lang, "Rút không mất phí · 3/2024", "No-fee withdrawals · Mar 2024")}</T>
      </g>
    </g>
  );
}

function Wallets({ q, lang }: P) {
  const k1 = ap(q, 0.04, 0.3);
  const k2 = ap(q, 0.36, 0.62);
  const r1 = ap(q, 0.62, 0.8);
  const r2 = ap(q, 0.8, 0.96);
  return (
    <g>
      <Card x={24} y={16} w={552} h={186} op={k1} stroke="rgba(15,27,42,.08)">
        {/* a safe with the key inside */}
        <rect x={48} y={44} width={110} height={120} rx={14} fill={PALE} stroke={DEEP} strokeWidth={4} />
        <circle cx={103} cy={104} r={26} fill="none" stroke={DEEP} strokeWidth={5} />
        <image href={asset("/telegram-logo.png")} x={84} y={85} width={38} height={38} />
        <T x={180} y={70} s={26} w={800}>{L(lang, "Ví giữ hộ · @wallet", "Held for you · @wallet")}</T>
        <T x={180} y={112} s={24} w={500} fill={SOFT}>{L(lang, "Telegram giữ chìa khoá", "Telegram holds the key")}</T>
        <g opacity={r1}>
          <Check x={180} y={134} s={0.95} />
          <T x={212} y={156} s={24} w={700} fill={GREEN}>{L(lang, "Quên mật khẩu: lấy lại được", "Forgot it? Recoverable")}</T>
        </g>
      </Card>
      <Card x={24} y={218} w={552} h={186} op={k2} stroke="rgba(15,27,42,.08)">
        {/* Vy holding her own key */}
        <circle cx={103} cy={290} r={40} fill={DEEP} />
        <T x={103} y={300} s={30} w={900} fill="#fff" a="middle">Vy</T>
        <g transform="translate(118 318) rotate(-30)">
          <circle cx={0} cy={0} r={14} fill="none" stroke={AMBER} strokeWidth={6} />
          <path d="M14 0 h34 m-10 0 v10 m-10 -10 v8" stroke={AMBER} strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
        <T x={180} y={272} s={26} w={800}>{L(lang, "Ví tự giữ · Gram Wallet", "Own key · Gram Wallet")}</T>
        <T x={180} y={314} s={24} w={500} fill={SOFT}>{L(lang, "Chỉ Vy giữ chìa khoá", "Only Vy has the key")}</T>
        <g opacity={r2}>
          <Cross x={182} y={340} s={0.95} />
          <T x={212} y={358} s={24} w={700} fill={RED}>{L(lang, "Mất chìa: mất tiền", "Lose the key, lose the money")}</T>
        </g>
      </Card>
    </g>
  );
}

function Send({ q, lang }: P) {
  const k1 = ap(q, 0, 0.12);
  const k2 = ap(q, 0.16, 0.32);
  const amt = "10 USDT".slice(0, Math.round(seg(q, 0.32, 0.5) * 7));
  const press = seg(q, 0.54, 0.64);
  const k4 = ap(q, 0.66, 0.8);
  const tk = seg(q, 0.82, 1);
  return (
    <g>
      <Bubble side="in" x={24} y={14} lines={[L(lang, "Chị chuyển tiền vé phim nhé", "Send me the movie money?")]} k={k1} />
      <Card x={60} y={104} w={480} h={196} op={k2} stroke={TON}>
        <Avatar cx={104} cy={146} r={24} letter="P" />
        <T x={140} y={144} s={24} w={500} fill={SOFT}>{L(lang, "Gửi cho", "Send to")}</T>
        <T x={140} y={172} s={26} w={800}>@phong</T>
        <T x={84} y={240} s={44} w={900} fill={DEEP}>{amt || "|"}</T>
        <g transform={`translate(440 248) scale(${1 - 0.08 * Math.sin(press * Math.PI)})`}>
          <rect x={-70} y={-30} width={140} height={56} rx={28} fill={press > 0 ? OUT : TON} />
          <T x={0} y={8} s={26} w={800} fill="#fff" a="middle">{L(lang, "Gửi", "Send")}</T>
        </g>
      </Card>
      <Bubble side="out" x={576} y={316} lines={["10 USDT → @phong"]} bold k={k4} meta="21:04" ticks={tk} />
    </g>
  );
}

function Final({ q, lang, active, reduced }: P) {
  const t = useClock(active, reduced);
  const k1 = ap(q, 0, 0.16);
  const tk = seg(q, 0.18, 0.36);
  const k2 = ap(q, 0.4, 0.58);
  const k3 = ap(q, 0.64, 0.82);
  const shift = reduced ? 0 : (t * 2.5) % 1;
  return (
    <g>
      <g>
        {Array.from({ length: 8 }, (_, i) => {
          const x = 20 + (i - shift) * 76;
          return (
            <g key={i} opacity={x < 8 ? 0 : 1}>
              <rect x={x} y={20} width={62} height={76} rx={8} fill="#fff" stroke={i === 7 ? GREEN : "#b9cddd"} strokeWidth={2.5} />
              <rect x={x + 10} y={34} width={42} height={6} rx={3} fill="#d5e3ee" />
              <rect x={x + 10} y={48} width={34} height={6} rx={3} fill="#d5e3ee" />
              <rect x={x + 10} y={62} width={40} height={6} rx={3} fill="#d5e3ee" />
            </g>
          );
        })}
        <T x={300} y={128} s={24} w={700} fill={SOFT} a="middle">{L(lang, "một trang sổ mới mỗi ~0,4 giây", "a new page every ~0.4 seconds")}</T>
      </g>
      <Bubble side="out" x={576} y={150} lines={["10 USDT"]} s={34} bold k={k1} meta="21:04" ticks={tk} />
      <Bubble side="in" x={24} y={252} lines={[L(lang, "Nhận rồi, cảm ơn chị!", "Got it, thanks!")]} k={k2} />
      <g opacity={k3}>
        <rect x={90} y={346} width={420} height={54} rx={27} fill={GREEN_S} stroke={GREEN} strokeWidth={2.5} />
        <rect x={116} y={368} width={22} height={18} rx={4} fill={GREEN} />
        <path d="M120 368 v-6 a7 7 0 0 1 14 0 v6" fill="none" stroke={GREEN} strokeWidth={3.5} />
        <T x={152} y={382} s={24} w={800} fill={GREEN}>{L(lang, "Chốt hẳn · không đảo ngược", "Final · can't be reversed")}</T>
      </g>
    </g>
  );
}

function Fee({ q, lang }: P) {
  const k1 = ap(q, 0, 0.18);
  const k2 = ap(q, 0.24, 0.4);
  const split = ap(q, 0.46, 0.72);
  const k4 = ap(q, 0.74, 0.92);
  return (
    <g>
      <Card x={24} y={16} w={552} h={214} op={k1}>
        <T x={48} y={60} s={26} w={800}>{L(lang, "Biên nhận", "Receipt")}</T>
        <T x={48} y={108} s={26} w={500} fill={SOFT}>{L(lang, "Gửi", "Sent")}</T>
        <T x={552} y={108} s={26} w={800} a="end">10 USDT</T>
        <line x1={48} y1={126} x2={552} y2={126} stroke="#e3edf6" strokeWidth={2} strokeDasharray="6 6" />
        <g opacity={k2}>
          <T x={48} y={170} s={26} w={500} fill={SOFT}>{L(lang, "Phí mạng", "Network fee")}</T>
          <rect x={330} y={140} width={222} height={44} rx={12} fill={GREEN_S} />
          <T x={441} y={171} s={26} w={900} fill={GREEN} a="middle">{"< 0,001 USD".replace(",", lang === "vi" ? "," : ".")}</T>
          <T x={552} y={214} s={22} w={600} fill={SOFT} a="end">{L(lang, "trả bằng Gram", "paid in Gram")}</T>
        </g>
      </Card>
      <g opacity={split > 0 ? 1 : 0}>
        <circle cx={300} cy={300} r={34} fill="#ffd24a" stroke="#c99a00" strokeWidth={4} />
        <T x={300} y={309} s={26} w={900} fill="#5c4300" a="middle">G</T>
        <g transform={`translate(${-split * 150} ${split * 20})`} opacity={split}>
          <circle cx={300} cy={300} r={24} fill="#ffd24a" stroke="#c99a00" strokeWidth={3} />
        </g>
        <g transform={`translate(${split * 150} ${split * 20})`} opacity={split}>
          <circle cx={300} cy={300} r={24} fill="#ffd24a" stroke="#c99a00" strokeWidth={3} />
        </g>
      </g>
      <g opacity={k4}>
        <path d="M128 352 q-14 -18 2 -34 q2 14 12 10 q-6 -16 8 -26 q0 22 14 30 q8 12 -4 22 Z" fill="#e8552b" />
        <T x={150} y={398} s={24} w={800} fill={RED} a="middle">{L(lang, "½ bị huỷ", "½ destroyed")}</T>
        <Keeper x={418} y={300} w={64} on={1} />
        <T x={450} y={398} s={24} w={800} fill={GREEN} a="middle">{L(lang, "½ trả máy ghi sổ", "½ to record-keepers")}</T>
      </g>
    </g>
  );
}

function Memo({ q, lang, active, reduced }: P) {
  const t = useClock(active, reduced);
  const k1 = ap(q, 0, 0.18);
  const blink = reduced ? 1 : 0.65 + 0.35 * Math.abs(Math.sin(t * 3));
  const k2 = ap(q, 0.36, 0.56);
  const k3 = ap(q, 0.62, 0.84);
  return (
    <g>
      <Card x={24} y={14} w={552} h={214} op={k1}>
        <T x={48} y={54} s={26} w={800}>{L(lang, "Vy gửi lên sàn", "Vy sends to an exchange")}</T>
        <T x={48} y={100} s={24} w={500} fill={SOFT}>{L(lang, "Tới", "To")}</T>
        <rect x={158} y={74} width={394} height={38} rx={10} fill="#f1f6fa" />
        <T x={172} y={101} s={24} w={600}>UQB7…k2Ps</T>
        <T x={48} y={146} s={24} w={500} fill={SOFT}>{L(lang, "Số tiền", "Amount")}</T>
        <T x={158} y={148} s={28} w={900}>50 USDT</T>
        <T x={48} y={196} s={24} w={500} fill={SOFT}>{L(lang, "Ghi chú", "Note")}</T>
        <rect x={158} y={166} width={240} height={44} rx={10} fill={AMBER_S} stroke="#c99a00" strokeWidth={3} opacity={blink} />
        <T x={172} y={198} s={28} w={900}>104 829 117</T>
        <T x={552} y={198} s={22} w={700} fill={AMBER} a="end">{L(lang, "← sàn đưa", "← exchange")}</T>
      </Card>
      <g opacity={k2}>
        <rect x={24} y={246} width={552} height={70} rx={18} fill="#fff" stroke={GREEN} strokeWidth={3} />
        <Check x={44} y={270} />
        <T x={82} y={291} s={24} w={700} fill={GREEN}>{L(lang, "Có ghi chú: vào đúng tài khoản Vy", "With note: lands in Vy's account")}</T>
      </g>
      <g opacity={k3}>
        <rect x={24} y={330} width={552} height={74} rx={18} fill="#fff" stroke={RED} strokeWidth={3} />
        <Cross x={46} y={358} />
        <T x={82} y={362} s={24} w={700} fill={RED}>{L(lang, "Không ghi chú: kẹt ở kho chung,", "No note: stuck in the shared pool,")}</T>
        <T x={82} y={392} s={24} w={500} fill={RED}>{L(lang, "phải làm đơn nhờ sàn tìm lại", "file a request to get it back")}</T>
      </g>
    </g>
  );
}

function Scam({ q, lang }: P) {
  const k1 = ap(q, 0, 0.18);
  const stamp = ap(q, 0.3, 0.48);
  const k3 = ap(q, 0.56, 0.74);
  const k4 = ap(q, 0.8, 0.94);
  return (
    <g>
      <g opacity={k1}>
        <Avatar cx={46} cy={60} r={22} letter="?" fill={GREY} />
        <Bubble side="in" x={80} y={16} lines={L(lang, "Đổi TON sang GRAM|trước 30/6 kẻo mất tiền!", "Swap TON for GRAM|before 30/6 or lose it!").split("|")} header="TON Support ✓" headerColor={GREY} k={k1} />
        <g>
          <rect x={80} y={156} width={330} height={44} rx={12} fill="#fff" />
          <T x={98} y={186} s={24} w={700} fill={DEEP}>gram-claim.example</T>
          <line x1={98} y1={192} x2={330} y2={192} stroke={DEEP} strokeWidth={2} />
        </g>
      </g>
      <g transform={`translate(468 196) rotate(-12) scale(${1.5 - 0.5 * stamp})`} opacity={stamp}>
        <rect x={-110} y={-36} width={220} height={66} rx={8} fill="rgba(255,255,255,.88)" stroke={RED} strokeWidth={5} />
        <text y={12} fontSize={34} fontWeight={900} fill={RED} textAnchor="middle" letterSpacing={2}>{L(lang, "LỪA ĐẢO", "SCAM")}</text>
      </g>
      <Bubble side="out" x={576} y={236} lines={[L(lang, "Không cần đổi gì cả.", "There's nothing to swap.")]} k={k3} ticks={k3} />
      <Pill cx={300} y={350} text={L(lang, "Chặn & báo cáo", "Block & report")} k={k4} fill={RED_S} color={RED} s={26} border={RED} />
    </g>
  );
}

function Keepers({ q, lang }: P) {
  const n = 8;
  const on = seg(q, 0.15, 0.7) * n;
  const fine = ap(q, 0.74, 0.9);
  return (
    <g>
      <g>
        <rect x={244} y={150} width={112} height={92} rx={12} fill="#fff" stroke={DEEP} strokeWidth={4} />
        <line x1={300} y1={156} x2={300} y2={236} stroke={DEEP} strokeWidth={3} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={258} y={172 + i * 20} width={32} height={6} rx={3} fill="#b9cddd" />
            <rect x={310} y={172 + i * 20} width={32} height={6} rx={3} fill="#b9cddd" />
          </g>
        ))}
        <T x={300} y={276} s={26} w={800} fill={DEEP} a="middle">{L(lang, "Sổ", "Record")}</T>
      </g>
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2 - Math.PI / 2;
        const x = 300 + Math.cos(a) * 230 - 33;
        const y = 196 + Math.sin(a) * 150 - 22;
        const red = i === 2 && fine > 0.5;
        return (
          <g key={i}>
            <line x1={300} y1={196} x2={x + 33} y2={y + 22} stroke={i < on ? "rgba(31,107,65,.35)" : "rgba(0,104,168,.15)"} strokeWidth={2} />
            <Keeper x={x} y={y} w={66} on={i < on ? 1 : 0} red={red} />
          </g>
        );
      })}
      <g opacity={fine}>
        <rect x={446} y={232} width={150} height={40} rx={20} fill={RED_S} />
        <T x={521} y={260} s={24} w={800} fill={RED} a="middle">{L(lang, "− phạt cọc", "− fined")}</T>
      </g>
      <Pill cx={300} y={368} text={L(lang, "mỗi máy khoá ≥ 300.000 Gram", "each locks ≥ 300,000 Gram")} k={ap(q, 0.05, 0.2)} fill="#fff" color={INK} s={24} border={TON} />
    </g>
  );
}

function TelegramTop({ q, lang }: P) {
  const g = ap(q, 0.05, 0.4);
  const others = [0.42, 0.34, 0.28, 0.22];
  const k2 = ap(q, 0.5, 0.68);
  const k3 = ap(q, 0.72, 0.9);
  return (
    <g>
      <Avatar cx={46} cy={44} r={22} img="/telegram-logo.png" />
      <rect x={80} y={26} width={420 * g} height={36} rx={10} fill={TON} />
      <T x={86 + 420 * g} y={54} s={24} w={900} fill={DEEP}>{g > 0.6 ? L(lang, "2,2 tr", "2.2M") : ""}</T>
      {others.map((w, i) => (
        <rect key={i} x={80} y={76 + i * 26} width={420 * w * g} height={18} rx={6} fill="#b9cddd" />
      ))}
      <T x={80} y={200} s={22} w={600} fill={SOFT}>{L(lang, "thanh xám: các máy khác, minh hoạ", "grey bars: others, illustrative")}</T>
      <Bubble side="in" x={24} y={222} lines={[L(lang, "Mạng vững hơn,", "Sturdier,"), L(lang, "thêm bên tham gia", "more join in")]} k={k2} header="Durov" w={262} s={24} />
      <Bubble side="in" x={314} y={222} lines={[L(lang, "Quyền dồn về", "Power piles up"), L(lang, "một công ty", "at one company")]} k={k3} header={L(lang, "Người phê bình", "Critics")} headerColor={RED} w={262} s={24} />
    </g>
  );
}

function Vote({ q, lang }: P) {
  const f1 = ap(q, 0.1, 0.5);
  const f2 = ap(q, 0.56, 0.86);
  const pass = ap(q, 0.86, 0.98);
  return (
    <g>
      <Card x={24} y={14} w={552} h={204}>
        <T x={48} y={54} s={26} w={800}>{L(lang, "Đổi tên Toncoin → Gram?", "Rename Toncoin → Gram?")}</T>
        <rect x={48} y={74} width={504} height={44} rx={12} fill="#eef4f9" />
        <rect x={48} y={74} width={504 * 0.8122 * f1} height={44} rx={12} fill={GREEN_S} />
        <T x={64} y={105} s={24} w={800} fill={GREEN}>{L(lang, "Đồng ý", "Yes")}</T>
        <T x={540} y={105} s={24} w={900} fill={GREEN} a="end">{(81.22 * f1).toFixed(2).replace(".", lang === "vi" ? "," : ".")}%</T>
        <rect x={48} y={128} width={504} height={44} rx={12} fill="#eef4f9" />
        <rect x={48} y={128} width={504 * 0.1878 * f1} height={44} rx={12} fill="#dfe6ec" />
        <T x={64} y={159} s={24} w={700} fill={SOFT}>{L(lang, "Không", "No")}</T>
        <T x={540} y={159} s={24} w={800} fill={SOFT} a="end">{(18.78 * f1).toFixed(2).replace(".", lang === "vi" ? "," : ".")}%</T>
        <T x={48} y={204} s={22} w={600} fill={SOFT}>{L(lang, "1–8/6/2026 · theo số Gram nắm giữ", "1–8 Jun 2026 · weighted by Gram")}</T>
      </Card>
      <Card x={24} y={234} w={552} h={170}>
        <T x={48} y={274} s={26} w={800}>{L(lang, "Nâng cấp tốc độ (4/2026)", "Speed upgrade (Apr 2026)")}</T>
        <rect x={48} y={294} width={504} height={40} rx={12} fill="#eef4f9" />
        <rect x={48} y={294} width={504 * 0.85 * f2} height={40} rx={12} fill={SKYL} />
        <line x1={48 + 504 * 0.75} y1={286} x2={48 + 504 * 0.75} y2={342} stroke={INK} strokeWidth={3} strokeDasharray="5 4" />
        <T x={48 + 504 * 0.75 - 8} y={372} s={22} w={700} fill={INK} a="end">{L(lang, "cần ≥ 75%", "needs ≥ 75%")}</T>
        <g opacity={pass}>
          <Check x={438} y={352} s={0.9} />
          <T x={466} y={372} s={22} w={800} fill={GREEN}>{L(lang, "Thông qua", "Passed")}</T>
        </g>
      </Card>
    </g>
  );
}

function Refund({ q, lang }: P) {
  const k1 = ap(q, 0, 0.16);
  const b1 = ap(q, 0.18, 0.4);
  const b2 = ap(q, 0.42, 0.62);
  const b3 = ap(q, 0.64, 0.76);
  const st = ap(q, 0.8, 0.94);
  return (
    <g>
      <Card x={24} y={14} w={552} h={392} op={k1} fill="#fffdf5">
        <T x={48} y={52} s={22} w={800} fill={AMBER}>{L(lang, "↪ Chuyển tiếp từ: Lưu trữ 2018–2020", "↪ Forwarded from: Archive 2018–2020")}</T>
        <T x={48} y={100} s={26} w={700}>{L(lang, "Nhà đầu tư góp (2018)", "Investors paid in (2018)")}</T>
        <rect x={48} y={114} width={500 * b1} height={46} rx={10} fill={DEEP} />
        <T x={62} y={146} s={26} w={900} fill="#fff" op={b1}>{L(lang, "1,7 tỷ USD", "$1.7 billion")}</T>
        <T x={48} y={204} s={26} w={700}>{L(lang, "Telegram trả lại (2020)", "Telegram paid back (2020)")}</T>
        <rect x={48} y={218} width={500 * 0.72 * b2} height={46} rx={10} fill={INK} />
        <T x={62} y={250} s={26} w={900} fill="#fff" op={b2}>{L(lang, "> 1,2 tỷ USD", "> $1.2 billion")}</T>
        <T x={48} y={308} s={26} w={700}>{L(lang, "Tiền phạt", "Fine")}</T>
        <rect x={48} y={322} width={6 + 26 * b3} height={46} rx={8} fill={RED} />
        <T x={96} y={354} s={26} w={900} fill={RED} op={b3}>{L(lang, "18,5 triệu USD", "$18.5 million")}</T>
      </Card>
      <g transform={`translate(436 330) rotate(-10) scale(${1.5 - 0.5 * st})`} opacity={st}>
        <rect x={-120} y={-34} width={240} height={62} rx={6} fill="rgba(255,253,245,.9)" stroke={RED} strokeWidth={5} />
        <text y={10} fontSize={28} fontWeight={900} fill={RED} textAnchor="middle" letterSpacing={1}>{L(lang, "ĐÃ HOÀN TIỀN", "REFUNDED")}</text>
      </g>
    </g>
  );
}

function Timeline({ q, rows, avatar }: { q: number; rows: { d: string; t: string; hi?: boolean }[]; avatar: ReactNode }) {
  const step = 384 / rows.length;
  return (
    <g>
      {rows.map((r, i) => {
        const k = ap(q, 0.06 + i * (0.8 / rows.length), 0.2 + i * (0.8 / rows.length));
        const y = 18 + i * step;
        return (
          <g key={i} opacity={k} transform={`translate(${(1 - k) * -24} 0)`}>
            <g transform={`translate(0 ${y})`}>{avatar}</g>
            <rect x={74} y={y} width={502} height={step - 14} rx={18} fill={r.hi ? GREEN_S : "#fff"} />
            <rect x={90} y={y + (step - 14) / 2 - 18} width={tw(r.d, 22, true) + 22} height={36} rx={18} fill={r.hi ? GREEN : DEEP} />
            <T x={101} y={y + (step - 14) / 2 + 8} s={22} w={800} fill="#fff">{r.d}</T>
            <T x={90 + tw(r.d, 22, true) + 38} y={y + (step - 14) / 2 + 9} s={24} w={700} fill={r.hi ? GREEN : INK}>{r.t}</T>
          </g>
        );
      })}
    </g>
  );
}

function Revive({ q, lang }: P) {
  const rows = [
    { d: "2020", t: L(lang, "Cộng đồng dựng lại mạng", "Community rebuilds it") },
    { d: "10/2022", t: L(lang, "Telegram bán tên @ lấy TON", "Telegram sells @names") },
    { d: "4/2024", t: L(lang, "USDT có mặt trên TON", "USDT arrives on TON") },
    { d: "6/2024", t: L(lang, "Giá đỉnh: 8,25 USD", "Price peak: $8.25"), hi: true },
  ];
  return <Timeline q={q} rows={rows} avatar={<Avatar cx={34} cy={42} r={28} img="/ton-logo.png" />} />;
}

function Return({ q, lang }: P) {
  const done = Math.round(seg(q, 0.1, 0.6) * 4);
  const rows = [
    { d: "4/2026", t: L(lang, "Nhanh gấp 6 lần", "Six times faster") },
    { d: "5/2026", t: L(lang, "Phí giảm 6 lần", "Fees cut sixfold") },
    { d: "5/2026", t: L(lang, "Telegram: máy ghi sổ số 1", "Telegram: No. 1 keeper") },
    { d: "6/2026", t: L(lang, "Tên mới: Gram", "New name: Gram") },
    { d: "11/2026", t: L(lang, "1 triệu ví Gram / 48 giờ", "1M Gram wallets / 48h"), hi: true },
  ];
  return (
    <g>
      <T x={24} y={34} s={24} w={800} fill={SOFT}>{L(lang, "Kế hoạch 7 bước", "The 7-step plan")}</T>
      {Array.from({ length: 7 }, (_, i) => (
        <g key={i}>
          <circle cx={262 + i * 44} cy={26} r={15} fill={i < done ? GREEN : "#fff"} stroke={i < done ? GREEN : "#9bb7cc"} strokeWidth={3} />
          {i < done && <path d={`M${255 + i * 44} 26 l5 5 9 -9`} stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" />}
        </g>
      ))}
      <g transform="translate(0 50) scale(1 0.88)">
        <Timeline q={q} rows={rows} avatar={<Avatar cx={34} cy={36} r={26} img="/telegram-logo.png" />} />
      </g>
    </g>
  );
}

function Outage({ q, lang, active, reduced }: P) {
  const t = useClock(active, reduced);
  const freeze = seg(q, 0.2, 0.3) > 0;
  const shake = !reduced && freeze && q < 0.5 ? Math.sin(t * 60) * 3 : 0;
  const hrs = seg(q, 0.3, 0.85) * 6;
  const back = ap(q, 0.88, 0.98);
  const hh = Math.floor(hrs);
  const mm = Math.floor((hrs - hh) * 60);
  return (
    <g transform={`translate(${shake} 0)`}>
      <Card x={24} y={14} w={552} h={392} fill={INK}>
        <T x={48} y={64} s={38} w={900} fill="#ffc93c">{L(lang, "MẠNG TẠM DỪNG", "NETWORK HALTED")}</T>
        <T x={48} y={104} s={24} w={500} fill="#d6d6e4">{L(lang, "Mỗi ô là một trang sổ", "Each box is a page of the record")}</T>
        {Array.from({ length: 8 }, (_, i) => {
          const written = i < 4 || (i === 4 && freeze) || back > 0.5;
          const last = i === 4;
          return <rect key={i} x={48 + i * 64} y={124} width={52} height={52} rx={10} fill={written ? (last && !back ? "#e8505b" : TON) : "none"} stroke={written ? "none" : "#8c8ca6"} strokeWidth={3} strokeDasharray="7 6" />;
        })}
        <rect x={48} y={210} width={504} height={86} rx={18} fill="#2a2a44" />
        <T x={70} y={262} s={26} w={600} fill="#d6d6e4">{L(lang, "Dừng", "Stopped")}</T>
        <T x={530} y={272} s={50} w={900} fill="#ffc93c" a="end">{`${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`}</T>
        <g opacity={back}>
          <rect x={48} y={320} width={300} height={50} rx={14} fill="#ffc93c" />
          <T x={198} y={354} s={24} w={900} fill={INK} a="middle">{L(lang, "CHẠY LẠI · 28/8/2024", "BACK · 28 Aug 2024")}</T>
        </g>
        <T x={552} y={392} s={22} w={600} fill="#d6d6e4" a="end">{L(lang, "nguyên nhân: đồng DOGS", "cause: the DOGS coin")}</T>
      </Card>
    </g>
  );
}

function Durov({ q, lang }: P) {
  const k1 = ap(q, 0.02, 0.22);
  const k2 = ap(q, 0.3, 0.5);
  const k3 = ap(q, 0.58, 0.78);
  const k4 = ap(q, 0.84, 0.96);
  const item = (y: number, k: number, d: string, t: string, chip?: { t: string; c: string; bg: string }) => (
    <g opacity={k} transform={`translate(0 ${(1 - k) * 16})`}>
      <rect x={24} y={y} width={552} height={92} rx={18} fill="#fff" />
      <circle cx={64} cy={y + 46} r={22} fill={RED} />
      <T x={64} y={y + 56} s={28} w={900} fill="#fff" a="middle">!</T>
      <T x={100} y={y + 38} s={22} w={800} fill={RED}>{d}</T>
      <T x={100} y={y + 72} s={26} w={700}>{t}</T>
      {chip && (
        <g>
          <rect x={552 - tw(chip.t, 22, true) - 24} y={y + 16} width={tw(chip.t, 22, true) + 24} height={34} rx={17} fill={chip.bg} />
          <T x={552 - 12} y={y + 40} s={22} w={800} fill={chip.c} a="end">{chip.t}</T>
        </g>
      )}
    </g>
  );
  return (
    <g>
      {item(14, k1, L(lang, "8/2024 · Pháp", "Aug 2024 · France"), L(lang, "Bị bắt, bị điều tra", "Arrested, investigated"))}
      {item(118, k2, L(lang, "29/7/2026 · Nga", "29 Jul 2026 · Russia"), L(lang, "Lệnh truy nã quốc tế", "International warrant"), { t: L(lang, "Gram −3%/24h", "Gram −3%/24h"), c: RED, bg: RED_S })}
      {item(222, k3, L(lang, "Khi có tin tốt về vụ án", "Good news on the case"), L(lang, "Giá từng tăng 20–29%", "Price rose 20–29%"))}
      <Pill cx={300} y={340} text={L(lang, "Ông phủ nhận các cáo buộc", "He denies the charges")} k={k4} fill="#fff" color={INK} s={26} border="#9bb7cc" />
    </g>
  );
}

function Frozen({ q, lang }: P) {
  const k1 = ap(q, 0, 0.22);
  const k2 = ap(q, 0.28, 0.48);
  const k3 = ap(q, 0.56, 0.86);
  return (
    <g>
      <g opacity={k1}>
        <rect x={24} y={18} width={340} height={200} rx={18} fill={ICE} stroke="#7cc7e8" strokeWidth={4} />
        <path d="M60 40 l30 40 -14 30 M300 30 l-24 50 24 26 M200 196 l14 -40 -22 -24" stroke="#9fd8ef" strokeWidth={4} fill="none" />
        <T x={194} y={116} s={44} w={900} fill={DEEP} a="middle">{L(lang, "1,08 tỷ", "1.08 billion")}</T>
        <T x={194} y={158} s={26} w={700} fill={DEEP} a="middle">Gram</T>
        <rect x={318} y={44} width={30} height={24} rx={5} fill={DEEP} />
        <path d="M323 44 v-7 a10 10 0 0 1 20 0 v7" stroke={DEEP} strokeWidth={4} fill="none" />
      </g>
      <g opacity={k2}>
        <rect x={392} y={18} width={184} height={200} rx={18} fill="#fff" />
        <rect x={392} y={18} width={184} height={52} rx={18} fill={RED} />
        <rect x={392} y={50} width={184} height={20} fill={RED} />
        <T x={484} y={54} s={24} w={800} fill="#fff" a="middle">{L(lang, "Mở khoá", "Unlock")}</T>
        <T x={484} y={140} s={50} w={900} fill={INK} a="middle">2/2027</T>
        <T x={484} y={190} s={22} w={600} fill={SOFT} a="middle">{L(lang, "khoá từ 2/2023", "since 2/2023")}</T>
      </g>
      <g opacity={k3}>
        <T x={24} y={268} s={26} w={800}>{L(lang, "≈ 1/5 tổng số Gram", "≈ 1/5 of all Gram")}</T>
        {Array.from({ length: 5 }, (_, i) => (
          <rect key={i} x={24 + i * 112} y={286} width={104} height={50} rx={10} fill={i === 4 ? ICE : TON} stroke={i === 4 ? "#7cc7e8" : "none"} strokeWidth={3} />
        ))}
        <T x={24} y={386} s={24} w={600} fill={SOFT}>{L(lang, "Telegram đã bán > 450 triệu USD Gram (2025)", "Telegram sold > $450M of Gram (2025)")}</T>
      </g>
    </g>
  );
}

function Price({ q, lang }: P) {
  const draw = ap(q, 0.05, 0.7);
  const k2 = ap(q, 0.72, 0.9);
  // approximate shape; only the labelled points carry sourced numbers
  const pts: [number, number][] = [
    [60, 300], [110, 250], [150, 70], [200, 150], [250, 190], [300, 250], [350, 300], [390, 290], [420, 262], [470, 300], [520, 322], [560, 340],
  ];
  const y = (p: number) => p;
  const d = pts.map((p, i) => `${i ? "L" : "M"}${p[0]} ${y(p[1])}`).join(" ");
  return (
    <g>
      <line x1={50} y1={360} x2={576} y2={360} stroke="#b9cddd" strokeWidth={2} />
      <T x={150} y={396} s={22} w={600} fill={SOFT} a="middle">6/2024</T>
      <T x={420} y={396} s={22} w={600} fill={SOFT} a="middle">5/2026</T>
      <T x={576} y={396} s={22} w={600} fill={SOFT} a="end">12/2026</T>
      <path d={d} fill="none" stroke={DEEP} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw} />
      <g opacity={seg(draw, 0.2, 0.35)}>
        <circle cx={150} cy={70} r={9} fill={DEEP} />
        <T x={170} y={60} s={26} w={900} fill={DEEP}>{L(lang, "8,25 USD", "$8.25")}</T>
      </g>
      <g opacity={seg(draw, 0.7, 0.8)}>
        <circle cx={420} cy={262} r={8} fill={GREEN} />
        <T x={420} y={236} s={24} w={800} fill={GREEN} a="middle">{L(lang, "~1,86", "~1.86")}</T>
      </g>
      <g opacity={seg(draw, 0.95, 1)}>
        <circle cx={560} cy={340} r={9} fill={RED} />
        <T x={568} y={308} s={26} w={900} fill={RED} a="end">{L(lang, "0,79", "0.79")}</T>
      </g>
      <g opacity={k2}>
        <rect x={300} y={40} width={240} height={70} rx={18} fill={RED_S} />
        <T x={420} y={88} s={36} w={900} fill={RED} a="middle">−90%</T>
      </g>
      <T x={576} y={140} s={22} w={600} fill={SOFT} a="end" op={k2}>{L(lang, "dáng giá gần đúng", "shape approximate")}</T>
    </g>
  );
}

function Supply({ q, lang }: P) {
  const f = ap(q, 0.05, 0.5);
  const k2 = ap(q, 0.56, 0.74);
  const k3 = ap(q, 0.78, 0.94);
  const total = 5.29;
  const segs = [
    { v: 2.9, c: TON, t: L(lang, "2,9 tỷ lưu hành", "2.9B circulating") },
    { v: 1.08, c: ICE, t: L(lang, "1,08 tỷ đóng băng", "1.08B frozen") },
    { v: 1.31, c: "#c5d3df", t: L(lang, "còn lại", "the rest") },
  ];
  let x = 24;
  return (
    <g>
      <T x={24} y={46} s={26} w={800}>{L(lang, "Tổng ≈ 5,29 tỷ Gram (12/2026)", "Total ≈ 5.29B Gram (Dec 2026)")}</T>
      {segs.map((s, i) => {
        const w = (s.v / total) * 552 * f;
        const el = (
          <g key={i}>
            <rect x={x} y={66} width={Math.max(0, w - 4)} height={70} rx={10} fill={s.c} stroke={i === 1 ? "#7cc7e8" : "none"} strokeWidth={3} />
          </g>
        );
        x += w;
        return el;
      })}
      <g opacity={seg(f, 0.8, 1)}>
        <T x={24} y={172} s={24} w={800} fill={DEEP}>{segs[0].t}</T>
        <T x={326} y={172} s={24} w={800} fill="#2a7fa8">{segs[1].t}</T>
        <T x={576} y={204} s={24} w={700} fill={SOFT} a="end">{segs[2].t}</T>
      </g>
      <g opacity={k2}>
        <rect x={24} y={226} width={552} height={80} rx={18} fill="#fff" />
        <path d="M54 290 v-38 m-12 12 l12 -12 12 12" stroke={GREEN} strokeWidth={5} fill="none" strokeLinecap="round" />
        <T x={86} y={258} s={24} w={800}>{L(lang, "Gram mới mỗi năm (dự kiến)", "New Gram a year (expected)")}</T>
        <T x={86} y={292} s={26} w={900} fill={GREEN}>{L(lang, "~0,6% → ~3,6%", "~0.6% → ~3.6%")}</T>
      </g>
      <g opacity={k3}>
        <rect x={24} y={322} width={552} height={80} rx={18} fill="#fff" />
        <path d="M44 384 q-12 -16 2 -30 q2 12 10 9 q-5 -14 7 -22 q0 19 12 26 q7 10 -4 17 Z" fill="#e8552b" />
        <T x={86} y={354} s={24} w={800}>{L(lang, "Một nửa phí bị huỷ", "Half of all fees destroyed")}</T>
        <T x={86} y={388} s={24} w={600} fill={SOFT}>{L(lang, "chỉ bù được một phần", "only offsets part of it")}</T>
      </g>
    </g>
  );
}

function Where({ q, lang }: P) {
  const k1 = ap(q, 0, 0.2);
  const k2 = ap(q, 0.3, 0.5);
  const s1 = ap(q, 0.56, 0.72);
  const s2 = ap(q, 0.76, 0.92);
  return (
    <g>
      <Card x={24} y={14} w={552} h={124} op={k1}>
        <T x={48} y={60} s={30} w={900}>GRAM/USDT</T>
        <T x={48} y={104} s={22} w={600} fill={SOFT}>{L(lang, "8/12/2026", "8 Dec 2026")}</T>
        <T x={552} y={66} s={40} w={900} fill={RED} a="end">{L(lang, "0,79", "0.79")}</T>
        <path d="M340 82 l30 -10 30 14 30 -6 30 20 30 8" fill="none" stroke={RED} strokeWidth={4} strokeLinecap="round" opacity={0.7} />
      </Card>
      <g opacity={k2}>
        {["Coinbase", "Upbit", "Binance"].map((n, i) => (
          <g key={n}>
            <rect x={24 + i * 188} y={154} width={176} height={46} rx={23} fill="#fff" stroke="#9bb7cc" strokeWidth={2} />
            <T x={112 + i * 188} y={186} s={24} w={800} a="middle">{n}</T>
          </g>
        ))}
      </g>
      <Card x={24} y={218} w={552} h={188} op={s1}>
        <T x={48} y={256} s={26} w={800}>{L(lang, "Rút Gram về ví", "Withdraw Gram to a wallet")}</T>
        <T x={48} y={302} s={24} w={500} fill={SOFT}>{L(lang, "Mạng", "Network")}</T>
        <rect x={190} y={276} width={150} height={38} rx={10} fill={GREEN_S} />
        <T x={210} y={303} s={24} w={900} fill={GREEN}>TON</T>
        <Check x={304} y={285} s={0.8} />
        <g opacity={s2}>
          <T x={48} y={356} s={24} w={500} fill={SOFT}>{L(lang, "Ghi chú", "Note")}</T>
          <rect x={190} y={330} width={362} height={38} rx={10} fill={AMBER_S} />
          <T x={204} y={357} s={22} w={700} fill={AMBER}>{L(lang, "nếu nơi nhận yêu cầu", "if the receiver asks")}</T>
          <T x={48} y={396} s={22} w={600} fill={SOFT}>{L(lang, "Sai mạng hoặc thiếu ghi chú: dễ kẹt tiền", "Wrong network or no note: money gets stuck")}</T>
        </g>
      </Card>
    </g>
  );
}

function Sum({ q, lang }: P) {
  const k1 = ap(q, 0, 0.2);
  const rows = [
    { t: L(lang, "Dùng để: gửi tiền, chơi, quảng cáo", "For: paying, games, ads"), c: DEEP, bg: PALE },
    { t: L(lang, "Dùng đúng: ví, ghi chú, xem lại tên", "Right: wallet, note, check the name"), c: GREEN, bg: GREEN_S },
    { t: L(lang, "Cẩn thận: link lạ, 24 từ, giá", "Careful: links, recovery words, price"), c: RED, bg: RED_S },
  ];
  return (
    <g>
      <Bubble side="out" x={576} y={16} lines={L(lang, "TON = mạng tiền|trong ứng dụng chat", "TON = a money network|inside a chat app").split("|")} s={34} bold k={k1} ticks={k1} />
      {rows.map((r, i) => {
        const k = ap(q, 0.3 + i * 0.2, 0.46 + i * 0.2);
        const y = 178 + i * 78;
        return (
          <g key={i} opacity={k} transform={`translate(${(1 - k) * -20} 0)`}>
            <rect x={24} y={y} width={552} height={64} rx={18} fill={r.bg} />
            <circle cx={58} cy={y + 32} r={12} fill={r.c} />
            <T x={86} y={y + 41} s={24} w={800} fill={r.c}>{r.t}</T>
          </g>
        );
      })}
    </g>
  );
}

function List({ q, items, good }: { q: number; items: string[]; good: boolean }) {
  return (
    <g>
      {items.map((t, i) => {
        const k = ap(q, 0.05 + i * 0.28, 0.25 + i * 0.28);
        const y = 22 + i * 130;
        return (
          <g key={i} opacity={k} transform={`translate(${(1 - k) * -24} 0)`}>
            <rect x={24} y={y} width={552} height={110} rx={22} fill="#fff" stroke={good ? GREEN : RED} strokeWidth={3} />
            <circle cx={80} cy={y + 55} r={30} fill={good ? GREEN_S : RED_S} />
            {good ? <Check x={68} y={y + 44} s={1.05} /> : <Cross x={70} y={y + 45} s={1} />}
            {t.split("|").map((line, j, arr) => (
              <T key={j} x={130} y={y + 55 + (j - (arr.length - 1) / 2) * 34 + 9} s={26} w={700} fill={good ? GREEN : RED}>
                {line}
              </T>
            ))}
          </g>
        );
      })}
    </g>
  );
}

function Plus({ q, lang }: P) {
  return (
    <List
      q={q}
      good
      items={[
        L(lang, "Có sẵn trong Telegram,|gần 1 tỷ người dùng", "Built into Telegram,|nearly 1 billion users"),
        L(lang, "Chốt dưới 1 giây,|phí chưa tới 0,001 USD", "Final in under 1 second,|fee under $0.001"),
        L(lang, "Telegram dồn sức:|ví, quảng cáo, ứng dụng nhỏ", "Telegram all in:|wallet, ads, mini apps"),
      ]}
    />
  );
}

function Minus({ q, lang }: P) {
  return (
    <List
      q={q}
      good={false}
      items={[
        L(lang, "Phụ thuộc Telegram|và một người: Durov", "Depends on Telegram|and one man: Durov"),
        L(lang, "Từng dừng 6 giờ;|giá −90% so với đỉnh", "Once halted 6 hours;|price −90% from peak"),
        L(lang, "1,08 tỷ Gram mở 2/2027,|thêm Gram mới mỗi năm", "1.08B Gram unlock 2/2027,|new Gram every year"),
      ]}
    />
  );
}

const SCENES: Record<SceneKey, (p: P) => ReactNode> = {
  intro: Intro,
  rename: Rename,
  three: Three,
  miniapp: MiniApp,
  tap: Tap,
  ads: Ads,
  wallets: Wallets,
  send: Send,
  final: Final,
  fee: Fee,
  memo: Memo,
  scam: Scam,
  keepers: Keepers,
  telegram: TelegramTop,
  vote: Vote,
  refund: Refund,
  revive: Revive,
  return: Return,
  outage: Outage,
  durov: Durov,
  frozen: Frozen,
  price: Price,
  supply: Supply,
  where: Where,
  sum: Sum,
  plus: Plus,
  minus: Minus,
};

export default function Scene({ k, ...p }: { k: SceneKey } & P) {
  const S = SCENES[k];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet" role="img" aria-hidden>
      <S {...p} />
    </svg>
  );
}
