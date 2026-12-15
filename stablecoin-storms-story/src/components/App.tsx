"use client";
/**
 * Broadcast engine. The page is a stack of stops (cover + every screen). Each stop holds still for HOLD viewport
 * heights while you read. Inside a chapter the camera glides over the radar map to the next storm (PAN). Between
 * chapters a red "BREAKING" bumper sweeps across the screen and the next bulletin begins (BUMP).
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { I18nProvider, useI18n } from "@/lib/i18n";
import { chapters, cover, type Radar as RadarSpec, type W } from "@/data/story";
import { useReducedMotion } from "@/hooks/useMedia";
import Radar, { proj, type Area, type Cam, type PinSpec, type StormSpec, type TrackSpec } from "./Radar";
import TopBar from "./TopBar";
import Ticker from "./Ticker";
import Bulletin, { CoverCard } from "./Bulletin";
import Bumper from "./Bumper";
import Timeline from "./Timeline";
import Footer from "./Footer";
import { TOP_H, TICK_H, type Geo } from "@/lib/layout";

export const HOLD = 1.0;
export const PAN = 0.75;
export const BUMP = 1.2;

export type Flat = { ci: number; si: number }; // ci = -1 for the cover
export const FLAT: Flat[] = [{ ci: -1, si: 0 }, ...chapters.flatMap((c, ci) => c.screens.map((_, si) => ({ ci, si })))];
export const chapterStart = (ci: number) => FLAT.findIndex((f) => f.ci === ci);
const GAP: number[] = FLAT.map((f, i): number => (i === FLAT.length - 1 ? 0 : FLAT[i + 1].ci !== f.ci ? BUMP : PAN));
export const START = FLAT.map((_, i) => GAP.slice(0, i).reduce((a: number, g: number) => a + HOLD + g, 0));

export type ScrollState = { i: number; p: number; t: number; bump: boolean; prog: number };

const COVER_STORMS: Omit<StormSpec, "alpha">[] = [
  { at: "hk", size: 11, power: 0.75, kind: "storm", label: { vi: "BITFINEX 2018", en: "BITFINEX 2018" }, below: true },
  { at: "seoul", size: 10, power: 1, kind: "storm", label: { vi: "TERRA 2022", en: "TERRA 2022" } },
  { at: "svb", size: 12, power: 1, kind: "storm", label: { vi: "SVB 2023", en: "SVB 2023" } },
  { at: "dc", size: 10, power: 0.7, kind: "hail", label: { vi: "PHIẾU PHẠT 2021", en: "FINES 2021" } },
  { at: "abudhabi", size: 12, power: 1, kind: "ice", label: { vi: "ĐÓNG BĂNG 2026", en: "FREEZE 2026" } },
];
const COVER_RADAR: RadarSpec = { at: "globe", zoom: 0.82, pins: [] };

const radarOf = (f: Flat): RadarSpec => (f.ci < 0 ? COVER_RADAR : chapters[f.ci].screens[f.si].radar);
const stormsOf = (f: Flat): Omit<StormSpec, "alpha">[] => {
  if (f.ci < 0 || radarOf(f).all) return COVER_STORMS;
  const s = radarOf(f).storm;
  return s ? [s] : [];
};

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const smooth = (k: number) => k * k * (3 - 2 * k);
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));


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


function geometry(vw: number, vh: number): Geo {
  const mobile = vw < 900;
  if (!mobile) {
    const panelW = Math.round(clamp(vw * 0.36, 420, 520));
    const h = vh - TOP_H - TICK_H;
    const area: Area = { top: TOP_H, w: vw, h, cx: (vw - panelW - 40) / 2, cy: h / 2 };
    return { mobile, compact: false, vw, vh, panelW, mapH: h, area, z0: ((vw - panelW) / 3600) * 1.25 };
  }
  const compact = vh < 760;
  const mapH = Math.round(clamp(vh * (compact ? 0.27 : 0.31), 170, 290));
  const area: Area = { top: TOP_H, w: vw, h: mapH + 28, cx: vw / 2, cy: mapH / 2 + 4 };
  return { mobile, compact, vw, vh, panelW: vw, mapH, area, z0: (vw / 3600) * 1.25 };
}

function camOf(r: RadarSpec, z0: number): Cam {
  const p = proj(r.at);
  return { X: p.X, Y: p.Y, s: z0 * r.zoom };
}

function Inner() {
  const { lang } = useI18n();
  const { w: vw, h: vh } = useViewport();
  const reduced = useReducedMotion();
  const geo = useMemo(() => geometry(vw, vh), [vw, vh]);
  const n = FLAT.length;
  const endVh = START[n - 1] + HOLD;
  const spacer = (endVh + 1) * vh;
  const [st, setSt] = useState<ScrollState>({ i: 0, p: 0, t: 0, bump: false, prog: 0 });
  const raf = useRef(0);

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

  const go = useCallback((idx: number) => window.scrollTo({ top: Math.max(0, START[idx] * vh + 2), behavior: reduced ? "auto" : "smooth" }), [vh, reduced]);

  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (window.scrollY > endVh * vh) return;
      if (["ArrowDown", "PageDown", " "].includes(e.key)) {
        e.preventDefault();
        go(Math.min(n - 1, st.i + 1));
      } else if (["ArrowUp", "PageUp"].includes(e.key)) {
        e.preventDefault();
        go(Math.max(0, st.p < 0.02 && st.t === 0 ? st.i - 1 : st.i));
      }
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [go, st.i, st.p, st.t, n, vh, endVh]);

  // ---- what the radar shows right now ----
  const cur = FLAT[st.i];
  const nxt = FLAT[Math.min(n - 1, st.i + 1)];
  const moving = st.t > 0 && st.i < n - 1;
  const shown = moving && st.t >= 0.5 ? nxt : cur; // whose card / ticker is on screen

  let cam: Cam;
  let storms: StormSpec[];
  let pins: PinSpec[];
  let tracks: TrackSpec[];
  if (!moving || st.bump) {
    const f = st.bump && st.t >= 0.5 ? nxt : cur;
    const r = radarOf(f);
    cam = camOf(r, geo.z0);
    storms = stormsOf(f).map((s) => ({ ...s, alpha: 1 }));
    pins = (r.pins || []).map((at) => ({ at, alpha: 1 }));
    tracks = r.track ? [{ from: r.track[0], to: r.track[1], alpha: 1 }] : [];
  } else {
    const k = reduced ? (st.t < 0.5 ? 0 : 1) : smooth(st.t);
    const a = radarOf(cur);
    const b = radarOf(nxt);
    const ca = camOf(a, geo.z0);
    const cb = camOf(b, geo.z0);
    cam = { X: lerp(ca.X, cb.X, k), Y: lerp(ca.Y, cb.Y, k), s: Math.exp(lerp(Math.log(ca.s), Math.log(cb.s), k)) };
    const sa = stormsOf(cur);
    const sb = stormsOf(nxt);
    storms = [];
    const usedB = new Set<number>();
    sa.forEach((s) => {
      const j = sb.findIndex((q, qi) => !usedB.has(qi) && q.at === s.at && q.kind === s.kind);
      if (j >= 0) {
        usedB.add(j);
        const q = sb[j];
        storms.push({ ...q, size: lerp(s.size, q.size, k), power: lerp(s.power, q.power, k), label: k < 0.5 ? s.label : q.label, alpha: 1 });
      } else storms.push({ ...s, alpha: 1 - k });
    });
    sb.forEach((q, qi) => {
      if (!usedB.has(qi)) storms.push({ ...q, alpha: k });
    });
    const pa = new Set(a.pins || []);
    const pb = new Set(b.pins || []);
    pins = [...new Set([...pa, ...pb])].map((at) => ({ at, alpha: pa.has(at) && pb.has(at) ? 1 : pa.has(at) ? 1 - k : k }));
    tracks = [
      ...(a.track ? [{ from: a.track[0], to: a.track[1], alpha: 1 - k }] : []),
      ...(b.track ? [{ from: b.track[0], to: b.track[1], alpha: k }] : []),
    ];
  }

  // card motion inside a chapter: the old card slides out, the new one in
  let cardAlpha = 1;
  let cardShift = 0;
  if (moving && !st.bump && !reduced) {
    if (st.t < 0.5) {
      cardAlpha = 1 - smooth(st.t / 0.5);
      cardShift = -smooth(st.t / 0.5) * 28;
    } else {
      cardAlpha = smooth((st.t - 0.5) / 0.5);
      cardShift = (1 - smooth((st.t - 0.5) / 0.5)) * 28;
    }
  }

  const ticker: W[] = shown.ci < 0 ? cover.ticker : chapters[shown.ci].ticker;
  const ci = shown.ci;

  return (
    <>
      <Radar area={geo.area} cam={cam} storms={storms} pins={pins} tracks={tracks} lang={lang} reduced={reduced} focusPin={shown.ci >= 0} />
      {shown.ci < 0 ? (
        <CoverCard geo={geo} alpha={cardAlpha} shift={cardShift} />
      ) : (
        <Bulletin key={`${shown.ci}-${shown.si}`} geo={geo} ci={shown.ci} si={shown.si} alpha={cardAlpha} shift={cardShift} reduced={reduced} />
      )}
      {shown.ci >= 0 && <Timeline geo={geo} ci={shown.ci} go={go} />}
      {st.bump && moving && <Bumper t={st.t} ci={nxt.ci} reduced={reduced} />}
      <TopBar ci={ci} go={go} prog={st.prog} />
      <Ticker items={ticker} breaking={st.bump && moving} />
      <div aria-hidden style={{ height: spacer }} />
      <Footer go={go} />
    </>
  );
}


export default function App() {
  return (
    <I18nProvider>
      <Inner />
    </I18nProvider>
  );
}

