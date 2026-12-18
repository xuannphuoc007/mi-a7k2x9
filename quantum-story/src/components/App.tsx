"use client";
/**
 * Camera engine. The story is one long sheet with two lanes. Each stop holds
 * still for HOLD viewport heights so the card can be read; between stops in a
 * chapter the camera slides along the lanes (PAN); between chapters a measuring
 * band sweeps across and the camera pulls back to show both lanes (BUMP).
 */
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { I18nProvider, useI18n } from "@/lib/i18n";
import { chapters, cover } from "@/data/story";
import { useReducedMotion } from "@/hooks/useMedia";
import TopBar, { TOP_H } from "./TopBar";
import Card from "./Card";
import Footer from "./Footer";
import Track, { STOPS, CELL_W } from "./Track";
import Gauge from "./Gauge";

const HOLD = 1.0;
const PAN = 0.55;
const BUMP = 1.1;

const chapterStart = (ci: number) => STOPS.findIndex((s) => s.ci === ci);
const GAP: number[] = STOPS.map((s, i) => (i === STOPS.length - 1 ? 0 : STOPS[i + 1].ci !== s.ci ? BUMP : PAN));
const START = STOPS.map((_, i) => GAP.slice(0, i).reduce((a, g) => a + HOLD + g, 0));

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (k: number) => k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

