"use client";
/** The chapter rail (desktop): a vertical road at the far left, one stop per chapter. */
import { goToChapter, ui } from "@/animations/scrollController";
import { chapters, C } from "@/data/coins/tron/chapters";
import { useI18n } from "@/lib/i18n";
import { useStore } from "@/lib/store";

export default function ChapterNav() {
  const { t } = useI18n();
  const chapter = useStore(ui, (s) => s.chapter);
  const n = chapters.length;
  const pct = (k: number) => (k / (n - 1)) * 100;
  return (
    <nav aria-label={t.ui.contents} className="fixed bottom-10 left-6 top-[96px] z-40 hidden w-[52px] lg:block">
      <div className="absolute inset-y-0 left-1/2 w-[6px] -translate-x-1/2 rounded-full bg-[#2e2b35]" />
      <div className="absolute inset-y-0 left-1/2 w-0 -translate-x-1/2 border-l-2 border-dashed border-white/70" />
      <div className="absolute left-1/2 top-0 w-[6px] -translate-x-1/2 rounded-full transition-[height] duration-500" style={{ height: `${pct(chapter)}%`, background: `linear-gradient(180deg, ${C.red}, ${C.fire})` }} />
      {chapters.map((c, k) => {
        const on = k === chapter;
        const done = k < chapter;
        return (
          <button
            key={k}
            onClick={() => goToChapter(k)}
            className="group absolute left-0 flex h-8 w-full -translate-y-1/2 items-center justify-center"
            style={{ top: `${pct(k)}%` }}
            aria-current={on ? "step" : undefined}
            aria-label={`${t.ui.chapter} ${k + 1}: ${t.chapters[k].label}`}
          >
            <span
              className="flex items-center justify-center rounded-full border-2 text-[10.5px] font-bold transition-all"
              style={{
                width: on ? 30 : 18,
                height: on ? 30 : 18,
                borderColor: on || done ? c.color : "#d9ccc6",
                background: on ? c.color : done ? "#fff" : "#fbf6f2",
                color: on ? "#fff" : c.color,
              }}
            >
              {on ? String(k + 1).padStart(2, "0") : ""}
            </span>
            <span className="pointer-events-none absolute left-[48px] whitespace-nowrap rounded-full px-2.5 py-1 text-[11.5px] font-semibold text-white opacity-0 shadow transition-opacity group-hover:opacity-100" style={{ background: c.color }}>
              {String(k + 1).padStart(2, "0")} · {t.chapters[k].label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
