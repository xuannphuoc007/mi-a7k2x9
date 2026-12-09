"use client";
import { memo, useEffect, useState } from "react";
import { chapters, cover, ui, type Screen, type Tone } from "@/data/story";
import { useI18n, fmtNum, type Lang } from "@/lib/i18n";
import { useEntry, smooth, seg } from "@/hooks/useTime";
import { useIsMobile, useMediaQuery } from "@/hooks/useMedia";
import { FLAT, type ScrollState } from "./App";
import Logo from "./Logo";
import Scene from "./scenes";

/** Each tone is a kind of paper on the desk. ink/mark are chosen to pass 4.5:1 on their own background. */
export const TONES: Record<Tone, { bg: string; card: string; ink: string; mark: string; soft: string; line: string }> = {
  paper: { bg: "#fbf8f1", card: "#ffffff", ink: "#1a1a1a", mark: "#1a1a1a", soft: "#efe6d2", line: "rgba(26,26,26,.16)" },
  kraft: { bg: "#f3ead8", card: "#fffdf8", ink: "#1a1a1a", mark: "#5c3f12", soft: "#e6d6b6", line: "rgba(92,63,18,.22)" },
  mint: { bg: "#ecf8f1", card: "#ffffff", ink: "#0f1f18", mark: "#00744c", soft: "#c9f0dc", line: "rgba(0,116,76,.22)" },
  note: { bg: "#fbf3dc", card: "#fffdf6", ink: "#231a05", mark: "#8a5a00", soft: "#f3e2b0", line: "rgba(138,90,0,.24)" },
  risk: { bg: "#fbede7", card: "#ffffff", ink: "#2e0f08", mark: "#b23a22", soft: "#f6d3c6", line: "rgba(178,58,34,.22)" },
};

/** giant serif text: as big as the column allows, capped by the screen height */
function bigFont(text: string, mobile: boolean, short = false) {
  const words = text.split(" ");
  const longest = Math.max(...words.map((w) => w.length));
  const L = text.length;
  const k = 0.6; // average Fraunces glyph width in em
  if (mobile) {
    const E = L <= 7 || 86 / (k * L) >= 10.5 ? L : Math.max(longest, Math.ceil(L / 2));
    return `min(${(86 / (k * Math.max(E, 2.6))).toFixed(1)}vw, ${L <= 6 ? (short ? 8 : 10) : short ? 6 : 7.4}svh)`;
  }
  const E = L <= 11 ? L : Math.max(longest, Math.ceil(L / 2));
  return `min(${(38 / (k * Math.max(E, 2.6))).toFixed(1)}vw, ${L <= 6 ? 14 : 10.5}svh)`;
}

/** the big figure lands like a rubber stamp, then counts up; a postmark wave draws under it */
function Big({ text, count, tone, lang, mobile, short, e }: { text: string; count?: Screen["vi"]["count"]; tone: (typeof TONES)[Tone]; lang: Lang; mobile: boolean; short: boolean; e: number }) {
  let shown = text;
  if (count && e < 1) {
    const v = count.to * smooth(Math.min(1, e * 1.15));
    shown = `${count.pre ?? ""}${fmtNum(v, count.dec ?? 0, lang)}${count.suf ?? ""}`;
  }
  const land = smooth(seg(e, 0, 0.45));
  const wave = smooth(seg(e, 0.35, 0.95));
  const nowrap = !text.includes(" ") || (mobile && 86 / (0.6 * text.length) >= 10.5);
  return (
    <div className="relative self-start" style={{ opacity: Math.min(1, e * 3) }}>
      <div
        className="serif tnum pb-[0.04em] font-[800] leading-[0.95] tracking-[-0.025em]"
        style={{
          fontSize: bigFont(text, mobile, short),
          color: tone.ink,
          whiteSpace: nowrap ? "nowrap" : undefined,
          transform: `scale(${1.22 - 0.22 * land}) rotate(${(1 - land) * -4}deg)`,
          transformOrigin: "left center",
        }}
      >
        {shown}
      </div>
      {/* postmark cancellation lines */}
      <svg className="mt-1 block h-[12px] w-[min(260px,70%)] md:h-[14px]" viewBox="0 0 260 14" preserveAspectRatio="none" aria-hidden>
        {[3, 11].map((y, i) => (
          <path
            key={i}
            d={`M0 ${y} Q16 ${y - 3} 32 ${y} T64 ${y} T96 ${y} T128 ${y} T160 ${y} T192 ${y} T224 ${y} T256 ${y}`}
            fill="none"
            stroke={tone.mark}
            strokeWidth={2}
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1 - wave}
            opacity={0.75}
          />
        ))}
      </svg>
    </div>
  );
}