function useViewport() {
  const [vp, setVp] = useState({ w: 1280, h: 800 });
  useEffect(() => {
    let w = window.innerWidth;
    let h = window.innerHeight;
    setVp({ w, h });
    const on = () => {
      if (window.innerWidth !== w || Math.abs(window.innerHeight - h) > 160) {
        w = window.innerWidth;
        h = window.innerHeight;
        setVp({ w, h });
      }
    };
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return vp;
}

type Area = { x0: number; y0: number; w: number; h: number };
type Cam = { X: number; Y: number; z: number };

function camFor(i: number, area: Area, mobile: boolean): Cam {
  const s = STOPS[i];
  const pad = mobile ? 16 : 40;
  const bw = CELL_W + 60;
  const bh = s.h + 80;
  const z = clamp(Math.min((area.w - 2 * pad) / bw, (area.h - 2 * pad) / bh), 0.14, 1.25);
  return { X: s.x, Y: s.y + s.h / 2, z };
}

function Inner() {
  const { lang } = useI18n();
  const { w: vw, h: vh } = useViewport();
  const reduced = useReducedMotion();
  const mobile = vw < 900;
  const n = STOPS.length;
  const spacer = (START[n - 1] + HOLD + 1.0) * vh;
  const [st, setSt] = useState({ i: 0, p: 0, t: 0, bump: false, prog: 0 });
  const raf = useRef(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const [cardH, setCardH] = useState(330);

  useEffect(() => {
    const calc = () => {
      raf.current = 0;
      const y = Math.max(0, window.scrollY) / vh;
      let i = 0;
      while (i < n - 1 && START[i + 1] <= y) i++;
      const local = y - START[i];
      const p = Math.min(1, local / HOLD);
      const t = i < n - 1 ? clamp((local - HOLD) / GAP[i]) : 0;
      const bump = i < n - 1 && GAP[i] === BUMP;
      const prog = Math.min(1, y / START[n - 1]);
      setSt((s) =>
        s.i === i && Math.abs(s.p - p) < 0.002 && Math.abs(s.t - t) < 0.002 && Math.abs(s.prog - prog) < 0.001
          ? s
          : { i, p, t, bump, prog },
      );
    };
    const on = () => {
      if (!raf.current) raf.current = requestAnimationFrame(calc);
    };
    calc();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [vh, n]);

  const go = useCallback(
    (idx: number) => window.scrollTo({ top: Math.max(0, START[idx] * vh + 2), behavior: reduced ? "auto" : "smooth" }),
    [vh, reduced],
  );

  const swap = st.t > 0.5 && st.i < n - 1;
  const shownIdx = swap ? st.i + 1 : st.i;
  const shown = STOPS[shownIdx];
  const cardOpacity = st.t === 0 ? 1 : st.t < 0.35 ? 1 - st.t / 0.35 : st.t > 0.65 ? (st.t - 0.65) / 0.35 : 0;

  useLayoutEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setCardH(el.offsetHeight));
    ro.observe(el);
    setCardH(el.offsetHeight);
    return () => ro.disconnect();
  }, [shownIdx, mobile, lang]);

  const gaugeW = mobile ? vw - 20 : vw - 470 - 48;
  const gaugeH = (gaugeW / 1000) * 96;

  const area: Area = useMemo(
    () =>
      mobile
        ? { x0: 0, y0: TOP_H + gaugeH + 10, w: vw, h: Math.max(150, vh - TOP_H - gaugeH - 8 - cardH - 64) }
        : { x0: 0, y0: TOP_H + gaugeH + 14, w: vw - 470, h: vh - TOP_H - gaugeH - 14 },
    [mobile, vw, vh, cardH, gaugeH],
  );

  const a = camFor(st.i, area, mobile);
  let cam = a;
  if (st.t > 0 && st.i < n - 1) {
    const b = camFor(st.i + 1, area, mobile);
    const kk = reduced ? (st.t < 0.5 ? 0 : 1) : smooth(st.t);
    const dip = reduced ? 0 : st.bump ? 0.5 : 0.1;
    cam = {
      X: lerp(a.X, b.X, kk),
      Y: lerp(a.Y, b.Y, kk),
      z: lerp(a.z, b.z, kk) * (1 - dip * Math.sin(Math.PI * kk)),
    };
  } else if (!reduced) {
    cam = { ...a, z: a.z * (1 + 0.02 * st.p) };
  }
  const tx = area.x0 + area.w / 2 - cam.X * cam.z;
  const ty = area.y0 + area.h / 2 - cam.Y * cam.z;

  const activeIdx = shownIdx;
  const kActive = activeIdx === st.i ? st.p : 0;

  const nextCh = st.bump && st.i < n - 1 && STOPS[st.i + 1].ci >= 0 ? chapters[STOPS[st.i + 1].ci] : null;
  const chOverlay = nextCh ? Math.pow(Math.sin(Math.PI * st.t), 0.75) : 0;
  const cx = area.x0 + area.w / 2;
  const cy = area.y0 + area.h / 2;
  const chTone = nextCh ? (nextCh.lane === "attack" ? "#ff6b5e" : nextCh.lane === "defense" ? "#4fd598" : "#e8b931") : "#e8b931";

  return (
    <div className={reduced ? "no-anim" : ""}>
      <div className="plot fixed inset-0 overflow-hidden">
        <div
          className="absolute left-0 top-0"
          style={{ transform: `translate3d(${tx}px, ${ty}px, 0) scale(${cam.z})`, transformOrigin: "0 0", willChange: "transform" }}
        >
          <Track shownIdx={activeIdx} k={kActive} />
        </div>

        {/* lane tints, fixed to the screen so the split reads at any zoom */}
        <div className="pointer-events-none absolute inset-x-0" style={{ top: TOP_H, height: (vh - TOP_H) / 2, background: "linear-gradient(180deg, rgba(224,50,44,0.07), transparent)" }} />
        <div className="pointer-events-none absolute inset-x-0 bottom-0" style={{ height: (vh - TOP_H) / 2, background: "linear-gradient(0deg, rgba(31,138,91,0.08), transparent)" }} />
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: `radial-gradient(ellipse ${area.w * 0.8}px ${area.h}px at ${cx}px ${cy}px, transparent 52%, rgba(6,10,14,0.72) 100%)` }}
        />

        {/* measuring band between chapters */}
        {nextCh && chOverlay > 0.02 && (
          <div
            className="pointer-events-none absolute z-[55] px-8 py-8 text-center"
            style={{
              left: cx,
              top: cy,
              transform: "translate(-50%,-50%)",
              opacity: chOverlay,
              width: Math.min(area.w + 60, 880),
              background: "radial-gradient(closest-side, rgba(8,13,18,0.92), rgba(8,13,18,0.7) 60%, rgba(8,13,18,0) 100%)",
            }}
          >
            <div className="mono text-[12px] font-bold uppercase tracking-[0.3em] md:text-[14px]" style={{ color: chTone }}>
              {nextCh.period[lang]}
            </div>
            <div className="disp mt-1 text-balance text-[38px] font-extrabold leading-[1.02] text-[#f3eee4] md:text-[64px]">{nextCh.name[lang]}</div>
            <div className="mx-auto mt-2 h-[3px] w-[160px]" style={{ background: chTone }} />
            <div className="mx-auto mt-3 max-w-[560px] text-[15.5px] font-medium leading-snug text-[#c9d2da] md:text-[18px]">{nextCh.bridge[lang]}</div>
          </div>
        )}

        <Card
          ref={cardRef}
          ci={shown.ci}
          si={shown.si}
          opacity={reduced ? (st.t > 0.5 || st.t === 0 ? 1 : 0) : cardOpacity}
          mobile={mobile}
          maxH={mobile ? vh * 0.5 : vh - TOP_H - 40}
        />
        <Gauge
          prog={st.prog}
          lane={shown.lane}
          label={shown.ci < 0 ? "2019 → 2035" : chapters[shown.ci].screens[shown.si].when[lang]}
          left={mobile ? 10 : 24}
          top={TOP_H + 8}
          width={gaugeW}
          mobile={mobile}
        />
        <TopBar ci={shown.ci} prog={st.prog} go={go} chapterStart={chapterStart} />
      </div>

      <div style={{ height: spacer }} aria-hidden />

      <div className="relative z-[60]">
        <Footer go={go} />
      </div>

      <div className="sr-only">
        <h1>{cover.title[lang]}</h1>
        <p>{cover.why[lang]}</p>
        {chapters.map((c) => (
          <section key={c.id}>
            <h2>{c.name[lang]}</h2>
            {c.screens.map((s) => (
              <p key={s.id}>
                {s.big[lang]} — {s.title[lang]} — {s.explain[lang]} {s.pills.map((p) => `${p.k[lang]}: ${p.v[lang]}`).join(" · ")}
              </p>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <Inner />
    </I18nProvider>
  );
}
