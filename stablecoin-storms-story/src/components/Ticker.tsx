"use client";
import type { W } from "@/data/story";
import { ui } from "@/data/story";
import { useI18n } from "@/lib/i18n";
import { TICK_H } from "@/lib/layout";

export default function Ticker({ items, breaking }: { items: W[]; breaking: boolean }) {
  const { lang } = useI18n();
  const list = items.map((x) => x[lang]);
  const len = list.join(" ").length;
  const row = (
    <>
      {list.map((s, i) => (
        <span key={i} className="flex items-center gap-7">
          <span>{s}</span>
          <span className="text-[#ff3b30]">●</span>
        </span>
      ))}
    </>
  );
  return (
    <div className="fixed inset-x-0 bottom-0 z-[55] flex bg-white text-[#0b1d4d]" style={{ height: TICK_H }}>
      <div className="relative min-w-0 flex-1 overflow-hidden">
        <div key={list.join("|")} className="ticker absolute left-0 top-0 flex h-full items-center gap-7 whitespace-nowrap pl-4 text-[14px] font-bold md:text-[15px]" style={{ ["--dur" as string]: `${Math.max(24, len * 0.6)}s` }}>
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <span key={k} className="flex items-center gap-7">
              {row}
            </span>
          ))}
        </div>
      </div>
      <div className={`cond flex shrink-0 items-center px-3 text-[13.5px] font-black tracking-[0.08em] text-white md:px-4 md:text-[15px] ${breaking ? "bg-[#ff3b30]" : "bg-[#0b1d4d]"}`}>
        {breaking ? ui[lang].breaking : lang === "vi" ? "CẬP NHẬT" : "UPDATES"}
      </div>
    </div>
  );
}
