"use client";
/**
 * Poster edition: every step is one full-screen poster. Posters are sticky; after each
 * one comes an empty "hold" stretch so it stays still while you read, then the next one
 * slides over it (the old one sinks back and darkens). A giant word or number is the
 * focal point; headline, plain-language line and three detail points sit beneath it.
 */
import { Fragment, useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useScroll, useTransform, type MotionValue } from "framer-motion";
import { bookEn, bookVi, type Count, type Poster, type Theme } from "@/data/coins/tron/posters";
import { pointsEn, pointsVi } from "@/data/coins/tron/points";
import { useI18n, type Lang } from "@/lib/i18n";
import { useReducedMotion } from "@/hooks/useMedia";
import { asset } from "@/lib/asset";
import Deco from "./Deco";

const RED = "#ef0027";
const INK = "#141217";
const PAPER = "#f6f1ea";

type Pal = { bg: string; fg: string; sub: string; big: string; c: string; k: string; line: string; mark: string };
function palette(theme: Theme, accent: string): Pal {
  switch (theme) {
    case "red":
      return { bg: RED, fg: "#fff", sub: "#fff", big: "#fff", c: INK, k: RED, line: "rgba(255,255,255,.35)", mark: "#fff" };
    case "ink":
      return { bg: INK, fg: PAPER, sub: "rgba(246,241,234,.94)", big: PAPER, c: accent, k: INK, line: "rgba(246,241,234,.2)", mark: accent };
    case "paper":
      return { bg: PAPER, fg: INK, sub: "rgba(20,18,23,.9)", big: INK, c: accent, k: PAPER, line: "rgba(20,18,23,.18)", mark: accent };
    case "teal":
      return { bg: "#26a17b", fg: "#fff", sub: "#fff", big: "#fff", c: "#0c4a37", k: "#26a17b", line: "rgba(255,255,255,.35)", mark: "#fff" };
    case "fire":
      return { bg: "#ff5a1f", fg: INK, sub: INK, big: INK, c: "#fff", k: "#ff5a1f", line: "rgba(20,18,23,.25)", mark: INK };
  }
}

/** geometry shared by every poster: height of a poster and of the hold after it */
export function posterTop(idx: number) {
  const sec = document.querySelector<HTMLElement>("section[data-idx]");
  const hold = document.querySelector<HTMLElement>(".hold");
  if (!sec || !hold) return 0;
  return idx * (sec.offsetHeight + hold.offsetHeight);
}

/** scroll phases for poster `idx`: h = 0→1 while it is held still, c = 0→1 while the next one covers it */
function usePhases(idx: number) {
  const { scrollY } = useScroll();
  const [geo, setGeo] = useState({ top: 0, H: 1, hold: 1 });
  useEffect(() => {
    const m = () => {
      const sec = document.querySelector<HTMLElement>("section[data-idx]");
      const hold = document.querySelector<HTMLElement>(".hold");
      if (!sec || !hold) return;
      setGeo({ top: posterTop(idx), H: sec.offsetHeight, hold: hold.offsetHeight });
    };
    m();
    window.addEventListener("resize", m);
    const t = setTimeout(m, 300);
    return () => {
      window.removeEventListener("resize", m);
      clearTimeout(t);
    };
  }, [idx]);
  const h = useTransform(scrollY, (y) => Math.min(1, Math.max(0, (y - geo.top) / geo.hold)));
  const c = useTransform(scrollY, (y) => Math.min(1, Math.max(0, (y - geo.top - geo.hold) / geo.H)));
  return { h, c };
}

/** font size for the giant text: as big as the width allows, capped by the height.
 *  `units` are the pieces that never break inside (words, or a counter). */
function bigSize(text: string, units: string[]) {
  const longest = Math.max(...units.map((w) => w.length));
  const L = text.length;
  const E = L <= 10 ? L : Math.max(longest, Math.ceil(L / 2));
  const desk = `min(${(128 / Math.max(E, 1.6)).toFixed(1)}vw, ${L <= 4 ? 38 : 26}svh)`;
  const mob = `min(${(124 / Math.max(longest, 1.8)).toFixed(1)}vw, 15svh)`;
  return { desk, mob };
}

