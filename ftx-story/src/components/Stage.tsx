"use client";
import { memo, useEffect, useLayoutEffect, useRef, useState } from "react";
import { chapters, cover, STOPS, type Hud, type Screen, type Tone } from "@/data/story";
import { useI18n, fmtNum, type Lang } from "@/lib/i18n";
import { asset } from "@/lib/asset";
import { useEntry, useClock, smooth, seg } from "@/hooks/useTime";
import { useIsMobile, useMediaQuery } from "@/hooks/useMedia";
import { FLAT, stopPos, type ScrollState } from "./App";
import { Shaft, Strip, Display } from "./Elevator";
import Scene from "./scenes";

const INK = "#0b2a33";

/** accent per screen (the big figure); ink/mark pass 4.5:1 on every wall */
const MARK: Record<Tone, string> = { glass: "#03708a", steel: "#3d4856", gold: "#855300", alarm: "#b3261e", mint: "#1d6a41" };
/** wall colour per floor (chapter) */
const WALL = ["#eef9fb", "#fff7e3", "#eef0f3", "#e9f5f7", "#fff0ec", "#efe6d6", "#ecebe6", "#edf8f1"];
const SOFT = "#3d4856";

/** giant figure on the wall: as big as the column allows, capped by the screen height */
function bigFont(text: string, mobile: boolean) {
  const L = text.length;
  const longest = Math.max(...text.split(" ").map((w) => w.length));
  if (mobile) {
    const E = L <= 9 ? L : Math.max(longest, Math.ceil(L / 2));
    return `min(${(84 / (0.6 * Math.max(E, 3))).toFixed(1)}vw, 7svh)`;
  }
  const E = L <= 10 ? L : Math.max(longest, Math.ceil(L / 2));
  return `min(${(30 / (0.6 * Math.max(E, 3))).toFixed(1)}vw, 10svh)`;
}

function Big({ text, count, color, lang, mobile, e }: { text: string; count?: Screen["vi"]["count"]; color: string; lang: Lang; mobile: boolean; e: number }) {
  let shown = text;
  if (count && e < 1) {
    const v = count.to * smooth(Math.min(1, e * 1.15));
    shown = `${count.pre ?? ""}${fmtNum(v, count.dec ?? 0, lang)}${count.suf ?? ""}`;
  }
  return (
    <div className="tnum font-[900] leading-[0.92] tracking-[-0.04em]" style={{ fontSize: bigFont(text, mobile), color, opacity: Math.min(1, e * 3) }}>
      {shown}
    </div>
  );
}

