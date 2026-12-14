"use client";
/**
 * Elevator engine. The page is one tall building; scrolling rides an elevator down it.
 * Every screen is a stop of HOLD viewport heights (nothing moves, you read). Between two screens on the same
 * floor there is a short SAME stretch (the wall sign swaps). Between floors there is a longer RIDE stretch:
 * the doors close, the display counts down the floors, the doors open on the next floor.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { I18nProvider } from "@/lib/i18n";
import { chapters, STOPS } from "@/data/story";
import { useReducedMotion } from "@/hooks/useMedia";
import TopBar from "./TopBar";
import Stage from "./Stage";
import Footer from "./Footer";

export const HOLD = 1.0;
export const SAME = 0.5;
export const RIDE = 1.1;

export type Flat = { ci: number; si: number }; // chapter index, screen index (ci = -1 for the cover, on the roof)
export const FLAT: Flat[] = [{ ci: -1, si: 0 }, ...chapters.flatMap((c, ci) => c.screens.map((_, si) => ({ ci, si })))];
export const chapterStart = (ci: number) => FLAT.findIndex((f) => f.ci === ci);
/** gap after stop i (in viewport heights) */
const GAP: number[] = FLAT.map((f, i): number => (i === FLAT.length - 1 ? 0 : FLAT[i + 1].ci !== f.ci ? RIDE : SAME));
/** where each stop starts (in viewport heights) */
export const START = FLAT.map((_, i) => GAP.slice(0, i).reduce((a: number, g: number) => a + HOLD + g, 0));
/** the elevator's position in STOPS for stop i */
export const stopPos = (i: number) => {
  const f = FLAT[i];
  return f.ci < 0 ? 0 : STOPS.indexOf(chapters[f.ci].code);
};

/** i = stop, p = 0..1 reading progress, t = 0..1 progress of the move to the next stop, ride = that move changes floor */
export type ScrollState = { i: number; p: number; t: number; ride: boolean; prog: number };

function useStableVh() {
  const [vh, setVh] = useState(800);
  useEffect(() => {
    let w = window.innerWidth;
    let h = window.innerHeight;
    setVh(h);
    const on = () => {
      if (window.innerWidth !== w || Math.abs(window.innerHeight - h) > 160) {
        w = window.innerWidth;
        h = window.innerHeight;
        setVh(h);
      }
    };
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return vh;
}

function Inner() {
  const vh = useStableVh();
  const reduced = useReducedMotion();
  const n = FLAT.length;
  const endVh = START[n - 1] + HOLD;
  const spacer = (endVh + 1) * vh;
  const [st, setSt] = useState<ScrollState>({ i: 0, p: 0, t: 0, ride: false, prog: 0 });
  const raf = useRef(0);

  useEffect(() => {
    const calc = () => {
      raf.current = 0;
      const y = Math.max(0, window.scrollY) / vh;
      let i = 0;
      while (i < n - 1 && START[i + 1] <= y) i++;
      const local = y - START[i];
      const p = Math.min(1, local / HOLD);
      const t = i < n - 1 ? Math.min(1, Math.max(0, (local - HOLD) / GAP[i])) : 0;
      const ride = i < n - 1 && GAP[i] === RIDE;
      const prog = Math.min(1, y / START[n - 1]);
      setSt((s) => (s.i === i && Math.abs(s.p - p) < 0.002 && Math.abs(s.t - t) < 0.002 && Math.abs(s.prog - prog) < 0.001 ? s : { i, p, t, ride, prog }));
    };
    const on = () => {
      if (!raf.current) raf.current = requestAnimationFrame(calc);
    };
    calc();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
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

  const ci = FLAT[st.i].ci;
  const stage = useMemo(() => <Stage st={st} reduced={reduced} go={go} />, [st, reduced, go]);

  return (
    <>
      <TopBar ci={ci} go={go} />
      {stage}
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