/** little envelopes showing which screen of the chapter this is */
function Dots({ n, at, color }: { n: number; at: number; color: string }) {
  return (
    <span className="ml-auto flex items-center gap-1.5" aria-label={`${at + 1}/${n}`}>
      {Array.from({ length: n }, (_, i) => (
        <svg key={i} width={18} height={13} viewBox="0 0 18 13" aria-hidden>
          <rect x={1} y={1} width={16} height={11} fill={i <= at ? color : "none"} stroke={color} strokeWidth={1.6} />
          <path d="M1 1 L9 7 L17 1" fill="none" stroke={i <= at ? "#fff" : color} strokeWidth={1.4} />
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
  const e = useEntry(750, reduced);
  const tx = s[lang];
  const tone = TONES[s.tone];
  const ch = chapters[ci];
  const fade = (d: number) => ({ opacity: Math.min(1, Math.max(0, (e - d) * 3)), transform: `translateY(${Math.max(0, 1 - (e - d) * 3) * 10}px)` });

  return (
    <div className="sheet absolute inset-0" style={{ backgroundColor: tone.bg, color: tone.ink }}>
      <div className="mx-auto flex h-full max-w-[1500px] flex-col gap-3 px-5 pb-[56px] pt-[70px] md:grid md:grid-cols-[minmax(0,0.98fr)_minmax(0,1.02fr)] md:gap-[3.5vw] md:pb-[44px] md:pl-[4.5vw] md:pr-[110px] md:pt-[96px]">
        {/* scene: a postcard pinned to the page */}
        <div className="relative shrink-0 md:self-center">
          <div
            className={`postcard relative ${short ? "h-[18svh]" : "h-[25svh]"} overflow-hidden md:h-auto md:max-h-[calc(100svh-180px)]`}
            style={{ aspectRatio: mobile ? undefined : "600 / 420", background: tone.card, outline: `1.5px solid ${tone.line}`, outlineOffset: -7 }}
          >
            <Scene k={s.scene} p={reduced ? 1 : p} e={e} lang={lang} reduced={reduced} active={active} tone={s.tone} />
          </div>
          {/* postmark with the chapter number, half over the corner */}
          <div className="pointer-events-none absolute -right-[30px] -top-[26px] hidden rotate-[-10deg] md:block" style={{ opacity: Math.min(1, e * 2) }}>
            <svg width={78} height={78} viewBox="0 0 100 100" aria-hidden>
              <circle cx={50} cy={50} r={44} fill={tone.bg} fillOpacity={0.85} stroke={tone.mark} strokeWidth={4} />
              <circle cx={50} cy={50} r={36} fill="none" stroke={tone.mark} strokeWidth={1.5} />
              <text x={50} y={44} textAnchor="middle" fontSize={11} fontWeight={700} letterSpacing={1.5} fill={tone.mark}>
                {ui[lang].chapter.toUpperCase()}
              </text>
              <text x={50} y={70} textAnchor="middle" fontSize={26} fontWeight={800} fill={tone.mark} style={{ fontFamily: "var(--font-serif)" }}>
                {String(ci + 1).padStart(2, "0")}
              </text>
            </svg>
          </div>
        </div>

        {/* text */}
        <div className="flex min-h-0 flex-col" style={{ justifyContent: "safe center" }}>
          <div className="mb-2 flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-[0.14em] md:mb-4 md:text-[14px]" style={{ color: tone.mark, ...fade(0) }}>
            <span className="tnum">{String(ci + 1).padStart(2, "0")}</span>
            <span className="h-[1.5px] w-5" style={{ background: tone.mark }} />
            <span className="truncate">{lang === "vi" ? ch.vi : ch.en}</span>
            <Dots n={ch.screens.length} at={si} color={tone.mark} />
          </div>
          <Big text={tx.big} count={tx.count} tone={tone} lang={lang} mobile={mobile} short={short} e={e} />
          <h2 className={`mt-2 ${short ? "text-[18px]" : "text-[20px]"} font-bold leading-[1.2] tracking-[-0.01em] md:mt-4 md:text-[clamp(26px,2.2vw,36px)]`} style={fade(0.1)}>
            {tx.head}
          </h2>
          <p className={`mt-1.5 ${short ? "text-[15px] leading-[1.4]" : "text-[16.5px] leading-[1.45]"} md:mt-3 md:text-[clamp(18px,1.35vw,22px)] md:leading-[1.5]`} style={{ ...fade(0.16), color: tone.ink }}>
            {tx.line}
          </p>
          {tx.tag && (
            <p className="mt-2 self-start border-[1.5px] px-2.5 py-[2px] text-[13px] font-semibold md:mt-3 md:text-[14.5px]" style={{ borderColor: tone.mark, color: tone.mark, background: tone.card, ...fade(0.2) }}>
              {tx.tag}
            </p>
          )}
          <ol className="mt-2 border-b md:mt-4" style={{ borderColor: tone.line }}>
            {tx.pts.map((t, i) => (
              <li key={i} className={`flex gap-3 border-t ${short ? "py-[3px] text-[14px] leading-[1.32]" : "py-[5px] text-[15.5px] leading-[1.38]"} md:py-2 md:text-[clamp(17px,1.25vw,20.5px)] md:leading-[1.4]`} style={{ borderColor: tone.line, ...fade(0.22 + i * 0.06) }}>
                <span className="serif w-[26px] shrink-0 text-[17px] font-[800] leading-[1.25] tnum md:w-[34px] md:text-[22px]" style={{ color: tone.mark }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{t}</span>
              </li>
            ))}
          </ol>
          {tx.note && (
            <p className="mt-1.5 text-[12px] font-semibold uppercase tracking-[0.05em] opacity-80 md:mt-2 md:text-[12.5px]" style={fade(0.4)}>
              {tx.note}
            </p>
          )}
        </div>
      </div>
    </div>
  );
});

/** cover: the 2018 pay envelope gets refused twice; scrolling sends it along the green NEAR route */
function CoverArt({ e, p, lang }: { e: number; p: number; lang: Lang }) {
  const c = cover[lang];
  const st1 = smooth(seg(e, 0.35, 0.6));
  const st2 = smooth(seg(e, 0.6, 0.85));
  const route = smooth(seg(p, 0.05, 0.7));
  const fly = smooth(seg(p, 0.25, 0.9));
  return (
    <svg viewBox="0 0 600 560" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden>
      {/* the stuck red route and the green NEAR route */}
      <g transform="translate(0 440)">
        <text x={20} y={9} fontSize={26} fontWeight={800} fill="#1a1a1a">{lang === "vi" ? "Mỹ" : "US"}</text>
        <path d="M70 0 H250" stroke="#b8402a" strokeWidth={5} strokeDasharray="14 10" />
        <path d="M262 -14 l28 28 M290 -14 l-28 28" stroke="#b8402a" strokeWidth={5} />
        <text x={310} y={9} fontSize={26} fontWeight={700} fill="#b8402a">{c.stuck}</text>
        <path d="M70 52 H560" stroke="#00744c" strokeWidth={7} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - route} />
        <path d="M548 40 l14 12 -14 12" fill="none" stroke="#00744c" strokeWidth={7} opacity={route > 0.95 ? 1 : 0} />
        <text x={560} y={92} fontSize={26} fontWeight={700} fill="#00744c" textAnchor="end" opacity={seg(route, 0.7, 1)}>{c.arrived}</text>
      </g>
      {/* the envelope */}
      <g transform={`translate(${40 + fly * 230} ${40 + fly * 230}) scale(${1 - fly * 0.62}) rotate(${-3 + fly * 3} 260 160)`}>
        <rect x={0} y={0} width={520} height={330} fill="#efe4cf" stroke="#1a1a1a" strokeWidth={3} />
        <path d="M0 0 L260 175 L520 0" fill="none" stroke="#1a1a1a" strokeWidth={3} />
        <path d="M0 330 L200 150 M520 330 L320 150" fill="none" stroke="#1a1a1a" strokeWidth={1.5} opacity={0.35} />
        <rect x={410} y={24} width={84} height={100} fill="#fff" stroke="#1a1a1a" strokeWidth={2.5} strokeDasharray="6 4" />
        <text x={452} y={112} fontSize={18} fontWeight={700} textAnchor="middle" fill="#1a1a1a">2018</text>
        <text x={40} y={250} fontSize={30} fill="#1a1a1a" style={{ fontFamily: "var(--font-serif)" }}>{c.to}</text>
        <text x={40} y={290} fontSize={22} fill="#4d4a42">{c.toLine}</text>
      </g>
      {/* two refusal stamps */}
      <g opacity={1 - fly}>
        <g transform={`translate(290 229) rotate(-10) scale(${1.6 - 0.6 * st1})`} opacity={st1}>
          <rect x={-255} y={-29} width={510} height={58} fill="rgba(251,248,241,.88)" stroke="#b8402a" strokeWidth={5} />
          <text x={0} y={9} fontSize={23} fontWeight={800} letterSpacing={1} textAnchor="middle" fill="#b8402a">{c.stamps[0]}</text>
        </g>
        <g transform={`translate(420 329) rotate(8) scale(${1.6 - 0.6 * st2})`} opacity={st2}>
          <rect x={-130} y={-29} width={260} height={58} fill="rgba(251,248,241,.88)" stroke="#b8402a" strokeWidth={5} />
          <text x={0} y={10} fontSize={25} fontWeight={800} letterSpacing={2} textAnchor="middle" fill="#b8402a">{c.stamps[1]}</text>
        </g>
      </g>
    </svg>
  );
}

function Cover({ p }: { p: number }) {
  const { lang } = useI18n();
  const [reduced, setReduced] = useState(false);
  useEffect(() => setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  const e = useEntry(1800, reduced);
  const c = cover[lang];
  const f = (d: number) => ({ opacity: Math.min(1, Math.max(0, (e - d) * 3)), transform: `translateY(${Math.max(0, 1 - (e - d) * 3) * 12}px)` });
  return (
    <div className="sheet absolute inset-0 overflow-hidden bg-[#fbf8f1] text-[#1a1a1a]">
      <div className="mx-auto flex h-full max-w-[1500px] flex-col px-5 pb-[56px] pt-[70px] md:grid md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:gap-[4vw] md:pb-[56px] md:pl-[4.5vw] md:pr-[110px] md:pt-[96px]">
        <div className="flex min-h-0 flex-col justify-center">
          <p className="text-[12.5px] font-bold uppercase tracking-[0.16em] text-[#b8402a] md:text-[14px]" style={f(0)}>
            {c.kicker}
          </p>
          <div className="mt-2 flex items-center gap-3 md:mt-4" style={f(0.04)}>
            <Logo className="h-[44px] w-[44px] md:h-[72px] md:w-[72px]" />
            <span className="serif text-[min(15vw,9svh)] font-[800] leading-none tracking-[-0.03em] md:text-[min(7vw,12svh)]">NEAR</span>
          </div>
          <h1 className="serif mt-2 max-w-[22ch] text-[26px] font-[800] leading-[1.08] tracking-[-0.015em] md:mt-4 md:text-[clamp(34px,3.6vw,60px)]" style={f(0.1)}>
            {c.head}
          </h1>
          <p className="mt-2 max-w-[50ch] text-[15.5px] leading-[1.45] md:mt-4 md:text-[clamp(18px,1.3vw,21px)] md:leading-[1.55]" style={f(0.18)}>
            {c.line}
          </p>
          <p className="mt-2 max-w-[50ch] border-t border-[#1a1a1a]/20 pt-2 text-[14.5px] font-semibold leading-[1.4] text-[#4d4a42] md:mt-4 md:pt-3 md:text-[clamp(16px,1.15vw,19px)]" style={f(0.24)}>
            {c.why}
          </p>
          <p className="mt-3 inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.16em] text-[#00744c] md:mt-6" style={f(0.3)}>
            {c.cta} <span className="cue inline-block">↓</span>
          </p>
        </div>
        <div className="relative mt-1 min-h-0 flex-1 md:mt-0 md:flex md:items-center">
          <div className="h-full max-h-[34svh] w-full md:max-h-[calc(100svh-180px)]">
            <CoverArt e={e} p={reduced ? 1 : p} lang={lang} />
          </div>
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
    <div className="fixed inset-0 z-10 overflow-hidden bg-[#e9e1cf]" aria-live="polite">
      {items.map((idx) => {
        const cur = idx === i;
        const f = FLAT[idx];
        // the next sheet of paper is laid on top: it slides up with a slight tilt and a shadow
        const style = reduced
          ? { opacity: cur ? 1 - k : k }
          : cur
            ? { transform: `scale(${1 - k * 0.04})`, filter: `brightness(${1 - k * 0.12})` }
            : { transform: `translateY(${(1 - k) * 104}%) rotate(${(1 - k) * -2.2}deg)`, boxShadow: `0 -18px 40px rgba(60,40,10,${0.28 * (1 - k * 0.6)})` };
        return (
          <div key={idx} className="absolute inset-0 will-change-transform" style={{ ...style, zIndex: cur ? 1 : 2, transformOrigin: cur ? "center" : "left bottom" }} aria-hidden={!cur}>
            {f.ci < 0 ? <Cover p={cur ? p : 0} /> : <ScreenView s={chapters[f.ci].screens[f.si]} ci={f.ci} si={f.si} p={cur ? p : 0} active={cur} />}
          </div>
        );
      })}
    </div>
  );
}