function fmt(n: number, dec: number, lang: Lang) {
  return n.toLocaleString(lang === "vi" ? "vi-VN" : "en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
}

function Counter({ count, fallback, lang, withSuf }: { count: Count; fallback: string; lang: Lang; withSuf: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { amount: 0.6 });
  const reduced = useReducedMotion();
  const [v, setV] = useState<number | null>(null);
  useEffect(() => {
    if (!inView || reduced) return;
    const c = animate(0, count.to, { duration: 1.4, ease: [0.2, 0.7, 0.2, 1], onUpdate: setV });
    return () => c.stop();
  }, [inView, reduced, count.to]);
  const shown = v === null ? fallback : `${count.pre ?? ""}${fmt(v, count.dec ?? 0, lang)}${withSuf ? count.suf ?? "" : ""}`;
  return <span ref={ref}>{shown}</span>;
}

const ease = [0.2, 0.8, 0.2, 1] as const;

/** giant text; words rise one after another from behind a mask */
function Big({ p, color, lang, drift }: { p: Poster; color: string; lang: Lang; drift: MotionValue<number> }) {
  // a counter's number stays in one piece; a spaced suffix (" tỷ", " TRX") may move to the next line
  const suf = p.count?.suf ?? "";
  const sep = !!p.count && suf.startsWith(" ") && p.big.endsWith(suf);
  const units = p.count ? (sep ? [p.big.slice(0, -suf.length), suf.trim()] : [p.big]) : p.big.length <= 6 ? [p.big] : p.big.split(" ");
  const s = bigSize(p.big, units);
  return (
    <motion.div style={{ x: drift }}>
      <motion.div
        initial="hide"
        whileInView="show"
        viewport={{ amount: 0.3 }}
        className="big -mt-[0.3em] flex flex-wrap gap-x-[0.24em] overflow-hidden pb-[0.06em] pt-[0.3em] font-black leading-[0.86] tracking-[-0.045em]"
        style={{ color, ["--bd" as string]: s.desk, ["--bm" as string]: s.mob }}
      >
        {units.map((u, i) => (
          <motion.span key={i} className="inline-block whitespace-nowrap" variants={{ hide: { y: "110%", rotate: 4 }, show: { y: "0%", rotate: 0 } }} transition={{ duration: 0.75, ease, delay: i * 0.09 }}>
            {p.count && i === 0 ? <Counter count={p.count} fallback={u} lang={lang} withSuf={!sep} /> : u.replace(/ /g, "\u00a0")}
          </motion.span>
        ))}
      </motion.div>
    </motion.div>
  );
}

const DECO_POS = [
  "right-[-12vw] top-[9svh] h-[54vmin] w-[54vmin] md:right-[-3vw] md:top-[9svh] md:h-[60vmin] md:w-[60vmin]",
  "right-[-14vw] top-[10svh] h-[52vmin] w-[52vmin] md:right-[5vw] md:top-[11svh] md:h-[48vmin] md:w-[48vmin]",
  "right-[-10vw] top-[7svh] h-[54vmin] w-[54vmin] md:right-[-2vw] md:top-[6svh] md:h-[56vmin] md:w-[56vmin]",
];

/** the shell every poster shares: sinks back and darkens while the next one covers it */
function Shell({ idx, bg, fg, children, id, ch }: { idx: number; bg: string; fg: string; children: React.ReactNode; id?: string; ch: number }) {
  const reduced = useReducedMotion();
  const { c } = usePhases(idx);
  const sink = useTransform(c, (v) => (reduced ? 1 : 1 - 0.1 * v));
  const radius = useTransform(c, (v) => `${(reduced ? 0 : 36 * v).toFixed(1)}px`);
  const shade = useTransform(c, (v) => (reduced ? 0 : 0.6 * v));
  // once a poster is fully covered, stop drawing it: twenty-odd stacked full-screen layers overload phone GPUs
  const vis = useTransform(c, (v) => (v >= 0.995 ? "hidden" : "visible"));
  return (
    <motion.section id={id} data-ch={ch} data-idx={idx} className="sticky top-0 h-[100svh] min-h-[620px] overflow-hidden bg-[#0b0a0d]" style={{ visibility: vis }}>
      <motion.div className="poster absolute inset-0 flex flex-col overflow-hidden" style={{ background: bg, color: fg, scale: sink, borderRadius: radius }}>
        {children}
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-20 bg-black" style={{ opacity: shade }} />
      </motion.div>
    </motion.section>
  );
}

function PosterView({ p, pts, ci, pi, idx, label, accent, lang, total }: { p: Poster; pts: string[]; ci: number; pi: number; idx: number; label: string; accent: string; lang: Lang; total: number }) {
  const pal = palette(p.theme, accent);
  const reduced = useReducedMotion();
  const { h } = usePhases(idx);
  // while held: the graphic floats up and turns, the giant text drifts, the chapter number slides
  const decoY = useTransform(h, (v) => (reduced ? 0 : -70 * v));
  const decoR = useTransform(h, (v) => (reduced ? 0 : 14 * v));
  const decoS = useTransform(h, (v) => (reduced ? 1 : 1 + 0.08 * v));
  const drift = useTransform(h, (v) => (reduced ? 0 : 28 * v));
  const numY = useTransform(h, (v) => (reduced ? 0 : 60 * v));

  return (
    <Shell idx={idx} bg={pal.bg} fg={pal.fg} id={pi === 0 ? `chapter-${ci + 1}` : undefined} ch={ci}>
      {/* giant outlined chapter number behind the first poster of a chapter */}
      {pi === 0 && (
        <motion.div aria-hidden className="pointer-events-none absolute -left-[2vw] top-[4svh] select-none font-black leading-none tracking-[-0.06em]" style={{ y: numY, fontSize: "min(46vw, 62svh)", color: "transparent", WebkitTextStroke: `2px ${pal.line}` }}>
          {String(ci + 1).padStart(2, "0")}
        </motion.div>
      )}

      {/* big flat graphic */}
      <motion.div style={{ y: decoY, rotate: decoR, scale: decoS }} className={`pointer-events-none absolute ${DECO_POS[pi % 3]}`}>
        <motion.div className="h-full w-full" initial={{ opacity: 0, scale: 0.7, rotate: -12 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }} viewport={{ amount: 0.3 }} transition={{ duration: 0.9, ease }}>
          <Deco kind={p.deco} c={pal.c} k={pal.k} />
        </motion.div>
      </motion.div>

      {/* chapter tag */}
      <div className="relative z-10 flex items-baseline justify-between px-5 pt-[70px] md:px-[5vw] md:pt-[90px]">
        <div className="flex items-baseline gap-3">
          <span className="text-[15px] font-black tabular-nums md:text-[18px]">{String(ci + 1).padStart(2, "0")}</span>
          <span className="text-[13px] font-bold uppercase tracking-[0.14em] md:text-[14px]">{label}</span>
        </div>
        <span className="text-[13px] font-bold tabular-nums opacity-80">
          {pi + 1}/{total}
        </span>
      </div>

      <div className="relative z-10 mt-auto px-5 pb-[64px] md:px-[5vw] md:pb-[max(9svh,76px)]">
        <Big p={p} color={pal.big} lang={lang} drift={drift} />
        <motion.div initial="hide" whileInView="show" viewport={{ amount: 0.25 }} className="mt-4 grid gap-3 md:mt-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-[4vw]">
          <div>
            <motion.h2 variants={{ hide: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }} transition={{ duration: 0.5, ease }} className="text-[23px] font-extrabold leading-[1.14] tracking-[-0.02em] md:text-[clamp(28px,2.5vw,42px)]">
              {p.head}
            </motion.h2>
            <motion.span variants={{ hide: { scaleX: 0 }, show: { scaleX: 1 } }} transition={{ duration: 0.7, ease, delay: 0.15 }} className="mt-2.5 block h-[5px] w-24 origin-left rounded-full md:mt-3 md:w-32" style={{ background: pal.mark }} />
            <motion.p variants={{ hide: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }} transition={{ duration: 0.5, ease, delay: 0.12 }} className="mt-2.5 text-[16.5px] font-semibold leading-[1.45] md:mt-3 md:text-[clamp(18px,1.3vw,21px)]" style={{ color: pal.sub }}>
              {p.line}
            </motion.p>
            {p.tag && (
              <motion.p variants={{ hide: { opacity: 0 }, show: { opacity: 1 } }} transition={{ delay: 0.3 }} className="mt-2.5 inline-block rounded-full border-2 px-3 py-1 text-[13.5px] font-bold md:text-[15px]" style={{ borderColor: pal.fg }}>
                {p.tag}
              </motion.p>
            )}
          </div>
          <div>
            <ol className="pts">
              {pts.map((t, i) => (
                <motion.li
                  key={i}
                  variants={{ hide: { opacity: 0, x: 30 }, show: { opacity: 1, x: 0 } }}
                  transition={{ duration: 0.5, ease, delay: 0.2 + i * 0.12 }}
                  className="flex gap-3 border-t py-[7px] text-[15px] font-semibold leading-[1.36] md:py-2.5 md:text-[clamp(16px,1.15vw,19px)]"
                  style={{ borderColor: pal.line, color: pal.sub }}
                >
                  <span className="w-6 shrink-0 font-black tabular-nums" style={{ color: pal.mark }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{t}</span>
                </motion.li>
              ))}
            </ol>
            {p.note && <p className="mt-1 text-[12.5px] font-bold uppercase tracking-[0.06em] opacity-85 md:text-[13px]">{p.note}</p>}
          </div>
        </motion.div>
      </div>
    </Shell>
  );
}

/** a band of key numbers that runs across the screen */
function Ticker({ items, color, bg }: { items: string[]; color: string; bg: string }) {
  const row = items.join("  ✦  ") + "  ✦  ";
  return (
    <div className="relative overflow-hidden py-2.5 md:py-3" style={{ background: bg, color }}>
      <div className="ticker flex w-max whitespace-nowrap text-[15px] font-black uppercase tracking-[0.06em] md:text-[19px]">
        <span>{row}</span>
        <span aria-hidden>{row}</span>
      </div>
    </div>
  );
}

function Cover({ lang }: { lang: Lang }) {
  const b = lang === "vi" ? bookVi : bookEn;
  const { h } = usePhases(0);
  const reduced = useReducedMotion();
  const coinR = useTransform(h, (v) => (reduced ? 0 : 40 * v));
  const coinY = useTransform(h, (v) => (reduced ? 0 : -60 * v));
  const ticker =
    lang === "vi"
      ? ["3 giây một trang sổ", "$92,7 tỷ USDT", "3/4 đô la số đi qua TRON", "27 máy giữ sổ", "0 TRX = kẹt tiền", "≈ 6,5 TRX mỗi lần gửi"]
      : ["A page every 3 seconds", "$92.7B of USDT", "3 in 4 digital dollars", "27 notebook keepers", "0 TRX = stuck", "≈ 6.5 TRX per transfer"];
  return (
    <Shell idx={0} bg={RED} fg="#fff" id="top" ch={-1}>
      <motion.div style={{ rotate: coinR, y: coinY }} className="pointer-events-none absolute right-[-26vw] top-[11svh] h-[82vmin] w-[82vmin] md:right-[-6vw] md:top-[7svh] md:h-[84vmin] md:w-[84vmin]">
        <motion.img
          src={asset("/img/trx.svg")}
          alt=""
          initial={{ opacity: 0, scale: 0.6, rotate: -40 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, ease }}
          className="h-full w-full"
          style={{ filter: "drop-shadow(0 30px 60px rgba(0,0,0,.28))" }}
        />
      </motion.div>
      <div className="relative z-10 px-5 pt-[80px] text-[13px] font-bold uppercase tracking-[0.16em] md:px-[5vw] md:pt-[100px] md:text-[15px]">{b.cover.kicker}</div>
      <div className="relative z-10 mt-auto px-5 pb-6 md:px-[5vw] md:pb-8">
        <div className="-mt-[0.2em] flex overflow-hidden pt-[0.2em]">
          {b.cover.title.split("").map((ch, i) => (
            <motion.span
              key={i}
              initial={{ y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.9, ease, delay: 0.1 + i * 0.07 }}
              className="inline-block font-black leading-[0.82] tracking-[-0.06em]"
              style={{ fontSize: "min(34vw, 36svh)" }}
            >
              {ch}
            </motion.span>
          ))}
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.6 }} className="mt-5 grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-[4vw]">
          <p className="text-[30px] font-extrabold leading-[1.08] tracking-[-0.02em] md:text-[clamp(34px,3.4vw,56px)]">{b.cover.head}</p>
          <div>
            <p className="text-[18px] font-semibold leading-[1.5] md:text-[clamp(19px,1.45vw,24px)]">{b.cover.line}</p>
            <p className="mt-4 inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.16em]">
              {b.cover.cta}
              <span className="cue inline-block">↓</span>
            </p>
          </div>
        </motion.div>
      </div>
      <div className="relative z-10 pb-[3svh]">
        <Ticker items={ticker} color={RED} bg="#fff" />
      </div>
    </Shell>
  );
}

/** an empty stretch of scroll after each poster: the poster stays still while you read, then the next one slides over it */
function Hold() {
  return <div aria-hidden className="hold pointer-events-none h-[110svh]" />;
}

export default function Posters() {
  const { lang } = useI18n();
  const b = lang === "vi" ? bookVi : bookEn;
  const pts = lang === "vi" ? pointsVi : pointsEn;
  let idx = 0;
  return (
    <main id="content" className="relative">
      <Cover lang={lang} />
      <Hold />
      {b.chapters.map((c, ci) =>
        c.posters.map((p, pi) => {
          idx += 1;
          return (
            <Fragment key={`${ci}-${pi}`}>
              <PosterView p={p} pts={pts[ci]?.[pi] ?? []} ci={ci} pi={pi} idx={idx} label={c.label} accent={c.accent} lang={lang} total={c.posters.length} />
              <Hold />
            </Fragment>
          );
        })
      )}
    </main>
  );
}
