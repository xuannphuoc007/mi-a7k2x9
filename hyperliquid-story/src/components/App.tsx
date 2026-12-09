"use client";
/**
 * Scroll engine: one fixed stage. Each screen owns a stretch of scroll = HOLD + MOVE viewport heights.
 * During HOLD the screen stands still (text never moves) while its scene plays with progress p.
 * During MOVE the trail "walks on": the screen slides out to the left and the next one comes in from the right.
 * Only the current (and, while moving, the next) screen is drawn.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { I18nProvider } from "@/lib/i18n";
import { chapters } from "@/data/story";
import { useReducedMotion } from "@/hooks/useMedia";
import TopBar from "./TopBar";
import Trail from "./Trail";
import Stage from "./Stage";
import Footer from "./Footer";

export const HOLD = 1.0;
export const MOVE = 0.5;

export type Flat = { ci: number; si: number }; // chapter index, screen index (ci = -1 for the cover)
export const FLAT: Flat[] = [{ ci: -1, si: 0 }, ...chapters.flatMap((c, ci) => c.screens.map((_, si) => ({ ci, si })))];
export const chapterStart = (ci: number) => FLAT.findIndex((f) => f.ci === ci);

export type ScrollState = { i: number; p: number; t: number; prog: number };

function useStableVh() {
  const [vh, setVh] = useState(800);
  useEffect(() => {
    let w = window.innerWidth;
    let h = window.innerHeight;
    setVh(h);
    const on = () => {
      // ignore the small height changes caused by the phone's address bar showing/hiding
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
  const step = vh * (HOLD + MOVE);
  const hold = vh * HOLD;
  const n = FLAT.length;
  const spacer = (n - 1) * step + hold + vh;
  const [st, setSt] = useState<ScrollState>({ i: 0, p: 0, t: 0, prog: 0 });
  const raf = useRef(0);

  useEffect(() => {
    const calc = () => {
      raf.current = 0;
      const y = Math.max(0, window.scrollY);
      let i = Math.min(n - 1, Math.floor(y / step));
      const local = y - i * step;
      let p = Math.min(1, local / hold);
      let t = i < n - 1 ? Math.min(1, Math.max(0, (local - hold) / (step - hold))) : 0;
      if (t >= 1) {
        i = Math.min(n - 1, i + 1);
        p = 0;
        t = 0;
      }
      const prog = Math.min(1, y / ((n - 1) * step));
      setSt((s) => (s.i === i && Math.abs(s.p - p) < 0.002 && Math.abs(s.t - t) < 0.002 && Math.abs(s.prog - prog) < 0.001 ? s : { i, p, t, prog }));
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
  }, [step, hold, n]);

  const go = useCallback(
    (idx: number) => window.scrollTo({ top: Math.max(0, idx * step + 2), behavior: reduced ? "auto" : "smooth" }),
    [step, reduced]
  );

  // keyboard: arrows / page keys jump a whole screen
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (window.scrollY > (n - 1) * step + hold) return;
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
  }, [go, st.i, st.p, st.t, n, step, hold]);

  const ci = FLAT[st.i].ci;
  const stage = useMemo(() => <Stage st={st} reduced={reduced} />, [st, reduced]);

  return (
    <>
      <TopBar ci={ci} prog={st.prog} go={go} />
      {stage}
      <Trail prog={st.prog} ci={ci} go={go} />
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
