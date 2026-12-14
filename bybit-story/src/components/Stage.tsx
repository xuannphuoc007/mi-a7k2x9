"use client";
import type { CSSProperties } from "react";
import { chapters, cover, ui, type Screen, type Hud as HudT } from "@/data/story";
import { useI18n, type Lang } from "@/lib/i18n";
import { useIsMobile } from "@/hooks/useMedia";
import { seg, smooth, clamp } from "@/hooks/useTime";
import { FLAT, type ScrollState } from "./App";
import Picture from "./Picture";
import { asset } from "@/lib/asset";

const TOP_D = 52 + 44; // top bar + clock strip (desktop)
const TOP_M = 50 + 40; // (phone)
const nn = (n: number) => String(n).padStart(2, "0");

/** seam position inside the picture while reading: starts far right (mostly "seen"), settles in the middle */
const seamAt = (p: number, reduced: boolean) => (reduced ? 0.5 : 0.9 - 0.4 * smooth(seg(p, 0.04, 0.42)));

type View = { idx: number; p: number; o: number; dy: number; active: boolean };

export default function Stage({ st, reduced }: { st: ScrollState; reduced: boolean }) {
  const { lang } = useI18n();
  const mobile = useIsMobile();
  const u = ui[lang];
  const { i, p, t, wipe } = st;
  const n = FLAT.length;

  // which stops are on screen, and how
  let views: View[] = [{ idx: i, p, o: 1, dy: 0, active: true }];
  let D = mobile ? 100 : 50; // where the dark half starts, in % of the width
  let card = 0; // opacity of the chapter card shown during a wipe
  if (t > 0 && i < n - 1 && !reduced) {
    if (wipe) {
      const a = smooth(seg(t, 0, 0.4));
      const c = smooth(seg(t, 0.6, 1));
      card = seg(t, 0.28, 0.42) * (1 - seg(t, 0.62, 0.76));
      if (t < 0.5) {
        D = (mobile ? 100 : 50) * (1 - a);
        views = [{ idx: i, p, o: 1 - seg(t, 0, 0.3), dy: 0, active: true }];
      } else {
        D = (mobile ? 100 : 50) * c;
        views = [{ idx: i + 1, p: 0, o: seg(t, 0.7, 1), dy: 0, active: true }];
      }
    } else {
      const out = smooth(seg(t, 0, 0.5));
      const inn = smooth(seg(t, 0.45, 1));
      views = [];
      if (out < 1) views.push({ idx: i, p, o: 1 - out, dy: -out, active: false });
      if (inn > 0) views.push({ idx: i + 1, p: 0, o: inn, dy: 1 - inn, active: true });
    }
  } else if (t > 0 && i < n - 1 && reduced) {
    views = [{ idx: t < 0.5 ? i : i + 1, p: t < 0.5 ? p : 0, o: 1, dy: 0, active: true }];
  }

  const cardCi = wipe ? FLAT[Math.min(n - 1, i + 1)].ci : -1;
  const hudIdx = views[views.length - 1].idx;
  const hudScreen = FLAT[hudIdx].ci < 0 ? null : chapters[FLAT[hudIdx].ci].screens[FLAT[hudIdx].si];

  return (
    <div className="fixed inset-0 z-40 overflow-hidden bg-[#fff9ec]" aria-live="polite">
      <div className="dots absolute inset-0" />
      {/* cream half content (sits under the dark layer so the wipe covers it) */}
      {views.map((v) => (
        <Part key={`a${v.idx}`} v={v} mobile={mobile} reduced={reduced} lang={lang} part="cream" />
      ))}
      {/* the dark half */}
      <div className="scan absolute bottom-0 right-0 top-0 bg-[#17181e]" style={{ left: `${D}%` }} />
      {(!mobile || D < 100) && D > 0 && <div className="absolute bottom-0 top-0 w-[6px] -translate-x-1/2 bg-[#f7a600]" style={{ left: `${D}%` }} />}
      {/* dark half content + the picture across the seam */}
      {!mobile && views.map((v) => <Part key={`b${v.idx}`} v={v} mobile={mobile} reduced={reduced} lang={lang} part="dark" />)}
      {/* chapter card during a wipe */}
      {card > 0 && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-6" style={{ opacity: card }}>
          <div className="max-w-[900px] text-center text-[#fff9ec]">
            {cardCi >= 0 ? (
              <>
                <div className="mono text-[14px] font-semibold uppercase tracking-[0.22em] text-[#f7a600] md:text-[16px]">
                  {u.chapter} {nn(cardCi + 1)} / {nn(chapters.length)}
                </div>
                <div className="mt-4 text-[44px] font-bold leading-[1.02] tracking-[-0.03em] md:text-[84px]">{lang === "vi" ? chapters[cardCi].vi : chapters[cardCi].en}</div>
                <div className="mono mt-5 text-[15px] text-[#c9bfa8] md:text-[18px]">{chapters[cardCi].date[lang]}</div>
              </>
            ) : null}
          </div>
        </div>
      )}
      <Clock hud={hudScreen?.hud ?? null} mobile={mobile} lang={lang} />
    </div>
  );
}

