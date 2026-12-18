"use client";
/**
 * Camera engine. The whole story is one long card table (see Table). Each stop holds still for HOLD viewport heights
 * while you read the dealer's card; between stops of a chapter the camera glides across the felt (PAN); between
 * chapters it pulls back to show the table and the printed chapter marking, then dives into the next column (BUMP).
 */
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { I18nProvider, useI18n } from "@/lib/i18n";
import { chapters } from "@/data/story";
import { useReducedMotion } from "@/hooks/useMedia";
import TopBar, { TOP_H } from "./TopBar";
import Card from "./Card";
import Footer from "./Footer";
import Table, { STOPS, clusterOrigin } from "./Table";
import Timeline, { posOf } from "./Timeline";

export const HOLD = 1.0;
export const PAN = 0.6;
export const BUMP = 1.15;

export type Flat = { ci: number; si: number }; // ci = -1 for the cover
export const FLAT: Flat[] = [{ ci: -1, si: 0 }, ...chapters.flatMap((c, ci) => c.screens.map((_, si) => ({ ci, si })))];
export const chapterStart = (ci: number) => FLAT.findIndex((f) => f.ci === ci);
const GAP: number[] = FLAT.map((f, i): number => (i === FLAT.length - 1 ? 0 : FLAT[i + 1].ci !== f.ci ? BUMP : PAN));
export const START = FLAT.map((_, i) => GAP.slice(0, i).reduce((a, g) => a + HOLD + g, 0));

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

type St = { i: number; p: number; t: number; bump: boolean; prog: number };
type Area = { x0: number; y0: number; w: number; h: number };
type Cam = { X: number; Y: number; z: number };

function camFor(i: number, area: Area, mobile: boolean): Cam {
  const st = STOPS[i];
  const o = clusterOrigin(st.region, st.s);
  const [bx, by, bw, bh] = mobile ? st.mbox : st.box;
  const m = mobile ? 12 : 36;
  const z = clamp(Math.min((area.w - 2 * m) / bw, (area.h - 2 * m) / bh), 0.2, 1.25);
  return { X: o.x + bx + bw / 2, Y: o.y + by + bh / 2, z };
}

