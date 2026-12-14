"use client";
import { memo, useEffect, useLayoutEffect, useRef, useState } from "react";
import { chapters, cover, ui, type Screen, type Side, type Tone } from "@/data/story";
import { useI18n, fmtNum, type Lang } from "@/lib/i18n";
import { useEntry, useClock, smooth, seg } from "@/hooks/useTime";
import { useIsMobile, useMediaQuery } from "@/hooks/useMedia";
import { FLAT, type ScrollState } from "./App";
import Logo from "./Logo";
import Scene, { CoverScene } from "./scenes";

/** Each tone is a room in the building. ink/mark pass 4.5:1 on bg and panel. */
export const TONES: Record<Tone, { bg: string; panel: string; mark: string; soft: string }> = {
  glass: { bg: "#f1fbfd", panel: "#d9f2f7", mark: "#03708a", soft: "#3d4856" },
  steel: { bg: "#f3f4f6", panel: "#e1e5ea", mark: "#3d4856", soft: "#4a5462" },
  gold: { bg: "#fff8e6", panel: "#fbe8b6", mark: "#855300", soft: "#4f4a3a" },
  alarm: { bg: "#fff1ee", panel: "#ffdbd2", mark: "#b3261e", soft: "#5b4650" },
  mint: { bg: "#edf8f1", panel: "#d3efdd", mark: "#1d6a41", soft: "#3f5a4c" },
};
const INK = "#0b2a33";

/** giant figure: as big as the column allows, capped by the screen height */
function bigFont(text: string, mobile: boolean, short = false) {
  const words = text.split(" ");
  const longest = Math.max(...words.map((w) => w.length));
  const L = text.length;
  const k = 0.62;
  if (mobile) {
    const E = L <= 8 || 86 / (k * L) >= 9.5 ? L : Math.max(longest, Math.ceil(L / 2));
    return `min(${(86 / (k * Math.max(E, 2.6))).toFixed(1)}vw, ${L <= 6 ? (short ? 5.8 : 7) : short ? 4.6 : 5.4}svh)`;
  }
  const E = L <= 11 ? L : Math.max(longest, Math.ceil(L / 2));
  return `min(${(36 / (k * Math.max(E, 2.6))).toFixed(1)}vw, ${L <= 6 ? 11.5 : 9}svh)`;
}

function Big({ text, count, tone, lang, mobile, short, e }: { text: string; count?: Screen["vi"]["count"]; tone: (typeof TONES)[Tone]; lang: Lang; mobile: boolean; short: boolean; e: number }) {
  let shown = text;
  if (count && e < 1) {
    const v = count.to * smooth(Math.min(1, e * 1.15));
    shown = `${count.pre ?? ""}${fmtNum(v, count.dec ?? 0, lang)}${count.suf ?? ""}`;
  }
  const nowrap = !text.includes(" ") || (mobile && 86 / (0.62 * text.length) >= 9.5);
  return (
    <div className="relative self-start" style={{ opacity: Math.min(1, e * 3) }}>
      <div className="tnum pb-[0.04em] font-[900] leading-[0.95] tracking-[-0.035em]" style={{ fontSize: bigFont(text, mobile, short), color: tone.mark, whiteSpace: nowrap ? "nowrap" : undefined }}>
        {shown}
      </div>
    </div>
  );
}

/** chapter tab: a tiny cutaway (two buildings and the pipe), the chapter name, and a dot per screen */
function Pill({ ci, si, n, tone, label, style }: { ci: number; si: number; n: number; tone: (typeof TONES)[Tone]; label: string; style?: React.CSSProperties }) {
  return (
    <div className="flex max-w-full items-center gap-2 self-start rounded-[6px] border-[2.5px] bg-white py-[3px] pl-2 pr-3 text-[12.5px] font-bold md:text-[14px]" style={{ borderColor: INK, color: INK, ...style }}>
      <svg width="30" height="16" viewBox="0 0 30 16" aria-hidden className="shrink-0">
        <rect x="1" y="2" width="10" height="9" fill="#5fcade" stroke={INK} strokeWidth="1.5" />
        <rect x="19" y="4" width="10" height="7" fill="#9aa3ad" stroke={INK} strokeWidth="1.5" />
        <path d="M6 11 V14 H24 V11" fill="none" stroke="#c8321f" strokeWidth="2" />
      </svg>
      <span className="mono tnum" style={{ color: tone.mark }}>
        {String(ci + 1).padStart(2, "0")}
      </span>
      <span className="truncate">{label}</span>
      <span className="ml-1 flex items-center gap-[4px]" aria-label={`${si + 1}/${n}`}>
        {Array.from({ length: n }, (_, i) => (
          <span key={i} className="inline-block h-[7px] w-[7px] rounded-[2px] border-[1.5px]" style={{ borderColor: INK, background: i <= si ? INK : "transparent" }} />
        ))}
      </span>
    </div>
  );
}

