"use client";
import { memo, useEffect, useLayoutEffect, useRef, useState } from "react";
import { chapters, cover, ui, type Screen, type Tone } from "@/data/story";
import { useI18n, fmtNum, type Lang } from "@/lib/i18n";
import { useEntry, smooth, seg } from "@/hooks/useTime";
import { useIsMobile, useMediaQuery } from "@/hooks/useMedia";
import { FLAT, type ScrollState } from "./App";
import Logo, { Ticks } from "./Logo";
import Scene from "./scenes";
import { asset } from "@/lib/asset";

/** Each tone is a chat wallpaper. ink/mark pass 4.5:1 on their own background and panel. */
export const TONES: Record<Tone, { bg: string; panel: string; head: string; ink: string; mark: string; soft: string; line: string }> = {
  sky: { bg: "#eaf3fa", panel: "#dcebf7", head: "#ffffff", ink: "#0f1b2a", mark: "#0068a8", soft: "#3d5568", line: "rgba(0,104,168,.2)" },
  white: { bg: "#f6f9fc", panel: "#e3edf6", head: "#ffffff", ink: "#0f1b2a", mark: "#0068a8", soft: "#3d5568", line: "rgba(15,27,42,.14)" },
  mint: { bg: "#e9f6ee", panel: "#d3eedd", head: "#ffffff", ink: "#0d2117", mark: "#1f6b41", soft: "#35594a", line: "rgba(31,107,65,.22)" },
  note: { bg: "#fff7de", panel: "#f5e8b8", head: "#fffdf5", ink: "#231a05", mark: "#7a5a00", soft: "#5a4a1e", line: "rgba(122,90,0,.24)" },
  risk: { bg: "#fbede8", panel: "#f4d8cd", head: "#ffffff", ink: "#2e0f08", mark: "#a8361f", soft: "#6a3a2e", line: "rgba(168,54,31,.22)" },
};

/** giant figure: as big as the column allows, capped by the screen height */
function bigFont(text: string, mobile: boolean, short = false) {
  const words = text.split(" ");
  const longest = Math.max(...words.map((w) => w.length));
  const L = text.length;
  const k = 0.62; // average Be Vietnam Pro Black glyph width in em
  if (mobile) {
    const E = L <= 7 || 86 / (k * L) >= 10.5 ? L : Math.max(longest, Math.ceil(L / 2));
    return `min(${(86 / (k * Math.max(E, 2.6))).toFixed(1)}vw, ${L <= 6 ? (short ? 6.5 : 8) : short ? 5 : 6.2}svh)`;
  }
  const E = L <= 11 ? L : Math.max(longest, Math.ceil(L / 2));
  return `min(${(36 / (k * Math.max(E, 2.6))).toFixed(1)}vw, ${L <= 6 ? 13.5 : 10}svh)`;
}

/** the big figure pops in like a sent message, then two delivery ticks draw under it */
function Big({ text, count, tone, lang, mobile, short, e }: { text: string; count?: Screen["vi"]["count"]; tone: (typeof TONES)[Tone]; lang: Lang; mobile: boolean; short: boolean; e: number }) {
  let shown = text;
  if (count && e < 1) {
    const v = count.to * smooth(Math.min(1, e * 1.15));
    shown = `${count.pre ?? ""}${fmtNum(v, count.dec ?? 0, lang)}${count.suf ?? ""}`;
  }
  const pop = seg(e, 0, 0.4);
  const sc = pop < 1 ? 0.82 + 0.26 * Math.sin((pop * Math.PI) / 1.3) : 1;
  const nowrap = !text.includes(" ") || (mobile && 86 / (0.62 * text.length) >= 10.5);
  return (
    <div className="relative self-start" style={{ opacity: Math.min(1, e * 3) }}>
      <div
        className="tnum pb-[0.03em] font-[900] leading-[0.95] tracking-[-0.035em]"
        style={{ fontSize: bigFont(text, mobile, short), color: tone.mark, whiteSpace: nowrap ? "nowrap" : undefined, transform: `scale(${sc})`, transformOrigin: "left bottom" }}
      >
        {shown}
      </div>
      <div className="mt-0.5 hidden items-center gap-1.5 text-[12px] font-semibold md:flex md:text-[13px]" style={{ color: tone.soft, opacity: seg(e, 0.45, 0.7) }}>
        <Ticks k={seg(e, 0.5, 1)} color={tone.mark} w={20} />
        <span>{ui[lang].read}</span>
      </div>
    </div>
  );
}

