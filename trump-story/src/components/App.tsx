"use client";
/**
 * Casino engine. The page is a stack of stops (cover + every screen). Each stop holds still for HOLD viewport
 * heights while you read. Between screens of one chapter the table crossfades (PAN). Between chapters three
 * oversized playing cards sweep across the felt carrying the next chapter's name (BUMP).
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { I18nProvider, useI18n } from "@/lib/i18n";
import { chapters, ui } from "@/data/story";
import { useReducedMotion } from "@/hooks/useMedia";
import TopBar, { TOP_H } from "./TopBar";
import Cover from "./Cover";
import ScreenView from "./ScreenView";
import Bumper from "./Bumper";
import Footer from "./Footer";
import Decor from "./Decor";
import { themes } from "@/data/themes";

export const HOLD = 1.0;
export const PAN = 0.55;
export const BUMP = 1.15;

export type Flat = { ci: number; si: number }; // ci = -1 for the cover
export const FLAT: Flat[] = [{ ci: -1, si: 0 }, ...chapters.flatMap((c, ci) => c.screens.map((_, si) => ({ ci, si })))];
export const chapterStart = (ci: number) => FLAT.findIndex((f) => f.ci === ci);
const GAP: number[] = FLAT.map((f, i): number => (i === FLAT.length - 1 ? 0 : FLAT[i + 1].ci !== f.ci ? BUMP : PAN));
export const START = FLAT.map((_, i) => GAP.slice(0, i).reduce((a, g) => a + HOLD + g, 0));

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

type St = { i: number; p: number; t: number; bump: boolean; prog: number };

function Inner() {
  const { lang } = useI18n();
  const u = ui[lang];
  const { h: vh } = useViewport();
  const reduced = useReducedMotion();
  const n = FLAT.length;
  const endVh = START[n - 1] + HOLD;
  const spacer = (endVh + 1.0) * vh;
  const [st, setSt] = useState<St>({ i: 0, p: 0, t: 0, bump: false, prog: 0 });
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

  const go = useCallback(
    (idx: number) => window.scrollTo({ top: Math.max(0, START[idx] * vh + 2), behavior: reduced ? "auto" : "smooth" }),
    [vh, reduced],
  );

  const f = FLAT[st.i];
  // Which stop is on the table: during a card sweep, swap content while the cards cover the felt.
  const showNext = st.bump ? st.t > 0.5 : st.t > 0.6;
  const shownIdx = showNext && st.i < n - 1 ? st.i + 1 : st.i;
  const shown = FLAT[shownIdx];
  const fade = st.bump ? 1 : st.t === 0 ? 1 : st.t < 0.6 ? 1 - st.t / 0.6 : (st.t - 0.6) / 0.4;
  const pShown = shownIdx === st.i ? st.p : 0.05;
  const atEnd = st.i === n - 1 && st.p >= 1;

  const nextChapter = st.bump && st.i < n - 1 ? chapters[FLAT[st.i + 1].ci] : null;
  const themeId = shown.ci < 0 ? "cover" : chapters[shown.ci].id;
  const theme = themes[themeId] ?? themes.cover;

  return (
    <div className={reduced ? "no-anim" : ""}>
      {/* fixed table */}
      <div className="fixed inset-0 overflow-hidden felt" aria-hidden={false}>
        {/* each chapter is its own room: felt colour cross-fades as you move between rooms */}
        {Object.entries(themes).map(([id, t]) => (
          <div
            key={id}
            className="absolute inset-0 transition-opacity duration-700"
            style={{
              opacity: id === themeId ? 1 : 0,
              background: `radial-gradient(130% 90% at 50% -10%, rgba(241,210,122,0.12), transparent 55%), radial-gradient(120% 120% at 50% 55%, ${t.f[0]} 0%, ${t.f[1]} 45%, ${t.f[2]} 100%)`,
            }}
          />
        ))}
        <Decor key={themeId} deco={theme.deco} reduced={reduced} />
        <div className="vignette" />
        <div
          className="absolute inset-x-0 bottom-0 fadeable"
          style={{ top: TOP_H, opacity: reduced ? 1 : fade, transform: reduced || st.bump ? undefined : `translateY(${st.t > 0 && st.t < 0.6 ? st.t * -24 : 0}px)` }}
        >
          {shown.ci < 0 ? (
            <Cover p={pShown} go={() => go(1)} />
          ) : (
            <ScreenView
              key={`${shown.ci}-${shown.si}`}
              chapter={chapters[shown.ci]}
              screen={chapters[shown.ci].screens[shown.si]}
              si={shown.si}
              accent={theme.accent}
              p={pShown}
              reduced={reduced}
            />
          )}
        </div>
        {nextChapter && !reduced && <Bumper t={st.t} chapter={nextChapter} />}
        {nextChapter && reduced && st.t > 0.1 && <Bumper t={0.5} chapter={nextChapter} />}
        <TopBar flat={shown} prog={st.prog} go={go} />
      </div>

      {/* scroll spacer */}
      <div style={{ height: spacer }} aria-hidden />

      {/* static text for crawlers / find-in-page, and the footer */}
      <div className="relative z-[60] bg-[var(--felt-edge)]">
        <Footer go={go} />
      </div>
      <noscript>
        <style>{`.fixed{display:none}`}</style>
      </noscript>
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
      {/* keep the last screen fully readable before footer scrolls over: footer sits after spacer, so when it
          enters the viewport the fixed stage is behind it; add a tall dark cap so the hand-off looks deliberate */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[55] h-10 bg-gradient-to-t from-[rgba(3,18,13,0.8)] to-transparent" style={{ opacity: atEnd ? 1 : 0 }} />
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