/** front (what customers saw) and back (what was really going on), joined underneath by the pipe */
function Panels({ l, r, flow, e, short, lang }: { l: Side; r: Side; flow: 0 | 1; e: number; short: boolean; lang: Lang }) {
  const u = ui[lang];
  const k = smooth(seg(e, 0.3, 0.9));
  const box = [
    { bg: "#ffffff", line: "#02a6c2", key: "#03708a", cap: u.front },
    { bg: "#eef0f3", line: "#5c6773", key: "#3d4856", cap: u.back },
  ];
  return (
    <div className="mt-2 md:mt-5">
      <div className="grid grid-cols-2 items-stretch gap-2 md:gap-4">
        {[l, r].map((s, i) => (
          <div
            key={i}
            className={`relative border-[2.5px] ${short ? "px-2 pb-1 pt-1" : "px-2.5 pb-1.5 pt-1.5"} md:px-4 md:pb-3 md:pt-2.5`}
            style={{ borderColor: box[i].line, background: box[i].bg, borderRadius: i === 0 ? "10px 10px 2px 10px" : "10px 10px 10px 2px", opacity: Math.min(1, Math.max(0, (e - 0.18 - i * 0.08) * 3)), transform: `translateY(${(1 - Math.min(1, Math.max(0, (e - 0.18 - i * 0.08) * 3))) * 8}px)` }}
          >
            <div className="mono mb-0.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] md:text-[11.5px]" style={{ color: box[i].line === "#02a6c2" ? "#03708a" : "#4a5462" }}>
              {box[i].cap}
            </div>
            <div className={`font-[800] leading-tight ${short ? "text-[12.5px]" : "text-[13px]"} md:text-[clamp(14px,1vw,16px)]`} style={{ color: box[i].key }}>
              {s.k}
            </div>
            <div className={`mt-0.5 font-medium text-[#0b2a33] ${short ? "text-[13.5px] leading-[1.3]" : "text-[14.5px] leading-[1.34]"} md:mt-1 md:text-[clamp(16px,1.15vw,19px)] md:leading-[1.42]`}>{s.t}</div>
          </div>
        ))}
      </div>
      {/* the pipe under the two rooms */}
      <div className="relative mx-[18%] h-[12px] md:h-[16px]" aria-hidden>
        <div className="absolute left-0 top-0 h-full w-[5px] bg-[#5c6773]" />
        <div className="absolute right-0 top-0 h-full w-[5px] bg-[#5c6773]" />
        <div className="absolute inset-x-0 bottom-0 h-[6px] overflow-hidden rounded-[2px] bg-[#5c6773]/30 md:h-[7px]">
          {flow ? <div className="pipe-flow absolute inset-y-0 left-0" style={{ width: `${k * 100}%` }} /> : <div className="absolute inset-0 bg-[#5c6773]/50" />}
        </div>
      </div>
    </div>
  );
}