function Inner() {
  const { lang } = useI18n();
  const { w: vw, h: vh } = useViewport();
  const reduced = useReducedMotion();
  const mobile = vw < 900;
  const n = FLAT.length;
  const spacer = (START[n - 1] + HOLD + 1.0) * vh;
  const [st, setSt] = useState<St>({ i: 0, p: 0, t: 0, bump: false, prog: 0 });
  const raf = useRef(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const [cardH, setCardH] = useState(360);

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
      setSt((s) => (s.i === i && Math.abs(s.p - p) < 0.002 && Math.abs(s.t - t) < 0.002 && Math.abs(s.prog - prog) < 0.001 ? s : { i, p, t, bump, prog }));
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

  // which stop's words are on the card
  const swap = st.t > 0.5 && st.i < n - 1;
  const shownIdx = swap ? st.i + 1 : st.i;
  const shown = FLAT[shownIdx];
  const cardOpacity = st.t === 0 ? 1 : st.t < 0.35 ? 1 - st.t / 0.35 : st.t > 0.65 ? (st.t - 0.65) / 0.35 : 0;

  // measure the card on phones so the camera frames the space above it
  useLayoutEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setCardH(el.offsetHeight));
    ro.observe(el);
    setCardH(el.offsetHeight);
    return () => ro.disconnect();
  }, [shownIdx, mobile, lang]);

  const TL = mobile ? 40 : 58; // timeline strip under the top bar
  const area: Area = useMemo(
    () =>
      mobile
        ? { x0: 0, y0: TOP_H + TL, w: vw, h: Math.max(160, vh - TOP_H - TL - 70 - cardH - 8) }
        : { x0: 0, y0: TOP_H + TL, w: vw - 460 - 56, h: vh - TOP_H - TL },
    [mobile, vw, vh, cardH, TL],
  );

  // camera
  const a = camFor(st.i, area, mobile);
  let cam = a;
  if (st.t > 0 && st.i < n - 1) {
    const b = camFor(st.i + 1, area, mobile);
    const kk = reduced ? (st.t < 0.5 ? 0 : 1) : smooth(st.t);
    const dip = reduced ? 0 : st.bump ? 0.62 : 0.14;
    const z = lerp(a.z, b.z, kk) * (1 - dip * Math.sin(Math.PI * kk));
    cam = { X: lerp(a.X, b.X, kk), Y: lerp(a.Y, b.Y, kk), z };
  } else if (!reduced) {
    cam = { ...a, z: a.z * (1 + 0.03 * st.p) };
  }
  const tx = area.x0 + area.w / 2 - cam.X * cam.z;
  const ty = area.y0 + area.h / 2 - cam.Y * cam.z;

  // active cluster progress (stamps, arrows, counters) — the stop the camera is on
  const activeIdx = st.t > 0.5 && st.i < n - 1 ? st.i + 1 : st.i;
  const kActive = activeIdx === st.i ? st.p : 0;

  const pA = posOf(FLAT[st.i].ci, FLAT[st.i].si);
  const pB = st.i < n - 1 ? posOf(FLAT[st.i + 1].ci, FLAT[st.i + 1].si) : pA;
  const tlPos = lerp(pA, pB, reduced ? (st.t < 0.5 ? 0 : 1) : smooth(st.t));
  const tlLabel = shown.ci < 0 ? (lang === "vi" ? "Bắt đầu" : "Start") : chapters[shown.ci].screens[shown.si].when[lang];

  const nextCh = st.bump && st.i < n - 1 ? chapters[FLAT[st.i + 1].ci] : null;
  const chOverlay = nextCh ? Math.pow(Math.sin(Math.PI * st.t), 0.8) : 0;
  const cx = area.x0 + area.w / 2;
  const cy = area.y0 + area.h / 2;

  return (
    <div className={reduced ? "no-anim" : ""}>
      <div className="fixed inset-0 overflow-hidden felt">
        {/* the table, moved by the camera */}
        <div
          className="absolute left-0 top-0"
          style={{ transform: `translate3d(${tx}px, ${ty}px, 0) scale(${cam.z})`, transformOrigin: "0 0", willChange: "transform" }}
        >
          <Table shownIdx={activeIdx} k={kActive} />
        </div>
        {/* lamp light over the table */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(ellipse ${area.w * 0.55}px ${area.h * 0.62}px at ${cx}px ${cy}px, rgba(255,226,160,0.10), transparent 70%), radial-gradient(ellipse ${area.w * 0.78}px ${area.h * 0.95}px at ${cx}px ${cy}px, transparent 55%, rgba(2,10,7,0.62) 100%)`,
          }}
        />
        {/* chapter marking during the pull-back */}
        {nextCh && chOverlay > 0.02 && (
          <div
            className="pointer-events-none absolute z-[45] px-10 py-10 text-center"
            style={{
              left: cx,
              top: cy,
              transform: "translate(-50%,-50%)",
              opacity: chOverlay,
              width: Math.min(area.w, 900),
              background: "radial-gradient(closest-side, rgba(3,16,11,0.9), rgba(3,16,11,0.72) 55%, rgba(3,16,11,0) 100%)",
            }}
          >
            <div className="mono text-[13px] font-extrabold uppercase tracking-[0.3em] text-[#f1d27a] md:text-[15px]">{nextCh.card[lang]}</div>
            <div className="serif goldtext mt-1 text-balance text-[44px] font-black leading-[1.02] md:text-[76px]" style={{ textShadow: "0 18px 40px rgba(0,0,0,0.5)" }}>
              {nextCh.name[lang]}
            </div>
            <div className="mono mt-2 text-[13px] font-extrabold tracking-[0.2em] text-[#f1d27a] md:text-[15px]">{nextCh.period[lang]}</div>
            <div className="mx-auto mt-3 max-w-[560px] text-[16px] font-medium leading-snug text-[#f3ead3] md:text-[19px]">{nextCh.bridge[lang]}</div>
          </div>
        )}
        <Timeline left={mobile ? 14 : 28} width={mobile ? vw - 28 : area.w - 40} top={TOP_H + (mobile ? 6 : 8)} pos={tlPos} ci={shown.ci} label={tlLabel} mobile={mobile} />
        <Card ref={cardRef} ci={shown.ci} si={shown.si} opacity={reduced ? (st.t > 0.5 || st.t === 0 ? 1 : 0) : cardOpacity} mobile={mobile} maxH={mobile ? vh * 0.58 : vh - TOP_H - 48} />
        <TopBar flat={shown} prog={st.prog} go={go} />
      </div>

      <div style={{ height: spacer }} aria-hidden />

      <div className="relative z-[60] bg-[var(--felt-edge)]">
        <Footer go={go} />
      </div>
      <div className="sr-only">
        {chapters.map((c) => (
          <section key={c.id}>
            <h2>{c.name[lang]}</h2>
            {c.screens.map((s) => (
              <p key={s.id}>
                {s.title[lang]} — {s.explain[lang]} {s.facts.map((ft) => `${ft.k[lang]}: ${ft.v[lang]}`).join(" · ")}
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
