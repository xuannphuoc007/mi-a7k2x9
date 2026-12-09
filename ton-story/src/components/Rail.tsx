"use client";
/**
 * Chapter rail: one round chat avatar per chapter. Chapters already read show two ticks; the one you're in glows.
 * Desktop: down the right edge. Phone: along the bottom (leaving room for the "Other coins" button on the left).
 */
import { chapters, ui } from "@/data/story";
import { useI18n } from "@/lib/i18n";
import { chapterStart, FLAT } from "./App";

export default function Rail({ prog, ci, go }: { prog: number; ci: number; go: (i: number) => void }) {
  const { lang } = useI18n();
  const last = FLAT.length - 1;
  const marks = chapters.map((c, i) => ({ i, at: chapterStart(i) / last, label: lang === "vi" ? c.vi : c.en }));
  const dot = (i: number) =>
    `absolute grid place-items-center rounded-full font-extrabold tnum border-2 transition-colors ${
      ci === i ? "bg-[#0088cc] border-[#0088cc] text-white shadow-[0_0_0_5px_rgba(0,136,204,.2)]" : ci > i ? "bg-[#0070b8] border-[#0070b8] text-white" : "bg-white border-[#9bb7cc] text-[#3d5568]"
    }`;
  return (
    <nav aria-label={ui[lang].route} className="pointer-events-none fixed z-40">
      {/* desktop: down the right edge */}
      <div className="pointer-events-auto fixed bottom-[40px] right-[30px] top-[100px] hidden w-[36px] md:block">
        <div className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 rounded-full bg-[#0f1b2a]/10" />
        <div className="absolute left-1/2 top-0 w-[3px] -translate-x-1/2 rounded-full bg-[#0088cc]" style={{ height: `${prog * 100}%` }} />
        {marks.map((m) => (
          <button key={m.i} onClick={() => go(chapterStart(m.i))} title={m.label} aria-label={m.label} className={`${dot(m.i)} left-1/2 h-[30px] w-[30px] -translate-x-1/2 -translate-y-1/2 text-[12px]`} style={{ top: `${m.at * 100}%` }}>
            {m.i + 1}
          </button>
        ))}
      </div>
      {/* phone: along the bottom */}
      <div className="pointer-events-auto fixed bottom-[12px] left-[92px] right-5 h-[28px] md:hidden">
        <div className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-[#0f1b2a]/10" />
        <div className="absolute left-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-[#0088cc]" style={{ width: `${prog * 100}%` }} />
        {marks.map((m) => (
          <button key={m.i} onClick={() => go(chapterStart(m.i))} aria-label={m.label} className={`${dot(m.i)} top-1/2 h-[22px] w-[22px] -translate-x-1/2 -translate-y-1/2 text-[10px]`} style={{ left: `${m.at * 100}%` }}>
            {m.i + 1}
          </button>
        ))}
      </div>
    </nav>
  );
}
