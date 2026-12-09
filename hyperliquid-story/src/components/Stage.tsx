"use client";
import { memo, useEffect, useState } from "react";
import { chapters, cover, coverBoard, type Screen, type Tone } from "@/data/story";
import { useI18n, fmtNum, type Lang } from "@/lib/i18n";
import { useEntry, smooth } from "@/hooks/useTime";
import { useIsMobile, useMediaQuery } from "@/hooks/useMedia";
import { FLAT, type ScrollState } from "./App";
import FlapBoard, { boardHeight } from "./FlapBoard";
import Logo, { LOGO_PATH } from "./Logo";
import Scene from "./scenes";

export const TONES: Record<Tone, { bg: string; card: string; big: string; mark: string; line: string }> = {
  paper: { bg: "#fbf8f1", card: "#d4fdf2", big: "#0b3d35", mark: "#0b3d35", line: "rgba(11,61,53,.16)" },
  mint: { bg: "#97fce4", card: "#fbf8f1", big: "#072723", mark: "#072723", line: "rgba(7,39,35,.2)" },
  sand: { bg: "#f3ebdd", card: "#fbf8f1", big: "#0b3d35", mark: "#0b3d35", line: "rgba(11,61,53,.16)" },
  risk: { bg: "#fdebe4", card: "#fbf8f1", big: "#c2361b", mark: "#c2361b", line: "rgba(194,54,27,.2)" },
};

/** giant text size: as big as the column allows, capped by the screen height */
function bigFont(text: string, mobile: boolean, short = false) {
  const words = text.split(" ");
  const longest = Math.max(...words.map((w) => w.length));
  const L = text.length;
  if (mobile) {
    // one line whenever it can stay at least ~40px on a 390px phone
    const E = L <= 7 || 86 / (0.6 * L) >= 10.2 ? L : Math.max(longest, Math.ceil(L / 2));
    return `min(${(86 / (0.62 * Math.max(E, 2.4))).toFixed(1)}vw, ${L <= 6 ? (short ? 8.5 : 10.5) : short ? 6.2 : 7.4}svh)`;
  }
  const E = L <= 9 ? L : Math.max(longest, Math.ceil(L / 2));
  return `min(${(44 / (0.62 * Math.max(E, 2.4))).toFixed(1)}vw, ${L <= 6 ? 15.5 : 10.5}svh)`;
}

function Big({ text, count, color, lang, mobile, short, e }: { text: string; count?: Screen["vi"]["count"]; color: string; lang: Lang; mobile: boolean; short: boolean; e: number }) {
  let shown = text;
  if (count && e < 1) {
    const v = count.to * smooth(Math.min(1, e * 1.15));
    shown = `${count.pre ?? ""}${fmtNum(v, count.dec ?? 0, lang)}${count.suf ?? ""}`;
  }
  return (
    <div
      className="tnum font-black leading-[0.9] tracking-[-0.045em]"
      style={{ fontSize: bigFont(text, mobile, short), color, whiteSpace: !text.includes(" ") || (mobile && 86 / (0.6 * text.length) >= 10.2) ? "nowrap" : undefined, transform: `translateY(${(1 - e) * 26}px)`, opacity: Math.min(1, e * 2) }}
    >
      {shown}
    </div>
  );
}

