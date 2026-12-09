"use client";
import { memo, useEffect, useState } from "react";
import { chapters, cover, type Screen, type Tone } from "@/data/story";
import { useI18n, fmtNum, type Lang } from "@/lib/i18n";
import { useEntry, smooth, seg } from "@/hooks/useTime";
import { useIsMobile, useMediaQuery } from "@/hooks/useMedia";
import { FLAT, type ScrollState } from "./App";
import { Mark, DROP_OUTLINE, DROP_WAVE } from "./Logo";
import Scene from "./scenes";

export const TONES: Record<Tone, { bg: string; card: string; ink: string; fill: string; mark: string; line: string }> = {
  mist: { bg: "#f4f9ff", card: "#dcecff", ink: "#011829", fill: "#2f8cf5", mark: "#1f6fd1", line: "rgba(1,24,41,.13)" },
  sky: { bg: "#e4f1ff", card: "#ffffff", ink: "#011829", fill: "#2f8cf5", mark: "#1f6fd1", line: "rgba(1,24,41,.13)" },
  ice: { bg: "#eaf7fc", card: "#ffffff", ink: "#011829", fill: "#3fa7cf", mark: "#0e6f93", line: "rgba(14,111,147,.2)" },
  risk: { bg: "#fdeee8", card: "#ffffff", ink: "#3a0d04", fill: "#e5482a", mark: "#c2361b", line: "rgba(194,54,27,.2)" },
  safe: { bg: "#e9f7f0", card: "#ffffff", ink: "#04291b", fill: "#1f9d6b", mark: "#15724e", line: "rgba(21,114,78,.2)" },
};

/** giant text size: as big as the column allows, capped by the screen height */
function bigFont(text: string, mobile: boolean, short = false) {
  const words = text.split(" ");
  const longest = Math.max(...words.map((w) => w.length));
  const L = text.length;
  if (mobile) {
    const E = L <= 7 || 86 / (0.6 * L) >= 10.2 ? L : Math.max(longest, Math.ceil(L / 2));
    return `min(${(86 / (0.6 * Math.max(E, 2.4))).toFixed(1)}vw, ${L <= 6 ? (short ? 8 : 10) : short ? 6 : 7.2}svh)`;
  }
  const E = L <= 10 ? L : Math.max(longest, Math.ceil(L / 2));
  return `min(${(40 / (0.6 * Math.max(E, 2.4))).toFixed(1)}vw, ${L <= 6 ? 14.5 : 10.5}svh)`;
}

/** the big number: counts up while it fills with water from the bottom */
function Big({ text, count, tone, lang, mobile, short, e }: { text: string; count?: Screen["vi"]["count"]; tone: (typeof TONES)[Tone]; lang: Lang; mobile: boolean; short: boolean; e: number }) {
  let shown = text;
  if (count && e < 1) {
    const v = count.to * smooth(Math.min(1, e * 1.15));
    shown = `${count.pre ?? ""}${fmtNum(v, count.dec ?? 0, lang)}${count.suf ?? ""}`;
  }
  const lvl = 8 + smooth(seg(e, 0.1, 1)) * 52;
  return (
    <div
      className="fill-text tnum pb-[0.06em] font-extrabold leading-[0.95] tracking-[-0.04em]"
      style={
        {
          fontSize: bigFont(text, mobile, short),
          "--fill": tone.fill,
          "--ink": tone.ink,
          "--lvl": `${lvl}%`,
          whiteSpace: !text.includes(" ") || (mobile && 86 / (0.6 * text.length) >= 10.2) ? "nowrap" : undefined,
          opacity: Math.min(1, e * 2.5),
          transform: `translateY(${(1 - e) * 18}px)`,
        } as React.CSSProperties
      }
    >
      {shown}
    </div>
  );
}

/** three little drops showing which screen of the chapter this is */
function Dots({ n, at, color }: { n: number; at: number; color: string }) {
  return (
    <span className="ml-auto flex items-center gap-1" aria-label={`${at + 1}/${n}`}>
      {Array.from({ length: n }, (_, i) => (
        <svg key={i} width={11} height={14} viewBox="0 0 100 130" aria-hidden>
          <path d={DROP_OUTLINE} fill={i <= at ? color : "none"} stroke={color} strokeWidth={12} />
        </svg>
      ))}
    </span>
  );
}