/** the room on one floor, one screen of it */
const Room = memo(function Room({ s, ci, si, p, active }: { s: Screen; ci: number; si: number; p: number; active: boolean }) {
  const { lang } = useI18n();
  const mobile = useIsMobile();
  const short = useMediaQuery("(max-width: 900px) and (max-height: 780px)");
  const [reduced, setReduced] = useState(false);
  useEffect(() => setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  const e = useEntry(800, reduced);
  const play = useEntry(3200, reduced);
  const q = reduced ? 1 : Math.max(p * 1.25, play);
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
  const tx = s[lang];
  const mark = MARK[s.tone];
  const ch = chapters[ci];
  const f = (d: number) => ({ opacity: Math.min(1, Math.max(0, (e - d) * 3)), transform: `translateY(${Math.max(0, 1 - (e - d) * 3) * 12}px)` });

  return (
    <div className="absolute inset-0 flex flex-col gap-2 px-4 pb-4 pt-2 md:grid md:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] md:items-center md:gap-[3.2vw] md:px-[3.4vw] md:pb-[34px] md:pt-[64px]">
      {/* the scene: a glass wall into the room */}
      <div className="shrink-0" style={{ opacity: Math.min(1, e * 2.5) }}>
        <div className="mb-1 flex md:mb-2">
          <span className="truncate rounded-[3px] bg-[#0b2a33] px-2 py-[1px] text-[12px] font-bold text-white md:text-[13.5px]">{tx.room}</span>
        </div>
        <div className={`relative overflow-hidden rounded-[4px] border-[3px] border-[#0b2a33] bg-white p-[6px] md:p-[10px] ${mobile ? (short ? "h-[23svh]" : "h-[27svh]") : ""}`} style={mobile ? {} : { aspectRatio: "600 / 420", maxHeight: "calc(100svh - 215px)", marginInline: "auto" }}>
          <div className="relative h-full w-full overflow-hidden" style={{ background: WALL[ci] }}>
            <Scene k={s.scene} q={q} lang={lang} reduced={reduced} active={active} tone={s.tone} />
          </div>
        </div>
      </div>

      {/* the wall sign */}
      <div ref={box} className="flex min-h-0 flex-1 flex-col overflow-hidden md:max-h-[calc(100svh-150px)]" style={{ justifyContent: over > 0 ? "flex-start" : "center" }}>
        <div ref={inner} className="flex flex-col pb-1" style={{ transform: `translateY(${pan}px)` }}>
          <Big text={tx.big} count={tx.count} color={mark} lang={lang} mobile={mobile} e={e} />
          <div className="relative mt-2 rounded-[6px] border-[3px] border-[#0b2a33] bg-white px-3.5 pb-3 pt-3 md:mt-4 md:px-6 md:pb-5 md:pt-5" style={f(0.08)}>
            {[
              [8, 8],
              [8, -1],
              [-1, 8],
              [-1, -1],
            ].map(([x, y], k) => (
              <span key={k} className="absolute h-[7px] w-[7px] rounded-full bg-[#9aa3ad]" style={{ [x < 0 ? "right" : "left"]: 7, [y < 0 ? "bottom" : "top"]: 7 } as React.CSSProperties} />
            ))}
            <h2 className={`${short ? "text-[17px]" : "text-[18.5px]"} font-[800] leading-[1.18] tracking-[-0.01em] md:text-[clamp(23px,1.85vw,32px)]`}>{tx.head}</h2>
            <p className={`mt-1 ${short ? "text-[15px] leading-[1.38]" : "text-[16px] leading-[1.42]"} md:mt-2.5 md:text-[clamp(18px,1.3vw,22px)] md:leading-[1.5]`}>{tx.line}</p>
            {tx.tag && (
              <p className="mt-2 inline-block rounded-[3px] px-2 py-[1px] text-[12.5px] font-bold text-white md:mt-3 md:text-[14px]" style={{ background: mark }}>
                {tx.tag}
              </p>
            )}
          </div>
          {/* the two details: what was said upstairs, what was under the floor */}
          <div className="mt-2 flex flex-col md:mt-3" style={f(0.2)}>
            <div className="rounded-[6px] border-l-[6px] border-[#02a6c2] bg-white/80 px-3 py-1.5 md:px-4 md:py-2.5">
              <div className="text-[13px] font-[800] text-[#03708a] md:text-[clamp(14px,0.95vw,16px)]">{tx.l.k}</div>
              <div className={`${short ? "text-[13.5px]" : "text-[14.5px]"} font-medium leading-[1.35] md:text-[clamp(16.5px,1.2vw,19.5px)] md:leading-[1.42]`}>{tx.l.t}</div>
            </div>
            <div className="relative ml-6 h-[12px] w-[6px] md:h-[16px]" aria-hidden>
              <div className={s.flow ? "pipe-flow absolute inset-0" : "absolute inset-0 bg-[#9aa3ad]"} style={s.flow ? { backgroundImage: "repeating-linear-gradient(180deg, #c8321f 0 6px, transparent 6px 10px)" } : {}} />
            </div>
            <div className="rounded-[6px] border-l-[6px] border-[#5c6773] bg-[#0b2a33]/[0.06] px-3 py-1.5 md:px-4 md:py-2.5">
              <div className="text-[13px] font-[800] text-[#3d4856] md:text-[clamp(14px,0.95vw,16px)]">{tx.r.k}</div>
              <div className={`${short ? "text-[13.5px]" : "text-[14.5px]"} font-medium leading-[1.35] md:text-[clamp(16.5px,1.2vw,19.5px)] md:leading-[1.42]`}>{tx.r.t}</div>
            </div>
          </div>
          {tx.note && (
            <p className="mt-1.5 text-[12px] font-semibold md:mt-2 md:text-[13px]" style={{ ...f(0.35), color: SOFT }}>
              {tx.note}
            </p>
          )}
          <span className="sr-only">{`${ch.code} · ${si + 1}/${ch.screens.length}`}</span>
        </div>
      </div>
    </div>
  );
});

/** the floor around the room: ceiling and floor slabs, the stencilled floor name, the giant floor number */
function Floor({ ci, si, children }: { ci: number; si: number; children: React.ReactNode }) {
  const { lang } = useI18n();
  const ch = chapters[ci];
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: WALL[ci], color: INK }}>
      <div className="pointer-events-none absolute -bottom-[6vh] right-[-1vw] select-none font-[900] leading-none tracking-[-0.06em]" style={{ fontSize: "min(52vh, 40vw)", color: "transparent", WebkitTextStroke: "3px rgba(11,42,51,0.09)" }} aria-hidden>
        {ch.code}
      </div>
      <div className="absolute inset-x-0 top-0 h-[12px] md:h-[16px]" style={{ background: "repeating-linear-gradient(135deg, #0b2a33 0 10px, #33525b 10px 20px)" }} />
      <div className="absolute inset-x-0 bottom-0 h-[10px] md:h-[14px] bg-[#0b2a33]" />
      <div className="absolute left-4 right-4 top-[18px] z-10 hidden items-center gap-3 md:left-[3.4vw] md:top-[26px] md:flex">
        <span className="mono rounded-[3px] border-2 border-[#0b2a33] bg-white px-2 py-[1px] text-[14px] font-semibold">{lang === "vi" ? (ch.code.startsWith("B") ? `HẦM ${ch.code}` : `TẦNG ${ch.code}`) : ch.code.startsWith("B") ? `BASEMENT ${ch.code}` : `FLOOR ${ch.code}`}</span>
        <span className="mono text-[14px] font-semibold uppercase tracking-[0.1em]">{lang === "vi" ? ch.room.vi : ch.room.en}</span>
        <span className="text-[14px] font-semibold text-[#3d4856]">· {lang === "vi" ? ch.vi : ch.en}</span>
        <span className="ml-1 flex gap-[5px]">
          {ch.screens.map((_, k) => (
            <span key={k} className="h-[9px] w-[9px] border-2 border-[#0b2a33]" style={{ background: k <= si ? INK : "transparent" }} />
          ))}
        </span>
      </div>
      {children}
    </div>
  );
}

