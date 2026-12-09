"use client";
/**
 * Water gauge: a glass tube that fills as you read, one mark per chapter.
 * Desktop: standing on the right edge, filling from the bottom up.
 * Phone: lying along the bottom (leaving room for the "Other coins" button on the left).
 */
import { chapters, ui } from "@/data/story";
import { useI18n } from "@/lib/i18n";
import { chapterStart, FLAT } from "./App";

export default function Gauge({ prog, ci, go }: { prog: number; ci: number; go: (i: number) => void }) {
  const { lang } = useI18n();
  const last = FLAT.length - 1;
  const marks = chapters.map((c, i) => ({ i, at: chapterStart(i) / last, label: lang === "vi" ? c.vi : c.en }));
  return (
    <nav aria-label={ui[lang].gauge} className="pointer-events-none fixed z-40">
      {/* desktop: vertical tube */}
      <div className="pointer-events-auto fixed bottom-[40px] right-[30px] top-[96px] hidden w-[34px] md:block">
        <div className="absolute inset-x-[9px] inset-y-0 overflow-hidden rounded-full bg-[#4da2ff]/12 ring-1 ring-[#011829]/10">
          <div className="absolute inset-x-0 bottom-0 bg-[#4da2ff]" style={{ height: `${prog * 100}%` }} />
        </div>
        {marks.map((m) => (
          <button
            key={m.i}
            onClick={() => go(chapterStart(m.i))}
            title={m.label}
            aria-label={m.label}
            className={`absolute left-1/2 grid h-[24px] w-[24px] -translate-x-1/2 translate-y-1/2 place-items-center rounded-full text-[11px] font-extrabold tnum ring-2 ${ci >= m.i ? "bg-[#1f6fd1] text-white ring-white" : "bg-white text-[#1f6fd1] ring-[#4da2ff]/50"}`}
            style={{ bottom: `${m.at * 100}%` }}
          >
            {m.i + 1}
          </button>
        ))}
      </div>
      {/* phone: horizontal tube */}
      <div className="pointer-events-auto fixed bottom-[14px] left-[86px] right-4 h-[24px] md:hidden">
        <div className="absolute inset-x-0 top-[8px] h-[8px] overflow-hidden rounded-full bg-[#4da2ff]/15">
          <div className="h-full bg-[#4da2ff]" style={{ width: `${prog * 100}%` }} />
        </div>
        {marks.map((m) => (
          <button
            key={m.i}
            onClick={() => go(chapterStart(m.i))}
            aria-label={m.label}
            className={`absolute top-0 grid h-[24px] w-[24px] -translate-x-1/2 place-items-center rounded-full text-[10px] font-extrabold tnum ring-2 ${ci >= m.i ? "bg-[#1f6fd1] text-white ring-white" : "bg-white text-[#1f6fd1] ring-[#4da2ff]/50"}`}
            style={{ left: `${m.at * 100}%` }}
          >
            {m.i + 1}
          </button>
        ))}
      </div>
    </nav>
  );
}
