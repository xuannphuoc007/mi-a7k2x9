"use client";
import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { chapters, ui } from "@/data/story";
import { asset } from "@/lib/asset";

export const TOP_H = 54;

export default function TopBar({ ci, prog, go, chapterStart }: { ci: number; prog: number; go: (i: number) => void; chapterStart: (c: number) => number }) {
  const { lang, setLang } = useI18n();
  const u = ui[lang];
  const [open, setOpen] = useState(false);
  const cur = Math.max(0, ci);

  return (
    <>
      <header
        className="absolute inset-x-0 top-0 z-[70] flex items-center gap-3 border-b border-[rgba(243,238,228,0.12)] px-3 md:px-5"
        style={{ height: TOP_H, background: "linear-gradient(180deg, rgba(10,15,20,0.95), rgba(10,15,20,0.8))", backdropFilter: "blur(6px)" }}
      >
        <img src={asset("/quantum.svg")} alt="" className="h-7 w-7 rounded-md" />
        <div className="min-w-0">
          <div className="disp truncate text-[15px] font-extrabold leading-tight text-[#f3eee4] md:text-[17px]">
            {lang === "vi" ? "Hai làn chạy" : "Two Lanes Running"}
          </div>
          <div className="hidden text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#7f8c99] md:block">
            {lang === "vi" ? "Kháng lượng tử · AI · 2019–2035" : "Quantum resistance · AI · 2019–2035"}
          </div>
        </div>
        <div className="mono ml-auto shrink-0 text-[12.5px] font-bold tnum text-[#c9d2da]">
          {ci < 0 ? "—" : `${String(cur + 1).padStart(2, "0")} / ${String(chapters.length).padStart(2, "0")}`}
        </div>
        <button onClick={() => setOpen(true)} className="shrink-0 rounded-md border border-[rgba(243,238,228,0.25)] px-2.5 py-1 text-[12.5px] font-semibold text-[#f3eee4]">
          {u.toc}
        </button>
        <div className="flex shrink-0 overflow-hidden rounded-md border border-[rgba(243,238,228,0.25)]">
          {(["vi", "en"] as const).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`px-2 py-1 text-[12px] font-bold uppercase ${lang === l ? "bg-[#f3eee4] text-[#0f1419]" : "text-[#c9d2da]"}`}
            >
              {l}
            </button>
          ))}
        </div>
        <div className="absolute inset-x-0 bottom-[-2px] h-[3px] bg-[rgba(255,255,255,0.07)]">
          <div className="h-full" style={{ width: `${prog * 100}%`, background: "linear-gradient(90deg,#1f8a5b,#e8b931,#e0322c)" }} />
        </div>
      </header>

      {open && (
        <div className="absolute inset-0 z-[90] flex items-start justify-center overflow-auto bg-[rgba(6,10,14,0.9)] p-4 pt-16" onClick={() => setOpen(false)}>
          <div className="w-full max-w-md rounded-xl border border-[rgba(243,238,228,0.2)] bg-[#121b24] p-4 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-2 flex items-center justify-between">
              <div className="disp text-[18px] font-extrabold text-[#f3eee4]">{u.toc}</div>
              <button onClick={() => setOpen(false)} className="rounded-md border border-[rgba(243,238,228,0.25)] px-2 py-0.5 text-[12px] font-semibold text-[#f3eee4]">
                {u.close}
              </button>
            </div>
            <button
              onClick={() => {
                go(0);
                setOpen(false);
              }}
              className="mb-1 block w-full rounded-lg px-3 py-2 text-left text-[14.5px] font-semibold text-[#e9f1f6] hover:bg-[rgba(243,238,228,0.08)]"
            >
              ◆ {u.cover}
            </button>
            {chapters.map((c, i) => {
              const tone = c.lane === "attack" ? "#ff6b5e" : c.lane === "defense" ? "#4fd598" : "#e8b931";
              return (
                <button
                  key={c.id}
                  onClick={() => {
                    go(chapterStart(i));
                    setOpen(false);
                  }}
                  className={`block w-full rounded-lg px-3 py-2 text-left text-[14.5px] hover:bg-[rgba(243,238,228,0.08)] ${i === ci ? "bg-[rgba(243,238,228,0.1)]" : ""}`}
                >
                  <span className="mono mr-2 text-[12px] font-bold" style={{ color: tone }}>
                    {c.num}
                  </span>
                  <span className="font-semibold text-[#e9f1f6]">{c.name[lang]}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}
