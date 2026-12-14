"use client";
import { memo, useEffect, useLayoutEffect, useRef, useState } from "react";
import { chapters, cover, type Screen, type Tone } from "@/data/story";
import { useI18n, fmtNum, type Lang } from "@/lib/i18n";
import { useEntry, smooth, seg, lerp } from "@/hooks/useTime";
import { useIsMobile, useMediaQuery } from "@/hooks/useMedia";
import { FLAT, type ScrollState } from "./App";
import Logo from "./Logo";
import Scene, { Vault, INK, GREEN, RED, STEEL_D } from "./scenes";

/** Each tone is a kind of paper. ink/mark pass 4.5:1 on their own background and panel. */
export const TONES: Record<Tone, { bg: string; panel: string; ink: string; mark: string; soft: string; line: string }> = {
  paper: { bg: "#fbf6ec", panel: "#f3ead7", ink: "#2a1e10", mark: "#9a4f00", soft: "#5e4a30", line: "rgba(154,79,0,.22)" },
  ledger: { bg: "#eef5ec", panel: "#dcead8", ink: "#10230f", mark: "#2b6a3f", soft: "#3f5a44", line: "rgba(43,106,63,.24)" },
  steel: { bg: "#eceeef", panel: "#dde1e4", ink: "#17191c", mark: "#8a4a00", soft: "#464b52", line: "rgba(61,65,71,.2)" },
  alarm: { bg: "#fbebe6", panel: "#f4d6cc", ink: "#2e0f08", mark: "#a8301c", soft: "#6a3a2e", line: "rgba(168,48,28,.22)" },
  note: { bg: "#fff6da", panel: "#f4e6b5", ink: "#231a05", mark: "#7a5600", soft: "#5a4a1e", line: "rgba(122,86,0,.24)" },
};

/** giant figure: as big as the column allows, capped by the screen height */
function bigFont(text: string, mobile: boolean, short = false) {
  const words = text.split(" ");
  const longest = Math.max(...words.map((w) => w.length));
  const L = text.length;
  const k = 0.62;
  if (mobile) {
    const E = L <= 7 || 86 / (k * L) >= 10.5 ? L : Math.max(longest, Math.ceil(L / 2));
    return `min(${(86 / (k * Math.max(E, 2.6))).toFixed(1)}vw, ${L <= 6 ? (short ? 6 : 7.5) : short ? 4.8 : 5.8}svh)`;
  }
  const E = L <= 11 ? L : Math.max(longest, Math.ceil(L / 2));
  return `min(${(36 / (k * Math.max(E, 2.6))).toFixed(1)}vw, ${L <= 6 ? 12.5 : 9.5}svh)`;
}

/** the big figure is written into the ledger: counts up, then a double rule is drawn under it */
function Big({ text, count, tone, lang, mobile, short, e }: { text: string; count?: Screen["vi"]["count"]; tone: (typeof TONES)[Tone]; lang: Lang; mobile: boolean; short: boolean; e: number }) {
  let shown = text;
  if (count && e < 1) {
    const v = count.to * smooth(Math.min(1, e * 1.15));
    shown = `${count.pre ?? ""}${fmtNum(v, count.dec ?? 0, lang)}${count.suf ?? ""}`;
  }
  const nowrap = !text.includes(" ") || (mobile && 86 / (0.62 * text.length) >= 10.5);
  const rule = seg(e, 0.45, 0.9);
  return (
    <div className="relative self-start" style={{ opacity: Math.min(1, e * 3) }}>
      <div className="tnum pb-[0.04em] font-[900] leading-[0.95] tracking-[-0.035em]" style={{ fontSize: bigFont(text, mobile, short), color: tone.mark, whiteSpace: nowrap ? "nowrap" : undefined }}>
        {shown}
      </div>
      <div className="mt-1 h-[7px] w-full md:mt-1.5" aria-hidden>
        <div className="h-[2px] origin-left" style={{ background: tone.mark, transform: `scaleX(${rule})` }} />
        <div className="mt-[3px] h-[2px] origin-left" style={{ background: tone.mark, transform: `scaleX(${seg(e, 0.55, 1)})` }} />
      </div>
    </div>
  );
}

