"use client";
/**
 * Poster edition: every step is one full-screen poster. Posters are sticky, so each
 * new one slides up over the last like turning a page. A giant word or number is
 * the only focal point; a one-line headline and a short plain line sit beneath it.
 */
import { Fragment, useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { bookEn, bookVi, type Count, type Poster, type Theme } from "@/data/coins/tron/posters";
import { useI18n, type Lang } from "@/lib/i18n";
import { useReducedMotion } from "@/hooks/useMedia";
import { asset } from "@/lib/asset";
import Deco from "./Deco";

const RED = "#ef0027";
const INK = "#141217";
const PAPER = "#f6f1ea";

type Pal = { bg: string; fg: string; sub: string; big: string; c: string; k: string };
function palette(theme: Theme, accent: string): Pal {
  switch (theme) {
    case "red":
      return { bg: RED, fg: "#fff", sub: "#fff", big: "#fff", c: INK, k: RED };
    case "ink":
      return { bg: INK, fg: PAPER, sub: "rgba(246,241,234,.94)", big: PAPER, c: accent, k: INK };
    case "paper":
      return { bg: PAPER, fg: INK, sub: "rgba(20,18,23,.9)", big: INK, c: accent, k: PAPER };
    case "teal":
      return { bg: "#26a17b", fg: "#fff", sub: "#fff", big: "#fff", c: "#0c4a37", k: "#26a17b" };
    case "fire":
      return { bg: "#ff5a1f", fg: INK, sub: INK, big: INK, c: "#fff", k: "#ff5a1f" };
  }
}

/** font size for the giant text: as big as the width allows, capped by the height */
function bigSize(text: string) {
  // short strings ("3 / 4", "0 TRX") stay on one line
  const words = text.length <= 6 ? [text] : text.split(/\s+/);
  const longest = Math.max(...words.map((w) => w.length));
  const L = text.length;
  const E = L <= 10 ? L : Math.max(longest, Math.ceil(L / 2));
  const desk = `min(${(132 / Math.max(E, 1.6)).toFixed(1)}vw, ${L <= 4 ? 50 : 34}svh)`;
  const mob = `min(${(128 / Math.max(longest, 1.8)).toFixed(1)}vw, 24svh)`;
  return { desk, mob };
}

function fmt(n: number, dec: number, lang: Lang) {
  return n.toLocaleString(lang === "vi" ? "vi-VN" : "en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
}

function Counter({ count, fallback, lang }: { count: Count; fallback: string; lang: Lang }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { amount: 0.6 });
  const reduced = useReducedMotion();
  const [v, setV] = useState<number | null>(null);
  useEffect(() => {
    if (!inView || reduced) return;
    const c = animate(0, count.to, { duration: 1.3, ease: [0.2, 0.7, 0.2, 1], onUpdate: setV });
    return () => c.stop();
  }, [inView, reduced, count.to]);
  const shown = v === null ? fallback : `${count.pre ?? ""}${fmt(v, count.dec ?? 0, lang)}${count.suf ?? ""}`;
  return <span ref={ref}>{shown}</span>;
}

function Big({ p, color, lang }: { p: Poster; color: string; lang: Lang }) {
  const s = bigSize(p.big);
  return (
    <motion.div initial="hide" whileInView="show" viewport={{ amount: 0.3 }} className="-mt-[0.3em] overflow-hidden pb-[0.06em] pt-[0.3em]">
      <motion.div
        variants={{ hide: { y: "105%" }, show: { y: "0%" } }}
        transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
        className="big font-black leading-[0.86] tracking-[-0.045em]"
        style={{ color, ["--bd" as string]: s.desk, ["--bm" as string]: s.mob }}
      >
        {p.count ? <Counter count={p.count} fallback={p.big} lang={lang} /> : p.big.length <= 6 ? p.big.replace(/ /g, "\u00a0") : p.big}
      </motion.div>
    </motion.div>
  );
}

const DECO_POS = [
  "right-[-10vw] top-[8svh] h-[62vmin] w-[62vmin] md:right-[-4vw] md:top-[10svh] md:h-[70vmin] md:w-[70vmin]",
  "right-[-14vw] top-[10svh] h-[58vmin] w-[58vmin] md:right-[6vw] md:top-[14svh] md:h-[52vmin] md:w-[52vmin]",
  "right-[-8vw] top-[6svh] h-[60vmin] w-[60vmin] md:right-[-2vw] md:top-[4svh] md:h-[64vmin] md:w-[64vmin]",
];

function PosterView({ p, ci, pi, label, accent, lang, total }: { p: Poster; ci: number; pi: number; label: string; accent: string; lang: Lang; total: number }) {
  const pal = palette(p.theme, accent);
  return (
    <section
      id={pi === 0 ? `chapter-${ci + 1}` : undefined}
      data-ch={ci}
      className="poster sticky top-0 flex h-[100svh] min-h-[600px] flex-col overflow-hidden"
      style={{ background: pal.bg, color: pal.fg }}
    >
      {/* big flat graphic */}
      <motion.div
        initial={{ opacity: 0, scale: 0.82, rotate: -6 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ amount: 0.35 }}
        transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
        className={`pointer-events-none absolute ${DECO_POS[pi % 3]}`}
      >
        <Deco kind={p.deco} c={pal.c} k={pal.k} />
      </motion.div>

      {/* chapter tag */}
      <div className="relative z-10 flex items-baseline justify-between px-5 pt-[76px] md:px-[5vw] md:pt-[92px]">
        <div className="flex items-baseline gap-3">
          <span className="text-[15px] font-black tabular-nums md:text-[18px]">{String(ci + 1).padStart(2, "0")}</span>
          <span className="text-[13px] font-bold uppercase tracking-[0.14em] md:text-[14px]">{label}</span>
        </div>
        <span className="text-[13px] font-bold tabular-nums opacity-70">
          {pi + 1}/{total}
        </span>
      </div>

      <div className="relative z-10 mt-auto px-5 pb-[7svh] md:px-[5vw] md:pb-[8svh]">
        <Big p={p} color={pal.big} lang={lang} />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-5 grid gap-3 md:mt-7 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:gap-[4vw]"
        >
          <h2 className="text-[27px] font-extrabold leading-[1.12] tracking-[-0.02em] md:text-[clamp(30px,2.9vw,48px)]">{p.head}</h2>
          <div>
            <p className="text-[18px] font-semibold leading-[1.5] md:text-[clamp(19px,1.45vw,24px)]" style={{ color: pal.sub }}>
              {p.line}
            </p>
            {p.tag && (
              <p className="mt-3 inline-block rounded-full border-2 px-3.5 py-1.5 text-[14px] font-bold md:text-[15px]" style={{ borderColor: pal.fg }}>
                {p.tag}
              </p>
            )}
            {p.note && <p className="mt-3 text-[13.5px] font-bold uppercase tracking-[0.06em] opacity-85 md:text-[14px]">{p.note}</p>}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Cover({ lang }: { lang: Lang }) {
  const b = lang === "vi" ? bookVi : bookEn;
  return (
    <section id="top" data-ch={-1} className="poster sticky top-0 flex h-[100svh] min-h-[600px] flex-col overflow-hidden" style={{ background: RED, color: "#fff" }}>
      <motion.img
        src={asset("/img/trx.svg")}
        alt=""
        initial={{ opacity: 0, scale: 0.7, rotate: -20 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}
        className="pointer-events-none absolute right-[-22vw] top-[10svh] h-[78vmin] w-[78vmin] md:right-[-6vw] md:top-[8svh] md:h-[86vmin] md:w-[86vmin]"
        style={{ filter: "drop-shadow(0 30px 60px rgba(0,0,0,.25))" }}
      />
      <div className="relative z-10 px-5 pt-[84px] text-[13px] font-bold uppercase tracking-[0.16em] md:px-[5vw] md:pt-[100px] md:text-[15px]">{b.cover.kicker}</div>
      <div className="relative z-10 mt-auto px-5 pb-[8svh] md:px-[5vw]">
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1], delay: 0.1 }}
            className="font-black leading-[0.82] tracking-[-0.06em]"
            style={{ fontSize: "min(34vw, 40svh)" }}
          >
            {b.cover.title}
          </motion.h1>
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.5 }} className="mt-5 grid gap-3 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:gap-[4vw]">
          <p className="text-[30px] font-extrabold leading-[1.08] tracking-[-0.02em] md:text-[clamp(34px,3.4vw,56px)]">{b.cover.head}</p>
          <div>
            <p className="text-[18px] font-semibold leading-[1.5] text-white md:text-[clamp(19px,1.45vw,24px)]">{b.cover.line}</p>
            <p className="mt-5 inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.16em]">
              {b.cover.cta}
              <span className="cue inline-block">↓</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/** an empty stretch of scroll after each poster: the poster stays still while you read, then the next one slides over it */
function Hold() {
  return <div aria-hidden className="pointer-events-none h-[90svh]" />;
}

export default function Posters() {
  const { lang } = useI18n();
  const b = lang === "vi" ? bookVi : bookEn;
  return (
    <main id="content" className="relative">
      <Cover lang={lang} />
      <Hold />
      {b.chapters.map((c, ci) =>
        c.posters.map((p, pi) => (
          <Fragment key={`${ci}-${pi}`}>
            <PosterView p={p} ci={ci} pi={pi} label={c.label} accent={c.accent} lang={lang} total={c.posters.length} />
            <Hold />
          </Fragment>
        ))
      )}
    </main>
  );
}