function Clock({ hud, mobile, lang }: { hud: HudT | null; mobile: boolean; lang: Lang }) {
  const u = ui[lang];
  const L = (vi: string, en: string) => (lang === "vi" ? vi : en);
  const g: [string, string, number | null, string][] = [
    [u.fill, L("Bù", "Refill"), hud?.fill ?? null, "#4cc38a"],
    [u.wash, L("Rửa", "Washed"), hud?.wash ?? null, "#ff6b5b"],
    [u.back, L("Về", "Back"), hud?.back ?? null, "#9bd3ff"],
  ];
  const started = !!hud && (hud.fill !== null || hud.wash !== null || hud.back !== null);
  return (
    <div className="absolute inset-x-0 z-10 flex items-center gap-3 border-b-[3px] border-[#f7a600] bg-[#17181e] px-3 text-[#fff9ec] md:gap-5 md:px-5" style={{ top: mobile ? 50 : 52, height: mobile ? 40 : 44 }}>
      <div className="mono flex shrink-0 items-center gap-2 text-[12.5px] font-semibold md:text-[14px]">
        <span className={`inline-block h-2 w-2 rounded-full ${started ? "blink bg-[#ff6b5b]" : "bg-[#6b6455]"}`} />
        <span className="hidden uppercase tracking-[0.12em] text-[#a79e8b] md:inline">{u.clock}</span>
        <span className="tnum">{hud ? hud.when[lang] : "21/2/2025"}</span>
      </div>
      <div className="min-w-0 flex-1" />
      {!started ? (
        <span className="mono truncate text-[12.5px] text-[#a79e8b] md:text-[13.5px]">{u.notStarted}</span>
      ) : mobile ? (
        <div className="mono flex shrink-0 gap-2.5 text-[12.5px] tnum">
          {g.map(([, s, v, c]) => (
            <span key={s}>
              <span className="text-[#a79e8b]">{s} </span>
              <span style={{ color: c }}>{v === null ? "—" : `${v}%`}</span>
            </span>
          ))}
        </div>
      ) : (
        <div className="flex shrink-0 items-center gap-5">
          {g.map(([l, , v, c]) => (
            <div key={l} className="flex items-center gap-2">
              <span className="text-[13px] text-[#c9bfa8]">{l}</span>
              <span className="relative h-[10px] w-[96px] overflow-hidden rounded-[3px] bg-[#2c2e38]">
                <span className="absolute inset-y-0 left-0 transition-[width] duration-500" style={{ width: `${v ?? 0}%`, background: c }} />
              </span>
              <span className="mono w-[54px] text-[13px] font-semibold tnum" style={{ color: c }}>
                {v === null ? (l === u.fill ? u.unknown : "—") : `${v}%`}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/** a screen (or the cover), drawn either as its cream part or its dark part */
function Part({ v, mobile, reduced, lang, part }: { v: View; mobile: boolean; reduced: boolean; lang: Lang; part: "cream" | "dark" }) {
  const f = FLAT[v.idx];
  const shift = 70 * v.dy;
  if (f.ci < 0) return mobile ? (part === "cream" ? <CoverMobile v={v} reduced={reduced} lang={lang} /> : null) : <CoverDesk v={v} reduced={reduced} lang={lang} part={part} />;
  const c = chapters[f.ci];
  const s = c.screens[f.si];
  if (mobile) return part === "cream" ? <ScreenMobile v={v} s={s} ci={f.ci} si={f.si} reduced={reduced} lang={lang} /> : null;
  // desktop: cream half slides one way, dark half the other
  const sty = (dir: number): CSSProperties => ({ opacity: v.o, transform: `translateY(${dir * shift}px)` });
  const T = s[lang];
  const u = ui[lang];
  if (part === "cream")
    return (
      <div className="absolute left-0 w-1/2" style={{ top: TOP_D + 20, height: `calc((100vh - ${TOP_D}px) * 0.47 - 20px)`, ...sty(1) }}>
        <div className="flex h-full flex-col justify-end pb-4 pl-[5vw] pr-[3.5vw]">
          <div className="mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#9a6a00]">
            {u.chapter} {nn(f.ci + 1)} · {lang === "vi" ? c.vi : c.en} · {nn(f.si + 1)}/03
          </div>
          <h2 className="mt-3 text-[clamp(28px,3vw,48px)] font-bold leading-[1.06] tracking-[-0.025em] text-[#17181e]">{T.head}</h2>
          <p className="mt-4 max-w-[600px] text-[clamp(18px,1.45vw,22px)] leading-[1.45] text-[#2b2a27]">{T.line}</p>
          {T.tag && <p className="mono mt-3 text-[13.5px] text-[#6b6455]">{T.tag}</p>}
        </div>
      </div>
    );
  return (
    <>
      <div className="absolute right-0 w-1/2" style={{ top: TOP_D + 20, height: `calc((100vh - ${TOP_D}px) * 0.47 - 20px)`, ...sty(-1) }}>
        <div className="flex h-full flex-col justify-end pb-4 pl-[3.5vw] pr-[5vw]">
          <div className="text-[clamp(52px,7vw,120px)] font-bold leading-[0.95] tracking-[-0.04em] text-[#f7a600]">{T.big}</div>
          <div className="mono mt-3 text-[14px] text-[#c9bfa8]">{s.hud.when[lang]}</div>
        </div>
      </div>
      <Lower v={v} s={s} reduced={reduced} lang={lang} />
    </>
  );
}

function Card({ kind, k, t, className = "" }: { kind: "seen" | "real"; k: string; t: string; className?: string }) {
  const dark = kind === "real";
  return (
    <div className={`rounded-[8px] border-[2.5px] p-3 md:p-4 ${dark ? "border-[#f7a600] bg-[#23252d] text-[#f4ebd6]" : "border-[#17181e] bg-white text-[#17181e]"} ${className}`}>
      <div className={`mono text-[12px] font-semibold uppercase tracking-[0.1em] md:text-[12.5px] ${dark ? "text-[#f7a600]" : "text-[#9a6a00]"}`}>{k}</div>
      <p className="mt-1.5 text-[16px] font-medium leading-[1.38] md:text-[17.5px]">{t}</p>
    </div>
  );
}

/** desktop lower row: seen card · picture across the seam · real card */
function Lower({ v, s, reduced, lang }: { v: View; s: Screen; reduced: boolean; lang: Lang }) {
  const T = s[lang];
  return (
    <div className="absolute inset-x-0 bottom-[84px] grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-end gap-5 px-[2.5vw]" style={{ top: `calc(${TOP_D}px + (100vh - ${TOP_D}px) * 0.47 + 10px)`, opacity: v.o }}>
      <div className="flex justify-end pb-2" style={{ transform: `translateY(${70 * v.dy}px)` }}>
        <Card kind="seen" k={T.seen.k} t={T.seen.t} className="w-full max-w-[330px]" />
      </div>
      <div className="h-full" style={{ aspectRatio: "2 / 1", maxWidth: "54vw" }}>
        <Picture k={s.scene} split={seamAt(v.p, reduced)} active={v.active} reduced={reduced} className="h-full w-full" />
      </div>
      <div className="flex justify-start pb-2" style={{ transform: `translateY(${-70 * v.dy}px)` }}>
        <Card kind="real" k={T.real.k} t={T.real.t} className="w-full max-w-[330px]" />
      </div>
    </div>
  );
}

function ScreenMobile({ v, s, ci, si, reduced, lang }: { v: View; s: Screen; ci: number; si: number; reduced: boolean; lang: Lang }) {
  const T = s[lang];
  const u = ui[lang];
  return (
    <div className="absolute inset-x-0 bottom-[62px] flex flex-col justify-center px-4" style={{ top: TOP_M + 10, opacity: v.o, transform: `translateY(${60 * v.dy}px)` }}>
      <div className="mono text-[12px] font-semibold uppercase tracking-[0.1em] text-[#9a6a00]">
        {nn(ci + 1)} · {lang === "vi" ? chapters[ci].vi : chapters[ci].en} · {nn(si + 1)}/03
      </div>
      <div className="mt-1.5 text-[clamp(30px,9vw,40px)] font-bold leading-none tracking-[-0.03em] text-[#b86e00]">{T.big}</div>
      <h2 className="mt-2 text-[clamp(21px,5.9vw,25px)] font-bold leading-[1.12] tracking-[-0.02em]">{T.head}</h2>
      <p className="mt-2 text-[16.5px] leading-[1.42] text-[#2b2a27]">{T.line}</p>
      {T.tag && <p className="mono mt-1.5 text-[12.5px] leading-snug text-[#6b6455]">{T.tag}</p>}
      <div className="mt-3 w-full" style={{ aspectRatio: "2 / 1" }}>
        <Picture k={s.scene} split={seamAt(v.p, reduced)} active={v.active} reduced={reduced} className="h-full w-full" />
      </div>
      <div className="mt-2.5 grid grid-cols-2 gap-2">
        <Card kind="seen" k={T.seen.k} t={T.seen.t} />
        <Card kind="real" k={T.real.k} t={T.real.t} />
      </div>
      <span className="sr-only">{u.seen}</span>
    </div>
  );
}

function CoverDesk({ v, reduced, lang, part }: { v: View; reduced: boolean; lang: Lang; part: "cream" | "dark" }) {
  const C = cover[lang];
  if (part === "cream")
    return (
      <div className="absolute bottom-0 left-0 w-1/2" style={{ top: TOP_D, opacity: v.o }}>
        <div className="flex h-full flex-col justify-center pb-10 pl-[5vw] pr-[4vw]">
          <div className="mono text-[13.5px] font-semibold uppercase tracking-[0.14em] text-[#9a6a00]">{C.kicker}</div>
          <img src={asset("/bybit-logo.png")} alt="Bybit" className="mt-6 h-[clamp(40px,4.4vw,66px)] w-auto self-start" />
          <h1 className="mt-6 text-[clamp(34px,3.9vw,62px)] font-bold leading-[1.02] tracking-[-0.035em]">{C.head}</h1>
          <p className="mt-5 max-w-[620px] text-[clamp(18px,1.4vw,21px)] leading-[1.45] text-[#2b2a27]">{C.line}</p>
          <p className="mt-4 max-w-[620px] border-l-[4px] border-[#f7a600] pl-3 text-[16.5px] leading-[1.45] text-[#3d3a33]">{C.why}</p>
          <div className="mono mt-6 flex items-center gap-3 text-[13.5px] text-[#6b6455]">
            <span>{C.read}</span>
            <span>·</span>
            <span className="text-[#17181e]">{C.cta} ↓</span>
          </div>
        </div>
      </div>
    );
  return (
    <div className="absolute bottom-0 right-0 w-1/2" style={{ top: TOP_D, opacity: v.o }}>
      <div className="flex h-full flex-col justify-center gap-6 pb-10 pl-[4vw] pr-[5vw]">
        <div>
          <div className="text-[clamp(50px,6vw,104px)] font-bold leading-[0.95] tracking-[-0.04em] text-[#f7a600]">{C.big}</div>
          <div className="mono mt-3 text-[15px] text-[#c9bfa8]">{C.bigNote}</div>
        </div>
        <div className="w-full" style={{ aspectRatio: "2 / 1", maxHeight: "44vh" }}>
          <Picture k="cover" split={seamAt(clamp(v.p * 2.2), reduced)} active={v.active} reduced={reduced} className="h-full w-full" />
        </div>
      </div>
    </div>
  );
}

function CoverMobile({ v, reduced, lang }: { v: View; reduced: boolean; lang: Lang }) {
  const C = cover[lang];
  return (
    <div className="absolute inset-x-0 bottom-[62px] flex flex-col justify-center px-4" style={{ top: TOP_M + 8, opacity: v.o }}>
      <div className="mono text-[12px] font-semibold uppercase tracking-[0.1em] text-[#9a6a00]">{C.kicker}</div>
      <img src={asset("/bybit-logo.png")} alt="Bybit" className="mt-3 h-[34px] w-auto self-start" />
      <h1 className="mt-3 text-[clamp(26px,7.6vw,32px)] font-bold leading-[1.05] tracking-[-0.03em]">{C.head}</h1>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-[26px] font-bold tracking-[-0.03em] text-[#b86e00]">{C.big}</span>
        <span className="mono text-[12.5px] text-[#6b6455]">{C.bigNote}</span>
      </div>
      <p className="mt-2 text-[16px] leading-[1.42] text-[#2b2a27]">{C.line}</p>
      <div className="mt-3 w-full" style={{ aspectRatio: "2 / 1" }}>
        <Picture k="cover" split={seamAt(clamp(v.p * 2.2), reduced)} active={v.active} reduced={reduced} className="h-full w-full" />
      </div>
      <p className="mt-3 border-l-[4px] border-[#f7a600] pl-3 text-[15.5px] leading-[1.42] text-[#3d3a33]">{C.why}</p>
      <div className="mono mt-2 text-[12.5px] text-[#6b6455]">
        {C.read} · <span className="text-[#17181e]">{C.cta} ↓</span>
      </div>
    </div>
  );
}