/** the cover: the roof, with the big FTX sign */
function Roof({ p, active }: { p: number; active: boolean }) {
  const { lang } = useI18n();
  const [reduced, setReduced] = useState(false);
  useEffect(() => setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  const e = useEntry(1600, reduced);
  const t = useClock(active, reduced);
  const c = cover[lang];
  const f = (d: number) => ({ opacity: Math.min(1, Math.max(0, (e - d) * 4)), transform: `translateY(${Math.max(0, 1 - (e - d) * 4) * 12}px)` });
  const bulbs = 22;
  const flick = reduced ? 1 : 0.65 + 0.35 * Math.abs(Math.sin(t * 2.3));
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: "linear-gradient(180deg, #cfeef4 0%, #eef9fb 60%)" }}>
      <svg className="absolute bottom-0 right-0 h-auto w-full md:w-[min(64%,calc((100svh-60px)*0.42*1200/520))]" viewBox="0 0 1200 520" overflow="visible" style={{ overflow: "visible" }} aria-hidden>
        {/* sign frame */}
        <g transform={`translate(0 ${(1 - smooth(Math.min(1, e * 1.3))) * 30})`}>
          <rect x={560} y={60} width={14} height={200} fill={INK} />
          <rect x={1000} y={60} width={14} height={200} fill={INK} />
          <path d="M574 250 L1000 120 M574 120 L1000 250" stroke={INK} strokeWidth={6} />
          <rect x={520} y={20} width={540} height={170} rx={6} fill="#ffffff" stroke={INK} strokeWidth={8} />
          {Array.from({ length: bulbs }, (_, i) => (
            <circle key={i} cx={540 + i * (500 / (bulbs - 1))} cy={34} r={6} fill="#ffd56b" opacity={(i + Math.floor(t * 3)) % 4 === 0 ? 1 : flick * 0.75} />
          ))}
          <image href={asset("/ftx-logo.png")} x={570} y={58} width={440} height={143} />
        </g>
        {/* roof */}
        <rect x={-2400} y={260} width={3600} height={260} fill="#5fcade" />
        <rect x={-2400} y={260} width={3600} height={22} fill={INK} />
        {Array.from({ length: 36 }, (_, i) => (
          <rect key={i} x={30 + (i - 24) * 100} y={320} width={70} height={200} fill="#c6eef5" stroke={INK} strokeWidth={5} />
        ))}
        {/* elevator machine room */}
        <rect x={120} y={150} width={220} height={110} fill="#e1e5ea" stroke={INK} strokeWidth={6} />
        <rect x={150} y={175} width={70} height={85} fill="#9aa3ad" stroke={INK} strokeWidth={4} />
        <text x={290} y={215} textAnchor="middle" fontSize={26} fontWeight={800} fill={INK}>
          LIFT
        </text>
        <line x1={350} y1={260} x2={350} y2={90} stroke={INK} strokeWidth={6} />
        <circle cx={350} cy={86} r={9} fill="#c8321f" opacity={flick} />
      </svg>
      <div className="relative flex h-full max-w-[min(100%,720px)] flex-col justify-start px-5 pb-[44vw] pt-[16px] md:pb-0 md:pl-[3.4vw] md:pr-[4vw] md:pt-[7vh]">
        <p className="mono text-[12px] font-semibold uppercase tracking-[0.08em] text-[#03708a] md:text-[14px]" style={f(0)}>
          {c.kicker}
        </p>
        <h1 className="mt-2 max-w-[17ch] text-[min(9vw,5.4svh)] font-[900] leading-[0.98] tracking-[-0.035em] md:mt-3 md:text-[min(4.6vw,8svh)]" style={f(0.06)}>
          {c.head.split(". ")[0]}. <span className="text-[#b3261e]">{c.head.split(". ").slice(1).join(". ")}</span>
        </h1>
        <p className="mt-2 max-w-[60ch] text-[15px] leading-[1.45] md:mt-4 md:text-[clamp(17px,1.2vw,20px)] md:leading-[1.55]" style={f(0.12)}>
          {c.line}
        </p>
        <p className="mt-2 hidden max-w-[60ch] border-l-[5px] border-[#02a6c2] pl-3 text-[15px] font-semibold leading-[1.4] md:mt-3 md:block md:text-[clamp(16px,1.1vw,18.5px)]" style={f(0.18)}>
          {c.why}
        </p>
        <p className="mono mt-3 inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#03708a] md:mt-5" style={f(0.24)}>
          {lang === "vi" ? "Cuộn để đi thang máy xuống" : "Scroll to ride the elevator down"} <span className="cue inline-block">▼</span>
        </p>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[10px] bg-[#0b2a33] md:h-[14px]" style={{ opacity: p }} />
    </div>
  );
}