/** ledger tab: chapter number, name, and which of its three screens this is */
function Tab({ ci, si, n, tone, label, style }: { ci: number; si: number; n: number; tone: (typeof TONES)[Tone]; label: string; style?: React.CSSProperties }) {
  return (
    <div className="flex max-w-full items-center gap-2 self-start rounded-[6px] py-[3px] pl-2 pr-2.5 text-[12.5px] font-semibold text-white md:text-[14px]" style={{ background: tone.mark, ...style }}>
      <span className="mono tnum">{String(ci + 1).padStart(2, "0")}</span>
      <span className="truncate">{label}</span>
      <span className="ml-1 flex items-center gap-[3px]" aria-label={`${si + 1}/${n}`}>
        {Array.from({ length: n }, (_, i) => (
          <span key={i} className="inline-block h-[3px] w-[12px] rounded-full" style={{ background: i <= si ? "#fff" : "rgba(255,255,255,.35)" }} />
        ))}
      </span>
    </div>
  );
}

/** the steel plate that frames each drawing: a riveted frame with an engraved label */
function Plate({ tone, room, num, mobile, short, children }: { tone: (typeof TONES)[Tone]; room: string; num: string; mobile: boolean; short: boolean; children: React.ReactNode }) {
  return (
    <div className="plate relative flex flex-col overflow-hidden" style={{ background: tone.panel }}>
      <div className="flex shrink-0 items-center justify-between gap-3 bg-[#3d4147] px-3 py-1.5 text-white md:px-4 md:py-2.5">
        <span className="mono truncate text-[12.5px] font-semibold uppercase tracking-[0.06em] md:text-[14px]">{room}</span>
        <span className="mono shrink-0 text-[12px] text-[#c9cdd2] md:text-[13px]">#{num}</span>
      </div>
      <div className={`relative ${mobile ? (short ? "h-[20svh]" : "h-[24svh]") : ""}`} style={mobile ? undefined : { aspectRatio: "600 / 420" }}>
        {children}
      </div>
      {["left-2 top-[42px]", "right-2 top-[42px]", "left-2 bottom-2", "right-2 bottom-2"].map((c) => (
        <span key={c} className={`rivet absolute hidden md:block ${c}`} aria-hidden />
      ))}
    </div>
  );
}

