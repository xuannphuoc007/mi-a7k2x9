"use client";
/**
 * Flashlight engine. The page is a stack of stops (cover + every screen). Each stop holds still for HOLD viewport
 * heights while you read. Between two screens of the same chapter there is a PAN: the camera glides across the
 * blueprint and the flashlight follows. Between chapters there is a BLACKOUT: the light goes out, the next case
 * file is typed on a black screen, then the light comes back on in another room.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { I18nProvider } from "@/lib/i18n";
import { chapters } from "@/data/story";
import { useReducedMotion } from "@/hooks/useMedia";
import TopBar from "./TopBar";
import Stage from "./Stage";
import Footer from "./Footer";

export const HOLD = 1.0;
export const PAN = 0.7;
export const BLACKOUT = 1.3;

export type Flat = { ci: number; si: number }; // ci = -1 for the cover
export const FLAT: Flat[] = [{ ci: -1, si: 0 }, ...chapters.flatMap((c, ci) => c.screens.map((_, si) => ({ ci, si })))];
export const chapterStart = (ci: number) => FLAT.findIndex((f) => f.ci === ci);
const GAP: number[] = FLAT.map((f, i): number => (i === FLAT.length - 1 ? 0 : FLAT[i + 1].ci !== f.ci ? BLACKOUT : PAN));
export const START = FLAT.map((_, i) => GAP.slice(0, i).reduce((a: number, g: number) => a + HOLD + g, 0));

/** i = stop, p = 0..1 reading progress, t = 0..1 progress of the move to the next stop, dark = that move changes chapter */
export type ScrollState = { i: number; p: number; t: number; dark: boolean; prog: number };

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
  const [st, setSt] = useState<ScrollState>({ i: 0, p: 0, t: 0, dark: false, prog: 0 });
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
      const dark = i < n - 1 && GAP[i] === BLACKOUT;
      const prog = Math.min(1, y / START[n - 1]);
      setSt((s) => (s.i === i && Math.abs(s.p - p) < 0.002 && Math.abs(s.t - t) < 0.002 && Math.abs(s.prog - prog) < 0.001 ? s : { i, p, t, dark, prog }));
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

  const ci = FLAT[st.t > 0.5 && st.i < n - 1 ? st.i + 1 : st.i].ci;
  const stage = useMemo(() => <Stage st={st} reduced={reduced} />, [st, reduced]);

  return (
    <>
      <TopBar ci={ci} go={go} prog={st.prog} />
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