/** a stop on the stage: the roof (cover) or a room inside its floor */
function StopView({ idx, p, active }: { idx: number; p: number; active: boolean }) {
  const f = FLAT[idx];
  if (f.ci < 0) return <Roof p={p} active={active} />;
  return (
    <Floor ci={f.ci} si={f.si}>
      <Room s={chapters[f.ci].screens[f.si]} ci={f.ci} si={f.si} p={p} active={active} />
    </Floor>
  );
}

/** brushed-steel elevator doors; close = 0 open … 1 shut */
function Doors({ close, code, shake }: { close: number; code: string; shake: number }) {
  const { lang } = useI18n();
  if (close <= 0.001) return null;
  const steel = "repeating-linear-gradient(90deg, #cfd7dc 0 3px, #dde4e8 3px 7px, #c6cfd5 7px 9px)";
  return (
    <div className="pointer-events-none absolute inset-0 z-20" style={{ transform: `translateY(${shake}px)` }}>
      <div className="absolute inset-y-0 left-0 w-1/2 border-r-[3px] border-[#0b2a33]" style={{ background: steel, transform: `translateX(${(close - 1) * 100}%)` }} />
      <div className="absolute inset-y-0 right-0 w-1/2 border-l-[3px] border-[#0b2a33]" style={{ background: steel, transform: `translateX(${(1 - close) * 100}%)` }} />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-3" style={{ display: close > 0.97 ? "flex" : "none" }}>
        <Display code={code} dir={1} w={44} />
        <span className="mono rounded-[3px] bg-[#0b2a33] px-3 py-1 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#bdeef6]">{lang === "vi" ? "Đang xuống" : "Going down"}</span>
      </div>
    </div>
  );
}

