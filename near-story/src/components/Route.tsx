"use client";
/**
 * The envelope's route: a dashed postal line with one postmark per chapter; a small envelope travels along it.
 * Desktop: down the right edge. Phone: along the bottom (leaving room for the "Other coins" button on the left).
 */
import { chapters, ui } from "@/data/story";
import { useI18n } from "@/lib/i18n";
import { chapterStart, FLAT } from "./App";

function Envelope({ w = 26 }: { w?: number }) {
  return (
    <svg width={w} height={(w * 18) / 26} viewBox="0 0 26 18" aria-hidden>
      <rect x={1} y={1} width={24} height={16} fill="#efe4cf" stroke="#1a1a1a" strokeWidth={1.8} />
      <path d="M1 1 L13 10 L25 1" fill="none" stroke="#1a1a1a" strokeWidth={1.6} />
    </svg>
  );
}

export default function Route({ prog, ci, go }: { prog: number; ci: number; go: (i: number) => void }) {
  const { lang } = useI18n();
  const last = FLAT.length - 1;
  const marks = chapters.map((c, i) => ({ i, at: chapterStart(i) / last, label: lang === "vi" ? c.vi : c.en }));
  const dot = (i: number) =>
    `absolute grid h-[26px] w-[26px] place-items-center rounded-full text-[11px] font-extrabold tnum border-2 ${ci >= i ? "bg-[#00744c] border-[#00744c] text-white" : "bg-[#fbf8f1] border-[#1a1a1a] text-[#1a1a1a]"}`;
  return (
    <nav aria-label={ui[lang].route} className="pointer-events-none fixed z-40">
      {/* desktop: down the right edge */}
      <div className="pointer-events-auto fixed bottom-[40px] right-[34px] top-[104px] hidden w-[34px] md:block">
        <div className="absolute inset-y-0 left-1/2 w-0 -translate-x-1/2 border-l-2 border-dashed border-[#1a1a1a]/35" />
        <div className="absolute left-1/2 top-0 w-[3px] -translate-x-1/2 bg-[#00744c]" style={{ height: `${prog * 100}%` }} />
        {marks.map((m) => (
          <button key={m.i} onClick={() => go(chapterStart(m.i))} title={m.label} aria-label={m.label} className={`${dot(m.i)} left-1/2 -translate-x-1/2 -translate-y-1/2`} style={{ top: `${m.at * 100}%` }}>
            {m.i + 1}
          </button>
        ))}
        <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 transition-[top] duration-150" style={{ top: `${prog * 100}%` }}>
          <div className="translate-x-[22px]">
            <Envelope />
          </div>
        </div>
      </div>
      {/* phone: along the bottom */}
      <div className="pointer-events-auto fixed bottom-[12px] left-[90px] right-5 h-[28px] md:hidden">
        <div className="absolute inset-x-0 top-1/2 h-0 -translate-y-1/2 border-t-2 border-dashed border-[#1a1a1a]/35" />
        <div className="absolute left-0 top-1/2 h-[3px] -translate-y-1/2 bg-[#00744c]" style={{ width: `${prog * 100}%` }} />
        {marks.map((m) => (
          <button key={m.i} onClick={() => go(chapterStart(m.i))} aria-label={m.label} className={`${dot(m.i)} top-1/2 -translate-x-1/2 -translate-y-1/2 !h-[22px] !w-[22px] !text-[10px]`} style={{ left: `${m.at * 100}%` }}>
            {m.i + 1}
          </button>
        ))}
      </div>
    </nav>
  );
}