const ScreenView = memo(function ScreenView({ s, ci, si, p, active }: { s: Screen; ci: number; si: number; p: number; active: boolean }) {
  const { lang } = useI18n();
  const mobile = useIsMobile();
  const short = useMediaQuery("(max-width: 900px) and (max-height: 780px)");
  const [reduced, setReduced] = useState(false);
  useEffect(() => setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  const e = useEntry(800, reduced);
  const box = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [over, setOver] = useState(0);
  useLayoutEffect(() => {
    const m = () => setOver(box.current && inner.current ? Math.max(0, inner.current.offsetHeight - box.current.clientHeight + 6) : 0);
    m();
    const t = setTimeout(m, 450);
    window.addEventListener("resize", m);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", m);
    };
  }, [lang, mobile, short]);
  const pan = over > 0 ? -over * smooth(seg(p, 0.12, 0.8)) : 0;
  const play = useEntry(3200, reduced);
  const q = reduced ? 1 : Math.max(p * 1.25, play);
  const tx = s[lang];
  const tone = TONES[s.tone];
  const ch = chapters[ci];
  const fade = (d: number) => ({ opacity: Math.min(1, Math.max(0, (e - d) * 3)), transform: `translateY(${Math.max(0, 1 - (e - d) * 3) * 10}px)` });

  return (
    <div className="grid-bg absolute inset-0" style={{ backgroundColor: tone.bg, color: INK }}>
      <div className="mx-auto flex h-full max-w-[1500px] flex-col gap-2.5 px-4 pb-[50px] pt-[92px] md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-[3.5vw] md:pb-[40px] md:pl-[4.5vw] md:pr-[104px] md:pt-[124px]">
        <div ref={box} className="order-2 flex min-h-0 flex-1 flex-col overflow-hidden md:order-1 md:flex-none md:self-stretch" style={{ justifyContent: over > 0 ? "flex-start" : "center" }}>
          <div ref={inner} className="flex flex-col pb-1 pr-1" style={{ transform: `translateY(${pan}px)` }}>
            <Pill ci={ci} si={si} n={ch.screens.length} tone={tone} label={lang === "vi" ? ch.vi : ch.en} style={fade(0)} />
            <div className="mt-1.5 md:mt-4">
              <Big text={tx.big} count={tx.count} tone={tone} lang={lang} mobile={mobile} short={short} e={e} />
            </div>
            <h2 className={`mt-1 ${short ? "text-[17.5px]" : "text-[19px]"} font-[800] leading-[1.2] tracking-[-0.01em] md:mt-3 md:text-[clamp(26px,2.1vw,36px)]`} style={fade(0.1)}>
              {tx.head}
            </h2>
            <p className={`mt-1 ${short ? "text-[15px] leading-[1.38]" : "text-[16px] leading-[1.42]"} md:mt-3 md:text-[clamp(18px,1.3vw,22px)] md:leading-[1.5]`} style={fade(0.16)}>
              {tx.line}
            </p>
            {tx.tag && (
              <p className="mt-1.5 self-start rounded-[5px] border-[2px] border-dashed bg-white/70 px-3 py-[1px] text-[12.5px] font-bold md:mt-3 md:text-[14.5px]" style={{ borderColor: tone.mark, color: tone.mark, ...fade(0.2) }}>
                {tx.tag}
              </p>
            )}
            <Panels l={tx.l} r={tx.r} flow={s.flow} e={e} short={short} lang={lang} />
            {tx.note && (
              <p className="text-[12px] font-semibold md:mt-1 md:text-[13px]" style={{ ...fade(0.4), color: tone.soft }}>
                {tx.note}
              </p>
            )}
          </div>
        </div>

        <div className="order-1 shrink-0 md:order-2 md:self-center" style={{ opacity: Math.min(1, e * 2.5), transform: `translateY(${(1 - smooth(Math.min(1, e * 1.6))) * 14}px)` }}>
          <div className="md:mx-auto md:max-w-[min(100%,calc((100svh-250px)*600/420))]">
            <div className="mb-1.5 flex md:mb-3">
              <span className="truncate rounded-[5px] px-3 py-[2px] text-[12.5px] font-bold text-white md:text-[14px]" style={{ background: INK }}>
                {tx.room}
              </span>
            </div>
            <div className={`card relative overflow-hidden ${mobile ? (short ? "h-[22svh]" : "h-[26svh]") : ""}`} style={{ background: tone.panel, ...(mobile ? {} : { aspectRatio: "600 / 420" }) }}>
              <Scene k={s.scene} q={q} lang={lang} reduced={reduced} active={active} tone={s.tone} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

function Cover({ p, active }: { p: number; active: boolean }) {
  const { lang } = useI18n();
  const [reduced, setReduced] = useState(false);
  useEffect(() => setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  const e = useEntry(1600, reduced);
  const t = useClock(active, reduced);
  const c = cover[lang];
  const f = (d: number) => ({ opacity: Math.min(1, Math.max(0, (e - d) * 4)), transform: `translateY(${Math.max(0, 1 - (e - d) * 4) * 12}px)` });
  return (
    <div className="grid-bg absolute inset-0 overflow-hidden bg-[#f3fbfc] text-[#0b2a33]">
      <div className="mx-auto flex h-full max-w-[1500px] flex-col gap-2 px-5 pb-[56px] pt-[92px] md:grid md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:gap-[4vw] md:pb-[44px] md:pl-[4.5vw] md:pr-[104px] md:pt-[124px]">
        <div className="flex min-h-0 flex-col justify-center">
          <p className="mono text-[12px] font-semibold uppercase tracking-[0.08em] text-[#03708a] md:text-[14px]" style={f(0)}>
            {c.kicker}
          </p>
          <div className="mt-3 md:mt-5" style={f(0.04)}>
            <Logo className="h-[44px] md:h-[min(9svh,96px)]" />
          </div>
          <p className="mt-2 max-w-[22ch] text-[24px] font-[900] leading-[1.08] tracking-[-0.02em] md:mt-4 md:text-[clamp(30px,3vw,52px)]" style={f(0.1)}>
            <span>{c.head.split(". ")[0]}.</span> <span className="text-[#b3261e]">{c.head.split(". ").slice(1).join(". ")}</span>
          </p>
          <p className="mt-2 max-w-[54ch] text-[15.5px] leading-[1.45] md:mt-4 md:text-[clamp(18px,1.3vw,21px)] md:leading-[1.55]" style={f(0.14)}>
            {c.line}
          </p>
          <p className="mt-2 max-w-[54ch] rounded-[8px] border-[2.5px] border-[#0b2a33] bg-white px-3.5 py-2 text-[14.5px] font-semibold leading-[1.4] md:mt-4 md:px-5 md:py-3 md:text-[clamp(16px,1.15vw,19px)]" style={f(0.2)}>
            {c.why}
          </p>
          <p className="mono mt-3 inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#03708a] md:mt-6" style={f(0.26)}>
            {c.cta} <span className="cue inline-block">↓</span>
          </p>
        </div>
        <div className="relative min-h-0 flex-1 md:flex md:items-center">
          <div className="card mx-auto h-full max-h-[31svh] w-full bg-[#d9f2f7] md:h-auto md:max-h-none md:aspect-[600/420]" style={{ opacity: Math.min(1, e * 2) }}>
            <CoverScene k={reduced ? 1 : Math.min(1, p * 1.3)} t={t} lang={lang} />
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
    <div className="fixed inset-0 z-10 overflow-hidden bg-[#0b2a33]" aria-live="polite">
      {items.map((idx) => {
        const cur = idx === i;
        const f = FLAT[idx];
        // like a shopfront panel sliding aside: the current screen slides left and dims, the next one slides in over it from the right
        const style = reduced
          ? { opacity: cur ? 1 - k : k }
          : cur
            ? { transform: `translateX(${-k * 30}%) scale(${1 - k * 0.06})`, opacity: 1 - k * 0.6 }
            : { transform: `translateX(${(1 - k) * 100}%)`, boxShadow: `-16px 0 0 rgba(11,42,51,${0.9 * (1 - k)})` };
        return (
          <div key={idx} className="absolute inset-0 will-change-transform" style={{ ...style, zIndex: cur ? 1 : 2 }} aria-hidden={!cur}>
            {f.ci < 0 ? <Cover p={cur ? p : 0} active={cur} /> : <ScreenView s={chapters[f.ci].screens[f.si]} ci={f.ci} si={f.si} p={cur ? p : 0} active={cur} />}
          </div>
        );
      })}
    </div>
  );
}