const ScreenView = memo(function ScreenView({ s, ci, si, p, active }: { s: Screen; ci: number; si: number; p: number; active: boolean }) {
  const { lang } = useI18n();
  const mobile = useIsMobile();
  const short = useMediaQuery("(max-width: 900px) and (max-height: 780px)");
  const [reduced, setReduced] = useState(false);
  useEffect(() => setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  const e = useEntry(650, reduced);
  const tx = s[lang];
  const tone = TONES[s.tone];
  const ch = chapters[ci];
  const fade = (d: number) => ({ opacity: Math.min(1, Math.max(0, (e - d) * 3)), transform: `translateY(${Math.max(0, 1 - (e - d) * 3) * 14}px)` });

  return (
    <div className="topo absolute inset-0" style={{ background: tone.bg, backgroundBlendMode: "multiply" }}>
      <div className="mx-auto flex h-full max-w-[1500px] flex-col gap-3 px-5 pb-[58px] pt-[60px] md:grid md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:gap-[3.5vw] md:px-[4.5vw] md:pb-[70px] md:pt-[84px]">
        {/* scene */}
        <div className={`relative ${short ? "h-[23svh]" : "h-[28svh]"} shrink-0 overflow-hidden rounded-[22px] md:order-2 md:h-auto md:max-h-[calc(100svh-170px)] md:self-center md:rounded-[30px]`} style={{ background: tone.card, aspectRatio: mobile ? undefined : "600 / 420" }}>
          <Scene k={s.scene} p={reduced ? 1 : p} e={e} lang={lang} reduced={reduced} active={active} tone={s.tone} />
        </div>

        {/* text */}
        <div className="flex min-h-0 flex-col md:order-1" style={{ justifyContent: "safe center" }}>
          <div className="mb-2 flex items-baseline gap-2.5 text-[12.5px] font-bold uppercase tracking-[0.14em] md:mb-4 md:text-[14px]" style={{ color: tone.mark, ...fade(0) }}>
            <span className="tnum font-black">{String(ci + 1).padStart(2, "0")}</span>
            <span className="truncate">{lang === "vi" ? ch.vi : ch.en}</span>
            <span className="ml-auto tnum opacity-75">
              {si + 1}/{ch.screens.length}
            </span>
          </div>
          <Big text={tx.big} count={tx.count} color={tone.big} lang={lang} mobile={mobile} short={short} e={e} />
          <h2 className={`mt-2 ${short ? "text-[18px]" : "text-[20px]"} font-extrabold leading-[1.18] tracking-[-0.015em] md:mt-4 md:text-[clamp(28px,2.4vw,40px)]`} style={fade(0.08)}>
            {tx.head}
          </h2>
          <p className={`mt-1.5 ${short ? "text-[15px] leading-[1.38]" : "text-[16.5px] leading-[1.45]"} font-medium md:mt-3 md:text-[clamp(19px,1.45vw,23px)] md:leading-[1.45]`} style={fade(0.14)}>
            {tx.line}
          </p>
          {tx.tag && (
            <p className="mt-2 self-start rounded-full border-2 px-3 py-[3px] text-[13px] font-bold md:mt-3 md:text-[14.5px]" style={{ borderColor: tone.mark, ...fade(0.18) }}>
              {tx.tag}
            </p>
          )}
          <ol className="mt-2 md:mt-4">
            {tx.pts.map((t, i) => (
              <li key={i} className={`flex gap-3 border-t ${short ? "py-[3px] text-[14px] leading-[1.3]" : "py-[5px] text-[15.5px] leading-[1.36]"} font-medium md:py-2 md:text-[clamp(18px,1.3vw,21px)] md:leading-[1.36]`} style={{ borderColor: tone.line, ...fade(0.2 + i * 0.06) }}>
                <span className="w-6 shrink-0 font-black tnum" style={{ color: tone.mark }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{t}</span>
              </li>
            ))}
          </ol>
          {tx.note && (
            <p className="mt-1 text-[12px] font-semibold uppercase tracking-[0.05em] opacity-75 md:text-[12.5px]" style={fade(0.38)}>
              {tx.note}
            </p>
          )}
        </div>
      </div>
    </div>
  );
});

function Cover({ p }: { p: number }) {
  const { lang } = useI18n();
  const [reduced, setReduced] = useState(false);
  useEffect(() => setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  const e = useEntry(1800, reduced);
  const c = cover[lang];
  const rows = coverBoard[lang] as [string, string][];
  const bh = boardHeight(rows.length, true, 66);
  const word = "Hyperliquid";
  return (
    <div className="topo absolute inset-0 overflow-hidden" style={{ background: "#97fce4" }}>
      <div className="mx-auto flex h-full max-w-[1500px] flex-col px-5 pb-[58px] pt-[64px] md:grid md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-[4vw] md:px-[4.5vw] md:pb-[72px] md:pt-[90px]">
        <div className="flex min-h-0 flex-col justify-center">
          <p className="text-[12.5px] font-bold uppercase tracking-[0.16em] md:text-[14px]">{c.kicker}</p>
          <h1 className="mt-2 flex overflow-hidden pb-[0.08em] font-black leading-[0.95] tracking-[-0.055em] text-[#072723]" style={{ fontSize: "min(15.5vw, 11svh)" }}>
            {word.split("").map((ch, i) => {
              const k = Math.min(1, Math.max(0, e * 2.2 - i * 0.08));
              return (
                <span key={i} className="inline-block" style={{ transform: `translateY(${(1 - smooth(k)) * 105}%)`, fontStyle: i >= 5 ? "italic" : undefined, fontWeight: i >= 5 ? 700 : 900 }}>
                  {ch}
                </span>
              );
            })}
          </h1>
          <p className="mt-3 max-w-[34ch] text-[21px] font-extrabold leading-[1.18] tracking-[-0.015em] md:mt-5 md:text-[clamp(26px,2.4vw,40px)]">{c.head}</p>
          <p className="mt-2 max-w-[46ch] text-[16px] font-medium leading-[1.45] md:mt-4 md:text-[clamp(18px,1.35vw,22px)]">{c.line}</p>
          <p className="mt-3 inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.16em] md:mt-6">
            {c.cta} <span className="cue inline-block">↓</span>
          </p>
        </div>
        <div className="relative mt-3 min-h-0 flex-1 md:mt-0 md:flex md:items-center">
          <svg viewBox={`0 0 600 ${bh + 230}`} className="h-full max-h-[40svh] w-full md:max-h-[calc(100svh-180px)]" preserveAspectRatio="xMidYMid meet" aria-hidden>
            <g transform={`translate(300 ${105 - p * 18}) rotate(${(1 - e) * -20 + p * 6}) scale(${1.9 + e * 0.15})`}>
              <path d={LOGO_PATH} transform="translate(-50 -38)" fill="#072723" />
            </g>
            <FlapBoard rows={rows} e={e} x={0} y={220} w={600} cell={34} rowH={66} title={lang === "vi" ? "BẢNG TỶ SỐ · HYPERLIQUID" : "SCOREBOARD · HYPERLIQUID"} />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function Stage({ st, reduced }: { st: ScrollState; reduced: boolean }) {
  const { i, p, t } = st;
  const k = smooth(t);
  const items = t > 0 && i + 1 < FLAT.length ? [i, i + 1] : [i];
  return (
    <div className="fixed inset-0 z-10 overflow-hidden" aria-live="polite">
      {items.map((idx) => {
        const cur = idx === i;
        const f = FLAT[idx];
        const style = reduced
          ? { opacity: cur ? 1 - k : k }
          : cur
            ? { transform: `translateX(${-k * 38}%)`, opacity: 1 - k * 0.9 }
            : { transform: `translateX(${(1 - k) * 45}%)`, opacity: Math.min(1, k * 1.6) };
        return (
          <div key={idx} className="absolute inset-0 will-change-transform" style={{ ...style, zIndex: cur ? 1 : 2 }} aria-hidden={!cur}>
            {f.ci < 0 ? <Cover p={cur ? p : 0} /> : <ScreenView s={chapters[f.ci].screens[f.si]} ci={f.ci} si={f.si} p={cur ? p : 0} active={cur} />}
          </div>
        );
      })}
    </div>
  );
}

export { Logo };
