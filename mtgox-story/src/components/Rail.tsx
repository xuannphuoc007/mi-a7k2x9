"use client";
/**
 * Chapter rail: index tabs down the edge of a ledger. Chapters already read are dark; the one you're in is red.
 * Desktop: down the right edge. Phone: along the bottom (leaving room for the shared catalogue button on the left).
 */
import { chapters, ui } from "@/data/story";
import { useI18n } from "@/lib/i18n";
import { chapterStart, FLAT } from "./App";

export default function Rail({ prog, ci, go }: { prog: number; ci: number; go: (i: number) => void }) {
  const { lang } = useI18n();
  const last = FLAT.length - 1;
  const marks = chapters.map((c, i) => ({ i, at: chapterStart(i) / last, label: lang === "vi" ? c.vi : c.en }));
  const tab = (i: number) =>
    `mono absolute grid place-items-center font-bold tnum border-2 transition-colors ${
      ci === i ? "bg-[#a8301c] border-[#a8301c] text-white" : ci > i ? "bg-[#3d4147] border-[#3d4147] text-white" : "bg-[#fffaf0] border-[#b9ab90] text-[#5e4a30]"
    }`;
  return (
    <nav aria-label={ui[lang].route} className="pointer-events-none fixed z-40">
      <div className="pointer-events-auto fixed bottom-[40px] right-[30px] top-[130px] hidden w-[36px] md:block">
        <div className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-[#2a1e10]/12" />
        <div className="absolute left-1/2 top-0 w-[3px] -translate-x-1/2 bg-[#f39a1e]" style={{ height: `${prog * 100}%` }} />
        {marks.map((m) => (
          <button key={m.i} onClick={() => go(chapterStart(m.i))} title={m.label} aria-label={m.label} className={`${tab(m.i)} left-1/2 h-[26px] w-[34px] -translate-x-1/2 -translate-y-1/2 rounded-[5px] text-[12px]`} style={{ top: `${m.at * 100}%` }}>
            {String(m.i + 1).padStart(2, "0")}
          </button>
        ))}
      </div>
      <div className="pointer-events-auto fixed bottom-[12px] left-[92px] right-5 h-[28px] md:hidden">
        <div className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-[#2a1e10]/12" />
        <div className="absolute left-0 top-1/2 h-[3px] -translate-y-1/2 bg-[#f39a1e]" style={{ width: `${prog * 100}%` }} />
        {marks.map((m) => (
          <button key={m.i} onClick={() => go(chapterStart(m.i))} aria-label={m.label} className={`${tab(m.i)} top-1/2 h-[22px] w-[24px] -translate-x-1/2 -translate-y-1/2 rounded-[4px] text-[10px]`} style={{ left: `${m.at * 100}%` }}>
            {m.i + 1}
          </button>
        ))}
      </div>
    </nav>
  );
}