export default function Stage({ st, reduced, go }: { st: ScrollState; reduced: boolean; go: (i: number) => void }) {
  const { lang } = useI18n();
  const { i, p, t, ride } = st;
  const last = FLAT.length - 1;
  const from = stopPos(i);
  const to = i < last ? stopPos(i + 1) : from;
  let pos = from;
  let close = 0;
  let showIdx = i;
  let fadeNext = 0;
  if (t > 0 && i < last) {
    if (ride) {
      close = reduced ? (t > 0.15 && t < 0.85 ? 1 : 0) : t < 0.3 ? smooth(t / 0.3) : t > 0.7 ? 1 - smooth((t - 0.7) / 0.3) : 1;
      pos = from + (to - from) * smooth(seg(t, 0.3, 0.7));
      showIdx = t < 0.5 ? i : i + 1;
    } else {
      fadeNext = smooth(t);
    }
  }
  const code = STOPS[Math.round(pos)];
  const dir: -1 | 0 | 1 = ride && t > 0.02 && t < 0.98 ? 1 : 0;
  const hudIdx = t > 0.5 && i < last ? i + 1 : i;
  const hf = FLAT[hudIdx];
  const hud: Hud = hf.ci >= 0 ? chapters[hf.ci].screens[hf.si].hud : { when: { vi: "", en: "" }, ftt: 40, drained: null };
  const ci = FLAT[showIdx].ci;
  const shake = 0;

  return (
    <>
      <Shaft pos={pos} code={code} dir={dir} hud={hud} ci={ci} go={go} lang={lang} />
      <Strip code={code} dir={dir} hud={hud} lang={lang} />
      <div className="fixed bottom-0 left-0 right-0 top-[94px] z-10 overflow-hidden bg-[#0b2a33] md:left-[128px] md:top-[52px]" aria-live="polite">
        {/* stable keys: a stop keeps the same component while it is on screen, so its entry animation never replays */}
        {(fadeNext > 0 ? [i, i + 1] : [showIdx]).map((idx) => {
          const incoming = fadeNext > 0 && idx === i + 1;
          const style: React.CSSProperties = incoming ? (reduced ? { opacity: fadeNext } : { clipPath: `inset(${(1 - fadeNext) * 100}% 0 0 0)` }) : {};
          return (
            <div key={idx} className="absolute inset-0" style={{ ...style, zIndex: incoming ? 2 : 1 }}>
              <StopView idx={idx} p={idx === i ? p : 0} active={idx === showIdx || incoming} />
            </div>
          );
        })}
        <Doors close={close} code={code} shake={shake} />
      </div>
    </>
  );
}