const ScreenView = memo(function ScreenView({ s, ci, si, p, active }: { s: Screen; ci: number; si: number; p: number; active: boolean }) {
  const { lang } = useI18n();
  const mobile = useIsMobile();
  const short = useMediaQuery("(max-width: 900px) and (max-height: 780px)");
  const [reduced, setReduced] = useState(false);
  useEffect(() => setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  const e = useEntry(700, reduced);
  const tx = s[lang];
  const tone = TONES[s.tone];
  const ch = chapters[ci];
  const fade = (d: number) => ({ opacity: Math.min(1, Math.max(0, (e - d) * 3)), transform: `translateY(${Math.max(0, 1 - (e - d) * 3) * 12}px)` });

  return (
    <div className="ripples absolute inset-0" style={{ background: tone.bg, color: tone.ink }}>
      <div className="mx-auto flex h-full max-w-[1500px] flex-col gap-3 px-5 pb-[54px] pt-[66px] md:grid md:grid-cols-[minmax(0,0.98fr)_minmax(0,1.02fr)] md:gap-[3.5vw] md:pb-[48px] md:pl-[4.5vw] md:pr-[104px] md:pt-[92px]">
        {/* scene: a pool of water on the left */}
        <div
          className={`relative ${short ? "h-[23svh]" : "h-[27svh]"} shrink-0 overflow-hidden rounded-[26px] md:h-auto md:max-h-[calc(100svh-170px)] md:self-center md:rounded-[40px]`}
          style={{ background: tone.card, aspectRatio: mobile ? undefined : "600 / 420", boxShadow: `inset 0 0 0 1.5px ${tone.line}` }}
        >
          <Scene k={s.scene} p={reduced ? 1 : p} e={e} lang={lang} reduced={reduced} active={active} tone={s.tone} />
        </div>

        {/* text */}
        <div className="flex min-h-0 flex-col" style={{ justifyContent: "safe center" }}>
          <div className="mb-2 flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-[0.12em] md:mb-4 md:text-[14px]" style={{ color: tone.mark, ...fade(0) }}>
            <span className="rounded-full px-2 py-[1px] tnum text-white" style={{ background: tone.mark }}>
              {String(ci + 1).padStart(2, "0")}
            </span>
            <span className="truncate">{lang === "vi" ? ch.vi : ch.en}</span>
            <Dots n={ch.screens.length} at={si} color={tone.mark} />
          </div>
          <Big text={tx.big} count={tx.count} tone={tone} lang={lang} mobile={mobile} short={short} e={e} />
          <h2 className={`mt-2 ${short ? "text-[18px]" : "text-[20px]"} font-bold leading-[1.18] tracking-[-0.015em] md:mt-4 md:text-[clamp(27px,2.3vw,38px)]`} style={fade(0.08)}>
            {tx.head}
          </h2>
          <p className={`mt-1.5 ${short ? "text-[15px] leading-[1.38]" : "text-[16.5px] leading-[1.45]"} font-medium md:mt-3 md:text-[clamp(19px,1.4vw,22px)] md:leading-[1.45]`} style={fade(0.14)}>
            {tx.line}
          </p>
          {tx.tag && (
            <p className="mt-2 flex items-center gap-1.5 self-start rounded-full px-3 py-[3px] text-[13px] font-semibold md:mt-3 md:text-[14.5px]" style={{ background: tone.card, boxShadow: `inset 0 0 0 1.5px ${tone.line}`, ...fade(0.18) }}>
              <svg width={10} height={13} viewBox="0 0 100 130" aria-hidden>
                <path d={DROP_OUTLINE} fill={tone.mark} />
              </svg>
              {tx.tag}
            </p>
          )}
          <ol className="mt-2 md:mt-4">
            {tx.pts.map((t, i) => (
              <li key={i} className={`flex gap-3 border-t ${short ? "py-[3px] text-[14px] leading-[1.3]" : "py-[5px] text-[15.5px] leading-[1.36]"} font-medium md:py-2 md:text-[clamp(18px,1.28vw,21px)] md:leading-[1.38]`} style={{ borderColor: tone.line, ...fade(0.2 + i * 0.06) }}>
                <span className="mt-[2px] grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full text-[11px] font-extrabold tnum text-white md:mt-[3px] md:h-[26px] md:w-[26px] md:text-[12px]" style={{ background: tone.mark }}>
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

/** cover: one drop falls into still water, then splits into many streams as you scroll */
function CoverArt({ e, p }: { e: number; p: number }) {
  const fall = smooth(seg(e, 0, 0.55));
  const splash = seg(e, 0.5, 1);
  const split = smooth(seg(p, 0.05, 0.9));
  const N = 9;
  return (
    <svg viewBox="0 0 600 560" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden>
      {/* still water */}
      <rect x={0} y={330} width={600} height={230} rx={36} fill="#dcecff" />
      <path d={`M0 336 Q75 ${326 - splash * 6} 150 336 T300 336 T450 336 T600 336 V560 H0Z`} fill="#bcdcff" opacity={0.7} />
      {/* ripples */}
      {[0, 1, 2].map((i) => {
        const k = Math.max(0, splash - i * 0.2);
        return <ellipse key={i} cx={300} cy={340} rx={40 + k * 220} ry={8 + k * 34} fill="none" stroke="#4da2ff" strokeWidth={3} opacity={k > 0 ? (1 - k) * 0.8 : 0} />;
      })}
      {/* the streams that appear as you scroll */}
      {Array.from({ length: N }, (_, i) => {
        const tx = 40 + (i * 520) / (N - 1);
        const d = `M300 352 C300 ${420} ${tx} ${410} ${tx} 548`;
        return (
          <g key={i} opacity={split}>
            <path d={d} fill="none" stroke="#4da2ff" strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - split} />
            <path d={`M${tx} ${548 - 18} m0 -26 c6 10 14 18 14 26 a14 14 0 0 1 -28 0 c0 -8 8 -16 14 -26z`} fill="#2f8cf5" opacity={seg(split, 0.6, 1)} />
          </g>
        );
      })}
      {/* the drop */}
      <g transform={`translate(${300 - 95} ${-170 + fall * 170 + split * -10}) scale(1.9)`} opacity={1}>
        <path d={DROP_OUTLINE} fill="#4da2ff" />
        <path d={DROP_OUTLINE} fill="none" stroke="#fff" strokeWidth={6} transform="translate(13 15) scale(0.74)" />
        <path d={DROP_WAVE} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" transform="translate(13 15) scale(0.74)" />
      </g>
    </svg>
  );
}

function Cover({ p }: { p: number }) {
  const { lang } = useI18n();
  const [reduced, setReduced] = useState(false);
  useEffect(() => setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  const e = useEntry(1600, reduced);
  const c = cover[lang];
  const lvl = 6 + smooth(seg(e, 0.35, 1)) * 50 + p * 30;
  return (
    <div className="ripples absolute inset-0 overflow-hidden bg-[#f4f9ff] text-[#011829]">
      <div className="mx-auto flex h-full max-w-[1500px] flex-col px-5 pb-[54px] pt-[66px] md:grid md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:gap-[4vw] md:pb-[56px] md:pl-[4.5vw] md:pr-[104px] md:pt-[92px]">
        <div className="flex min-h-0 flex-col justify-center">
          <p className="text-[12.5px] font-bold uppercase tracking-[0.16em] text-[#1f6fd1] md:text-[14px]">{c.kicker}</p>
          <h1
            className="fill-text mt-1 font-extrabold leading-[0.9] tracking-[-0.05em]"
            style={{ fontSize: "min(30vw, 17svh)", "--fill": "#2f8cf5", "--ink": "#011829", "--lvl": `${Math.min(100, lvl)}%` } as React.CSSProperties}
          >
            SUI
          </h1>
          <p className="mt-2 max-w-[30ch] text-[21px] font-bold leading-[1.18] tracking-[-0.015em] md:mt-4 md:text-[clamp(26px,2.3vw,38px)]">{c.head}</p>
          <p className="mt-2 max-w-[48ch] text-[15.5px] font-medium leading-[1.45] md:mt-4 md:text-[clamp(18px,1.3vw,21px)]">{c.line}</p>
          <p className="mt-2 max-w-[48ch] border-l-[3px] border-[#4da2ff] pl-3 text-[14.5px] font-semibold leading-[1.4] md:mt-4 md:text-[clamp(16px,1.15vw,19px)]">{c.why}</p>
          <p className="mt-3 inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.16em] text-[#1f6fd1] md:mt-6">
            {c.cta} <span className="cue inline-block">↓</span>
          </p>
        </div>
        <div className="relative mt-2 min-h-0 flex-1 md:mt-0 md:flex md:items-center">
          <div className="h-full max-h-[34svh] w-full md:max-h-[calc(100svh-170px)]">
            <CoverArt e={e} p={reduced ? 1 : p} />
          </div>
        </div>
      </div>
    </div>
  );
}

/** wave crest riding on top of the screen that is coming in */
function Crest({ color, k }: { color: string; k: number }) {
  const off = k * 120;
  return (
    <svg className="absolute inset-x-0 -top-[39px] h-[40px] w-full" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden>
      <path d={`M${-240 + off} 40 C${-180 + off} 0 ${-60 + off} 0 ${0 + off} 20 S${180 + off} 40 ${240 + off} 20 S${420 + off} 0 ${480 + off} 20 S${660 + off} 40 ${720 + off} 20 S${900 + off} 0 ${960 + off} 20 S${1140 + off} 40 ${1200 + off} 20 S${1380 + off} 0 ${1440 + off} 20 V40Z`} fill={color} />
    </svg>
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
        const bg = f.ci < 0 ? "#f4f9ff" : TONES[chapters[f.ci].screens[f.si].tone].bg;
        const style = reduced
          ? { opacity: cur ? 1 - k : k }
          : cur
            ? { transform: `translateY(${-k * 10}%)`, opacity: 1 - k * 0.5 }
            : { transform: `translateY(${(1 - k) * 104}%)` };
        return (
          <div key={idx} className="absolute inset-0 will-change-transform" style={{ ...style, zIndex: cur ? 1 : 2 }} aria-hidden={!cur}>
            {!cur && !reduced && <Crest color={bg} k={k} />}
            {f.ci < 0 ? <Cover p={cur ? p : 0} /> : <ScreenView s={chapters[f.ci].screens[f.si]} ci={f.ci} si={f.si} p={cur ? p : 0} active={cur} />}
          </div>
        );
      })}
    </div>
  );
}

export { Mark };
