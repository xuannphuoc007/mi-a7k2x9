"use client";
/** Thin top bar over the posters: brand, current chapter, EN/VI, contents; plus a reading-progress line. */
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { bookEn, bookVi } from "@/data/coins/tron/posters";
import { useI18n, type Lang } from "@/lib/i18n";
import { asset } from "@/lib/asset";
import { posterTop } from "./Posters";

export default function TopBar() {
  const { lang, setLang } = useI18n();
  const b = lang === "vi" ? bookVi : bookEn;
  const [ch, setCh] = useState(-1);
  const [prog, setProg] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProg(h > 0 ? window.scrollY / h : 0);
      // the current poster is the last one whose top has reached the top of the screen
      const secs = Array.from(document.querySelectorAll<HTMLElement>("section[data-idx]"));
      let cur = -1;
      for (const s of secs) {
        if (posterTop(Number(s.dataset.idx)) <= window.scrollY + window.innerHeight * 0.5) cur = Number(s.dataset.ch);
      }
      setCh(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const go = (i: number) => {
    setOpen(false);
    const el = document.getElementById(i < 0 ? "top" : `chapter-${i + 1}`);
    if (el) window.scrollTo({ top: posterTop(Number(el.dataset.idx)), behavior: "smooth" });
  };

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[60] h-[4px] bg-white mix-blend-difference" style={{ transform: `scaleX(${prog})`, transformOrigin: "0 50%" }} />
      <header className="fixed inset-x-0 top-0 z-50 flex h-[60px] items-center justify-between gap-3 px-5 text-white mix-blend-difference md:h-[72px] md:px-[5vw]">
        <button onClick={() => go(-1)} className="flex min-w-0 items-center gap-2.5 text-left">
          <img src={asset("/img/trx.svg")} alt="" width={24} height={24} className="shrink-0 grayscale invert" />
          <span className="text-[17px] font-black tracking-[-0.02em] md:text-[19px]">TRON</span>
          {ch >= 0 && (
            <span className="hidden truncate text-[13px] font-bold uppercase tracking-[0.12em] sm:inline">
              · {String(ch + 1).padStart(2, "0")}/{String(b.chapters.length).padStart(2, "0")} {b.chapters[ch].label}
            </span>
          )}
        </button>
        <div className="flex items-center gap-2 md:gap-3">
          <div className="flex items-center rounded-full border-2 border-white p-[2px]" role="group" aria-label="Language">
            {(["en", "vi"] as Lang[]).map((l) => (
              <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`rounded-full px-2.5 py-0.5 text-[12px] font-black ${lang === l ? "bg-white text-black" : "text-white"}`}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <button onClick={() => setOpen(true)} className="rounded-full border-2 border-white px-3 py-[3px] text-[12px] font-black uppercase tracking-[0.1em]" aria-expanded={open}>
            {ch >= 0 ? `${String(ch + 1).padStart(2, "0")}/${String(b.chapters.length).padStart(2, "0")}` : b.ui.menu}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: [0.6, 0, 0.2, 1] }}
            className="fixed inset-0 z-[70] overflow-y-auto bg-[#141217] px-5 py-6 text-[#f6f1ea] md:px-[5vw] md:py-10"
            aria-label={b.ui.menu}
          >
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-bold uppercase tracking-[0.16em] opacity-70">{b.ui.menu}</span>
              <button onClick={() => setOpen(false)} className="rounded-full border-2 border-[#f6f1ea] px-3 py-1 text-[12px] font-black uppercase tracking-[0.1em]">
                {b.ui.close} ✕
              </button>
            </div>
            <ol className="mt-6 md:mt-10">
              {b.chapters.map((c, i) => (
                <li key={i} className="border-t border-white/15">
                  <button onClick={() => go(i)} className="group flex w-full items-baseline gap-4 py-3 text-left md:py-4">
                    <span className="w-10 text-[15px] font-black tabular-nums" style={{ color: c.accent }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={`text-[30px] font-black leading-none tracking-[-0.03em] transition-colors group-hover:text-[#ef0027] md:text-[clamp(36px,4.6vw,72px)] ${i === ch ? "text-[#ef0027]" : ""}`}>{c.label}</span>
                  </button>
                </li>
              ))}
            </ol>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