/** chapter separator, like the date pills in a chat; three small ticks show which screen this is */
function DatePill({ ci, si, n, tone, label, style }: { ci: number; si: number; n: number; tone: (typeof TONES)[Tone]; label: string; style?: React.CSSProperties }) {
  return (
    <div className="pill flex max-w-full items-center gap-2 self-start bg-[rgba(15,27,42,.62)] py-[3px] pl-3 pr-2 text-[12.5px] font-semibold text-white md:text-[14px]" style={style}>
      <span className="tnum">{String(ci + 1).padStart(2, "0")}</span>
      <span className="truncate">{label}</span>
      <span className="ml-1 flex items-center gap-[3px]" aria-label={`${si + 1}/${n}`}>
        {Array.from({ length: n }, (_, i) => (
          <span key={i} className="inline-block h-[7px] w-[7px] rounded-full" style={{ background: i <= si ? "#9fd4f2" : "rgba(255,255,255,.35)" }} />
        ))}
      </span>
    </div>
  );
}

/** the chat window holding a scene: a header with the chat's name, then the picture */
function ChatPanel({ tone, room, done, mobile, short, children, letter }: { tone: (typeof TONES)[Tone]; room: string; done: boolean; mobile: boolean; short: boolean; children: React.ReactNode; letter: string }) {
  const { lang } = useI18n();
  return (
    <div className="panel relative flex flex-col overflow-hidden" style={{ background: tone.panel }}>
      <div className="flex shrink-0 items-center gap-2.5 px-3 py-1.5 md:px-4 md:py-3" style={{ background: tone.head, borderBottom: `1px solid ${tone.line}` }}>
        <span className="grid h-[26px] w-[26px] shrink-0 place-items-center rounded-full text-[13px] font-extrabold text-white md:h-[36px] md:w-[36px] md:text-[15px]" style={{ background: tone.mark }} aria-hidden>
          {letter}
        </span>
        <div className="min-w-0 leading-tight">
          <div className="truncate text-[14px] font-bold md:text-[16px]" style={{ color: tone.ink }}>{room}</div>
          <div className="text-[11.5px] font-medium md:text-[12.5px]" style={{ color: tone.soft }}>
            {done ? ui[lang].online : (
              <span className="typing" aria-label="…" style={{ color: tone.mark }}>
                <span /><span /><span />
              </span>
            )}
          </div>
        </div>
      </div>
      <div className={`relative ${mobile ? (short ? "h-[20svh]" : "h-[24svh]") : ""}`} style={mobile ? undefined : { aspectRatio: "600 / 420" }}>
        {children}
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
  const e = useEntry(700, reduced);
  // on small screens, if the text is taller than its box, it pans up slowly while the screen is held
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
  const play = useEntry(3200, reduced); // the conversation plays by itself; scrolling can push it ahead
  const q = reduced ? 1 : Math.max(p * 1.25, play);
  const tx = s[lang];
  const tone = TONES[s.tone];
  const ch = chapters[ci];
  const fade = (d: number) => ({ opacity: Math.min(1, Math.max(0, (e - d) * 3)), transform: `translateY(${Math.max(0, 1 - (e - d) * 3) * 10}px)` });
  const letter = tx.room.replace(/^[^A-Za-zÀ-ỹ0-9]+/, "").charAt(0).toUpperCase();

  return (
    <div className="wall absolute inset-0" style={{ backgroundColor: tone.bg, color: tone.ink }}>
      <div className="mx-auto flex h-full max-w-[1500px] flex-col gap-2.5 px-4 pb-[50px] pt-[60px] md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-[3.5vw] md:pb-[40px] md:pl-[4.5vw] md:pr-[104px] md:pt-[92px]">
        {/* text */}
        <div ref={box} className="order-2 flex min-h-0 flex-1 flex-col overflow-hidden md:order-1 md:flex-none md:self-stretch" style={{ justifyContent: over > 0 ? "flex-start" : "center" }}>
          <div ref={inner} className="flex flex-col" style={{ transform: `translateY(${pan}px)` }}>
          <DatePill ci={ci} si={si} n={ch.screens.length} tone={tone} label={lang === "vi" ? ch.vi : ch.en} style={fade(0)} />
          <div className="mt-1.5 md:mt-4">
            <Big text={tx.big} count={tx.count} tone={tone} lang={lang} mobile={mobile} short={short} e={e} />
          </div>
          <h2 className={`mt-1 ${short ? "text-[17.5px]" : "text-[19px]"} font-[800] leading-[1.2] tracking-[-0.01em] md:mt-3 md:text-[clamp(26px,2.15vw,36px)]`} style={fade(0.1)}>
            {tx.head}
          </h2>
          <p className={`mt-1 ${short ? "text-[15px] leading-[1.38]" : "text-[16px] leading-[1.42]"} md:mt-3 md:text-[clamp(18px,1.3vw,22px)] md:leading-[1.5]`} style={{ ...fade(0.16), color: tone.ink }}>
            {tx.line}
          </p>
          {tx.tag && (
            <p className="mt-1.5 self-start rounded-[10px] border-[1.5px] px-2.5 py-[1px] text-[12.5px] font-bold md:mt-3 md:text-[14.5px]" style={{ borderColor: tone.mark, color: tone.mark, background: tone.head, ...fade(0.2) }}>
              {tx.tag}
            </p>
          )}
          <ol className="mt-1.5 border-b md:mt-4" style={{ borderColor: tone.line }}>
            {tx.pts.map((t, i) => (
              <li key={i} className={`flex gap-3 border-t ${short ? "py-[3px] text-[14px] leading-[1.32]" : "py-[4px] text-[15px] leading-[1.36]"} md:py-2 md:text-[clamp(17px,1.22vw,20px)] md:leading-[1.42]`} style={{ borderColor: tone.line, ...fade(0.22 + i * 0.06) }}>
                <span className="w-[24px] shrink-0 text-[16px] font-[900] leading-[1.3] tnum md:w-[32px] md:text-[20px]" style={{ color: tone.mark }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{t}</span>
              </li>
            ))}
          </ol>
          {tx.note && (
            <p className="mt-1.5 text-[12px] font-semibold opacity-80 md:mt-2 md:text-[13px]" style={fade(0.4)}>
              {tx.note}
            </p>
          )}
          </div>
        </div>

        {/* the chat window */}
        <div className="order-1 shrink-0 md:order-2 md:self-center" style={{ opacity: Math.min(1, e * 2.5), transform: `translateY(${(1 - smooth(Math.min(1, e * 1.6))) * 14}px)` }}>
          <div className="md:mx-auto md:max-w-[min(100%,calc((100svh-230px)*600/420))]">
            <ChatPanel tone={tone} room={tx.room} done={q >= 1} mobile={mobile} short={short} letter={letter || "•"}>
              <Scene k={s.scene} q={q} lang={lang} reduced={reduced} active={active} tone={s.tone} />
            </ChatPanel>
          </div>
        </div>
      </div>
    </div>
  );
});

/** cover: Vy sends Phong the coffee money; the money bubble flies across and the ticks light up */
function CoverChat({ e, p, lang }: { e: number; p: number; lang: Lang }) {
  const c = cover[lang];
  const k = Math.max(e, p * 1.4);
  const b1 = smooth(seg(k, 0.08, 0.22));
  const b2 = smooth(seg(k, 0.28, 0.48));
  const tk = seg(k, 0.5, 0.66);
  const b3 = smooth(seg(k, 0.66, 0.8));
  const b4 = smooth(seg(k, 0.84, 1));
  const pop = (v: number, right: boolean) => ({ opacity: v, transform: `translateY(${(1 - v) * 14}px) scale(${0.92 + 0.08 * v})`, transformOrigin: right ? "right bottom" : "left bottom" });
  return (
    <div className="panel flex h-full flex-col overflow-hidden bg-[#dcebf7]">
      <div className="flex items-center gap-2.5 border-b border-[rgba(0,104,168,.2)] bg-white px-4 py-2.5 md:py-3">
        <span className="grid h-[30px] w-[30px] place-items-center rounded-full bg-[#0068a8] text-[14px] font-extrabold text-white md:h-[38px] md:w-[38px]">P</span>
        <div className="leading-tight">
          <div className="text-[15px] font-bold md:text-[16px]">{c.room}</div>
          <div className="text-[12px] text-[#3d5568]">{k < 1 ? <span className="typing text-[#0068a8]"><span /><span /><span /></span> : c.status}</div>
        </div>
      </div>
      <div className="wall flex min-h-0 flex-1 flex-col justify-end gap-2.5 overflow-hidden px-3 pb-4 pt-3 md:gap-3.5 md:px-6 md:pb-6">
        <span className="pill self-center bg-[rgba(15,27,42,.55)] px-3 py-[2px] text-[12px] font-semibold text-white md:text-[13px]">{c.today}</span>
        <div className="max-w-[78%] self-end rounded-[20px] rounded-br-[6px] bg-[#0070b8] px-4 py-2.5 text-[15px] leading-[1.35] text-white md:text-[18px]" style={pop(b1, true)}>
          {c.m1}
        </div>
        <div className="flex w-[min(78%,360px)] flex-col gap-1 self-end rounded-[22px] rounded-br-[6px] bg-[#0070b8] px-4 py-3 text-white md:px-5 md:py-4" style={pop(b2, true)}>
          <span className="text-[12.5px] font-semibold opacity-90 md:text-[14px]">{c.sent}</span>
          <span className="flex items-center gap-2 text-[34px] font-[900] leading-none tracking-[-0.02em] md:text-[52px]">
            <img src={asset("/ton-mark-white.png")} alt="" className="h-[0.7em] w-[0.7em]" aria-hidden />
            10 USDT
          </span>
          <span className="mt-1 flex items-center justify-between gap-3 text-[12.5px] md:text-[14px]">
            <span>{c.fee}</span>
            <span className="flex items-center gap-1 font-bold">
              21:04 <Ticks k={tk} color="#9fd4f2" w={20} />
            </span>
          </span>
        </div>
        <div className="max-w-[72%] self-start rounded-[20px] rounded-bl-[6px] bg-white px-4 py-2.5 text-[15px] leading-[1.35] md:text-[18px]" style={pop(b3, false)}>
          {c.m2}
        </div>
        <div className="pill flex items-center gap-2 self-center border-[1.5px] border-[#2e8b57] bg-white px-3 py-1 text-[12.5px] font-bold text-[#1f6b41] md:text-[14px]" style={{ opacity: b4 }}>
          <svg width={14} height={14} viewBox="0 0 16 16" aria-hidden><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" /></svg>
          {c.done}
        </div>
      </div>
    </div>
  );
}

function Cover({ p }: { p: number }) {
  const { lang } = useI18n();
  const [reduced, setReduced] = useState(false);
  useEffect(() => setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  const e = useEntry(2600, reduced);
  const c = cover[lang];
  const f = (d: number) => ({ opacity: Math.min(1, Math.max(0, (e - d) * 4)), transform: `translateY(${Math.max(0, 1 - (e - d) * 4) * 12}px)` });
  return (
    <div className="wall absolute inset-0 overflow-hidden bg-[#eaf3fa] text-[#0f1b2a]">
      <div className="mx-auto flex h-full max-w-[1500px] flex-col gap-3 px-5 pb-[56px] pt-[64px] md:grid md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:gap-[4vw] md:pb-[48px] md:pl-[4.5vw] md:pr-[104px] md:pt-[92px]">
        <div className="flex min-h-0 flex-col justify-center">
          <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#0068a8] md:text-[14px]" style={f(0)}>
            {c.kicker}
          </p>
          <div className="mt-2 flex items-center gap-3 md:mt-4" style={f(0.03)}>
            <Logo className="h-[40px] w-[40px] md:h-[68px] md:w-[68px]" />
            <span className="text-[min(13vw,8svh)] font-[900] leading-none tracking-[-0.04em] md:text-[min(6.4vw,11svh)]">TON · Gram</span>
          </div>
          <h1 className="mt-2 max-w-[22ch] text-[28px] font-[900] leading-[1.02] tracking-[-0.025em] md:mt-4 md:text-[clamp(40px,4.2vw,72px)]" style={f(0.08)}>
            {c.head}
          </h1>
          <p className="mt-2 max-w-[50ch] text-[15.5px] leading-[1.45] md:mt-4 md:text-[clamp(18px,1.3vw,21px)] md:leading-[1.55]" style={f(0.14)}>
            {c.line}
          </p>
          <p className="mt-2 max-w-[50ch] rounded-[16px] bg-white px-3.5 py-2.5 text-[14.5px] font-semibold leading-[1.4] text-[#22384d] shadow-[0_1px_0_rgba(0,104,168,.15)] md:mt-4 md:px-5 md:py-3.5 md:text-[clamp(16px,1.15vw,19px)]" style={f(0.2)}>
            {c.why}
          </p>
          <p className="mt-3 inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.14em] text-[#0068a8] md:mt-6" style={f(0.26)}>
            {c.cta} <span className="cue inline-block">↓</span>
          </p>
        </div>
        <div className="relative min-h-0 flex-1 md:flex md:items-center">
          <div className="h-full max-h-[40svh] w-full md:h-auto md:max-h-[calc(100svh-180px)] md:min-h-[440px]">
            <CoverChat e={e} p={reduced ? 1 : p} lang={lang} />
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
    <div className="fixed inset-0 z-10 overflow-hidden bg-[#cfe0ee]" aria-live="polite">
      {items.map((idx) => {
        const cur = idx === i;
        const f = FLAT[idx];
        // like opening the next chat: it slides in from the right while the current one drifts left and dims
        const style = reduced
          ? { opacity: cur ? 1 - k : k }
          : cur
            ? { transform: `translateX(${-k * 28}%)`, filter: `brightness(${1 - k * 0.18})` }
            : { transform: `translateX(${(1 - k) * 100}%)`, boxShadow: `-24px 0 48px rgba(0,50,90,${0.22 * (1 - k * 0.7)})` };
        return (
          <div key={idx} className="absolute inset-0 will-change-transform" style={{ ...style, zIndex: cur ? 1 : 2 }} aria-hidden={!cur}>
            {f.ci < 0 ? <Cover p={cur ? p : 0} /> : <ScreenView s={chapters[f.ci].screens[f.si]} ci={f.ci} si={f.si} p={cur ? p : 0} active={cur} />}
          </div>
        );
      })}
    </div>
  );
}
