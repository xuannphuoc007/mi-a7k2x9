"use client";
/** The route bar: every storm of the series in date order, where we are now, and what is still to come. */
import { chapters, QUESTIONS } from "@/data/story";
import { useI18n } from "@/lib/i18n";
import { TICK_H, TOP_H, type Geo } from "@/lib/layout";
import { chapterStart } from "./App";

export default function Timeline({ geo, ci, go }: { geo: Geo; ci: number; go: (i: number) => void }) {
  const { lang } = useI18n();
  const stops = chapters.map((c, i) => ({ c, i })).filter((x) => x.c.q);
  const curIdx = stops.findIndex((x) => x.i === ci); // -1 = cover or opening chapter
  const done = curIdx < 0 ? (ci >= chapters.length ? stops.length : 0) : curIdx;
  const m = geo.mobile;
  const box: React.CSSProperties = m
    ? { position: "fixed", left: 8, right: 8, top: TOP_H + geo.mapH - 44, zIndex: 25 }
    : { position: "fixed", left: 24, width: geo.vw - geo.panelW - 96, bottom: TICK_H + 62, zIndex: 25 };
  const pct = stops.length > 1 ? (Math.max(0, curIdx) / (stops.length - 1)) * 100 : 0;
  return (
    <nav aria-label={lang === "vi" ? "Lộ trình các cơn bão" : "Storm route"} style={box}>
      <div className={`rounded-[12px] border border-white/15 bg-[#06122e]/80 backdrop-blur ${m ? "px-3 pb-1.5 pt-1.5" : "px-5 pb-2.5 pt-2.5"}`}>
        {!m && (
          <div className="mb-1 flex items-center justify-between text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#9fb4e0]">
            <span>{lang === "vi" ? "Đường đi của bản tin" : "The bulletin’s route"}</span>
            <span className="mono">2018 → 2026</span>
          </div>
        )}
        <div className="relative" style={{ height: m ? 30 : 46 }}>
          <div className="absolute left-[9px] right-[9px] top-[9px] h-[3px] rounded-full bg-white/20" />
          <div className="absolute left-[9px] top-[9px] h-[3px] rounded-full bg-[#ffd54a] transition-[width] duration-500" style={{ width: `calc((100% - 18px) * ${pct / 100})` }} />
          <div className="absolute inset-x-0 top-0 flex justify-between">
            {stops.map((x, k) => {
              const here = k === curIdx;
              const past = k < done;
              const col = QUESTIONS[x.c.q!].color;
              return (
                <button
                  key={x.i}
                  onClick={() => go(chapterStart(x.i))}
                  className="group relative flex w-[18px] flex-col items-center"
                  aria-current={here ? "step" : undefined}
                  title={`${x.c.year} · ${x.c.title[lang]}`}
                >
                  <span
                    className={`block rounded-full border-2 transition-transform ${here ? "scale-125" : ""}`}
                    style={{ width: 18, height: 18, borderColor: here ? "#fff" : col, background: here || past ? col : "#06122e", boxShadow: here ? `0 0 0 4px ${col}55, 0 0 14px ${col}` : undefined }}
                  />
                  {!m && (
                    <span className={`absolute top-[22px] whitespace-nowrap text-center text-[11px] font-bold leading-tight ${here ? "text-white" : "text-[#9fb4e0]"}`}>
                      <span className="mono block">{x.c.year}</span>
                      <span className="hidden xl:block">{x.c.short[lang]}</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          {m && (
            <div className="absolute bottom-0 left-0 right-0 truncate text-center text-[11.5px] font-bold text-white">
              {curIdx < 0 ? (lang === "vi" ? "8 cơn bão · 2018 → 2026" : "8 storms · 2018 → 2026") : `${curIdx + 1}/8 · ${stops[curIdx].c.year} · ${stops[curIdx].c.short[lang]}`}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
