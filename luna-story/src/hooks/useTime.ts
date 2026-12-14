"use client";
import { useEffect, useRef, useState } from "react";

/** 0 → 1 over `ms` after mount (eased). Returns 1 straight away when motion is reduced. */
export function useEntry(ms = 900, reduced = false) {
  const [e, setE] = useState(reduced ? 1 : 0);
  useEffect(() => {
    if (reduced) {
      setE(1);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const loop = (now: number) => {
      const k = Math.min(1, (now - t0) / ms);
      setE(1 - Math.pow(1 - k, 3));
      if (k < 1) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [ms, reduced]);
  return e;
}

/** seconds since mount, updated every frame (for looping motion). Frozen at 0 when motion is reduced. */
export function useClock(active = true, reduced = false, fps = 30) {
  const [t, setT] = useState(0);
  const last = useRef(0);
  useEffect(() => {
    if (!active || reduced) return;
    let raf = 0;
    const t0 = performance.now();
    const loop = (now: number) => {
      if (now - last.current > 1000 / fps) {
        last.current = now;
        setT((now - t0) / 1000);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [active, reduced, fps]);
  return t;
}

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** map v from [a,b] to [0,1], clamped */
export const seg = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const smooth = (k: number) => k * k * (3 - 2 * k);