const ScreenView = memo(function ScreenView({ s, ci, si, p, active }: { s: Screen; ci: number; si: number; p: number; active: boolean }) {
  const { lang } = useI18n();
  const mobile = useIsMobile();
  const short = useMediaQuery("(max-width: 900px) and (max-height: 780px)");
  const [reduced, setReduced] = useState(false);
  useEffect(() => setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  const e = useEntry(700, reduced);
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
    <div className={`absolute inset-0 ruled tone-${s.tone}`} style={{ backgroundColor: tone.bg, color: tone.ink }}>
      <div className="mx-auto flex h-full max-w-[1500px] flex-col gap-2.5 px-4 pb-[50px] pt-[90px] md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-[3.5vw] md:pb-[40px] md:pl-[4.5vw] md:pr-[104px] md:pt-[118px]">
        {/* text */}
        <div ref={box} className="order-2 flex min-h-0 flex-1 flex-col overflow-hidden md:order-1 md:flex-none md:self-stretch" style={{ justifyContent: over > 0 ? "flex-start" : "center" }}>
          <div ref={inner} className="flex flex-col" style={{ transform: `translateY(${pan}px)` }}>
            <Tab ci={ci} si={si} n={ch.screens.length} tone={tone} label={lang === "vi" ? ch.vi : ch.en} style={fade(0)} />
            <div className="mt-1.5 md:mt-4">
              <Big text={tx.big} count={tx.count} tone={tone} lang={lang} mobile={mobile} short={short} e={e} />
            </div>
            <h2 className={`mt-1 ${short ? "text-[17.5px]" : "text-[19px]"} font-[800] leading-[1.2] tracking-[-0.01em] md:mt-3 md:text-[clamp(26px,2.15vw,36px)]`} style={fade(0.1)}>
              {tx.head}
            </h2>
            <p className={`mt-1 ${short ? "text-[15px] leading-[1.38]" : "text-[16px] leading-[1.42]"} md:mt-3 md:text-[clamp(18px,1.3vw,22px)] md:leading-[1.5]`} style={fade(0.16)}>
              {tx.line}
            </p>
            {tx.tag && (
              <p className="mt-1.5 self-start rounded-[6px] border-[1.5px] border-dashed px-2.5 py-[1px] text-[12.5px] font-bold md:mt-3 md:text-[14.5px]" style={{ borderColor: tone.mark, color: tone.mark, background: "rgba(255,255,255,.6)", ...fade(0.2) }}>
                {tx.tag}
              </p>
            )}
            <ol className="mt-1.5 border-b md:mt-4" style={{ borderColor: tone.line }}>
              {tx.pts.map((t, i) => (
                <li key={i} className={`flex gap-3 border-t ${short ? "py-[3px] text-[14px] leading-[1.32]" : "py-[4px] text-[15px] leading-[1.36]"} md:py-2 md:text-[clamp(17px,1.22vw,20px)] md:leading-[1.42]`} style={{ borderColor: tone.line, ...fade(0.22 + i * 0.06) }}>
                  <span className="mono w-[24px] shrink-0 text-[15px] font-bold leading-[1.4] tnum md:w-[32px] md:text-[18px]" style={{ color: tone.mark }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ol>
            {tx.note && (
              <p className="mt-1.5 text-[12px] font-semibold md:mt-2 md:text-[13px]" style={{ ...fade(0.4), color: tone.soft }}>
                {tx.note}
              </p>
            )}
          </div>
        </div>

        {/* the riveted plate holding the drawing */}
        <div className="order-1 shrink-0 md:order-2 md:self-center" style={{ opacity: Math.min(1, e * 2.5), transform: `translateY(${(1 - smooth(Math.min(1, e * 1.6))) * 14}px)` }}>
          <div className="md:mx-auto md:max-w-[min(100%,calc((100svh-260px)*600/420))]">
            <Plate tone={tone} room={tx.room} num={`${String(ci + 1).padStart(2, "0")}-${si + 1}`} mobile={mobile} short={short}>
              <Scene k={s.scene} q={q} lang={lang} reduced={reduced} active={active} tone={s.tone} />
            </Plate>
          </div>
        </div>
      </div>
    </div>
  );
});

/** cover: the vault from the outside says "full"; the door swings open and it is nearly empty */
function CoverVault({ k, lang }: { k: number; lang: Lang }) {
  const c = cover[lang];
  const open = smooth(seg(k, 0.35, 0.75));
  const vault = Math.round(lerp(850000, 0, smooth(seg(k, 0.35, 0.9))));
  const level = lerp(0.85, 0.02, smooth(seg(k, 0.3, 0.7)));
  const fmt = (n: number) => n.toLocaleString(lang === "vi" ? "vi-VN" : "en-US");
  return (
    <svg viewBox="0 0 600 520" className="h-full w-full" role="img" aria-label={c.head}>
      <Vault x={150} y={60} w={300} h={330} level={level} open={open} r={15} plate={c.plate} glow={open > 0.95 ? RED : undefined} />
      <g>
        <rect x={20} y={420} width={270} height={84} rx={14} fill="#d7ebd9" stroke={GREEN} strokeWidth={3} />
        <text x={40} y={452} fontSize={24} fontWeight={700} fill={GREEN}>
          {c.book}
        </text>
        <text x={40} y={490} fontSize={32} fontWeight={700} fill={INK} fontFamily="var(--font-mono)">
          850.000
        </text>
        <rect x={310} y={420} width={270} height={84} rx={14} fill={vault < 400000 ? "#f6d3c9" : "#e4e6e8"} stroke={vault < 400000 ? RED : STEEL_D} strokeWidth={3} />
        <text x={330} y={452} fontSize={24} fontWeight={700} fill={vault < 400000 ? RED : STEEL_D}>
          {c.vault}
        </text>
        <text x={330} y={490} fontSize={32} fontWeight={700} fill={INK} fontFamily="var(--font-mono)">
          {k < 0.3 ? "?" : vault < 5000 ? "≈ 0" : fmt(vault)}
        </text>
      </g>
    </svg>
  );
}

function Cover({ p }: { p: number }) {
  const { lang } = useI18n();
  const [reduced, setReduced] = useState(false);
  useEffect(() => setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  const e = useEntry(3000, reduced);
  const c = cover[lang];
  const f = (d: number) => ({ opacity: Math.min(1, Math.max(0, (e - d) * 4)), transform: `translateY(${Math.max(0, 1 - (e - d) * 4) * 12}px)` });
  return (
    <div className="ruled absolute inset-0 overflow-hidden bg-[#fbf6ec] text-[#2a1e10]">
      <div className="mx-auto flex h-full max-w-[1500px] flex-col gap-2 px-5 pb-[56px] pt-[92px] md:grid md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:gap-[4vw] md:pb-[44px] md:pl-[4.5vw] md:pr-[104px] md:pt-[118px]">
        <div className="flex min-h-0 flex-col justify-center">
          <p className="mono text-[12.5px] font-semibold uppercase tracking-[0.1em] text-[#9a4f00] md:text-[14px]" style={f(0)}>
            {c.kicker}
          </p>
          <div className="mt-2 md:mt-4" style={f(0.03)}>
            <Logo className="h-[34px] w-auto md:h-[64px]" />
          </div>
          <h1 className="mt-2 text-[min(10.5vw,6.6svh)] font-[900] leading-[0.98] tracking-[-0.035em] md:mt-3 md:text-[min(5.6vw,10svh)]" style={f(0.06)}>
            {c.title}
          </h1>
          <p className="mt-1.5 max-w-[24ch] text-[22px] font-[800] leading-[1.1] text-[#a8301c] md:mt-3 md:text-[clamp(28px,2.6vw,44px)]" style={f(0.1)}>
            {c.head}
          </p>
          <p className="mt-2 max-w-[52ch] text-[15.5px] leading-[1.45] md:mt-4 md:text-[clamp(18px,1.3vw,21px)] md:leading-[1.55]" style={f(0.14)}>
            {c.line}
          </p>
          <p className="mt-2 max-w-[52ch] border-l-4 border-[#f39a1e] bg-white/70 px-3.5 py-2 text-[14.5px] font-semibold leading-[1.4] md:mt-4 md:px-5 md:py-3 md:text-[clamp(16px,1.15vw,19px)]" style={f(0.2)}>
            {c.why}
          </p>
          <p className="mono mt-3 inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#9a4f00] md:mt-6" style={f(0.26)}>
            {c.cta} <span className="cue inline-block">↓</span>
          </p>
        </div>
        <div className="relative min-h-0 flex-1 md:flex md:items-center">
          <div className="mx-auto h-full max-h-[34svh] w-full md:h-auto md:max-h-[calc(100svh-190px)]">
            <CoverVault k={reduced ? 1 : Math.max(e, p * 1.4)} lang={lang} />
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
    <div className="fixed inset-0 z-10 overflow-hidden bg-[#3d4147]" aria-live="polite">
      {items.map((idx) => {
        const cur = idx === i;
        const f = FLAT[idx];
        // like turning to the next ledger page: it rises from below while the current one lifts away and darkens
        const style = reduced
          ? { opacity: cur ? 1 - k : k }
          : cur
            ? { transform: `translateY(${-k * 14}%) scale(${1 - k * 0.04})`, filter: `brightness(${1 - k * 0.3})` }
            : { transform: `translateY(${(1 - k) * 100}%)`, boxShadow: `0 -18px 40px rgba(20,14,6,${0.3 * (1 - k * 0.6)})` };
        return (
          <div key={idx} className="absolute inset-0 will-change-transform" style={{ ...style, zIndex: cur ? 1 : 2 }} aria-hidden={!cur}>
            {f.ci < 0 ? <Cover p={cur ? p : 0} /> : <ScreenView s={chapters[f.ci].screens[f.si]} ci={f.ci} si={f.si} p={cur ? p : 0} active={cur} />}
          </div>
        );
      })}
    </div>
  );
}

