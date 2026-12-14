"use client";
/**
 * Chapter rail: a pipe with numbered valves. Chapters already read are ink; the one you're in is FTX sky blue.
 * Desktop: down the right edge. Phone: along the bottom (leaving room for the shared catalogue button on the left).
 */
import { chapters, ui } from "@/data/story";
import { useI18n } from "@/lib/i18n";
import { chapterStart, FLAT } from "./App";

export default function Rail({ prog, ci, go }: { prog: number; ci: number; go: (i: number) => void }) {
  const { lang } = useI18n();
  const last = FLAT.length - 1;
  const marks = chapters.map((c, i) => ({ i, at: chapterStart(i) / last, label: lang === "vi" ? c.vi : c.en }));
  const valve = (i: number) =>
    `mono absolute grid place-items-center rounded-[5px] font-bold tnum border-[2.5px] border-[#0b2a33] transition-colors ${
      ci === i ? "bg-[#5fcade] text-[#0b2a33]" : ci > i ? "bg-[#0b2a33] text-white" : "bg-white text-[#0b2a33]"
    }`;
  return (
    <nav aria-label={ui[lang].route} className="pointer-events-none fixed z-40">
      <div className="pointer-events-auto fixed bottom-[40px] right-[30px] top-[136px] hidden w-[36px] md:block">
        <div className="absolute inset-y-0 left-1/2 w-[8px] -translate-x-1/2 rounded-[3px] border-2 border-[#0b2a33]/20 bg-white" />
        <div className="absolute left-1/2 top-0 w-[8px] -translate-x-1/2 rounded-[3px] bg-[#02a6c2]" style={{ height: `${prog * 100}%` }} />
        {marks.map((m) => (
          <button key={m.i} onClick={() => go(chapterStart(m.i))} title={m.label} aria-label={m.label} className={`${valve(m.i)} left-1/2 h-[30px] w-[30px] -translate-x-1/2 -translate-y-1/2 text-[12px]`} style={{ top: `${m.at * 100}%` }}>
            {m.i + 1}
          </button>
        ))}
      </div>
      <div className="pointer-events-auto fixed bottom-[12px] left-[92px] right-5 h-[28px] md:hidden">
        <div className="absolute inset-x-0 top-1/2 h-[6px] -translate-y-1/2 rounded-[3px] bg-[#0b2a33]/12" />
        <div className="absolute left-0 top-1/2 h-[6px] -translate-y-1/2 rounded-[3px] bg-[#02a6c2]" style={{ width: `${prog * 100}%` }} />
        {marks.map((m) => (
          <button key={m.i} onClick={() => go(chapterStart(m.i))} aria-label={m.label} className={`${valve(m.i)} top-1/2 h-[22px] w-[22px] -translate-x-1/2 -translate-y-1/2 text-[10px]`} style={{ left: `${m.at * 100}%` }}>
            {m.i + 1}
          </button>
        ))}
      </div>
    </nav>
  );
}
