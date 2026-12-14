"use client";
import { useState } from "react";
import { chapters, ui } from "@/data/story";
import { useI18n, type Lang } from "@/lib/i18n";
import { chapterStart } from "./App";
import Logo from "./Logo";

/** top bar + the building directory (the table of contents, laid out like the board in a lobby) */
export default function TopBar({ ci, go }: { ci: number; go: (i: number) => void }) {
  const { lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const u = ui[lang];
  const jump = (c: number) => {
    setOpen(false);
    go(c < 0 ? 0 : chapterStart(c));
  };
  const dir = lang === "vi" ? "Bảng chỉ dẫn" : "Directory";
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b-[3px] border-[#0b2a33] bg-white text-[#0b2a33]">
        <div className="flex h-[45px] items-center justify-between gap-3 px-3 md:h-[49px] md:px-4">
          <button onClick={() => jump(-1)} className="flex min-w-0 items-center gap-3 text-left">
            <Logo className="h-[20px] md:h-[24px]" />
            <span className="hidden text-[15px] font-[800] text-[#03708a] sm:inline">{lang === "vi" ? "Cửa sau" : "The back door"}</span>
            {ci >= 0 && (
              <span className="hidden truncate border-l-2 border-[#0b2a33]/20 pl-3 text-[14px] font-semibold text-[#3d4856] lg:inline">
                {chapters[ci].code} · {lang === "vi" ? chapters[ci].vi : chapters[ci].en}
              </span>
            )}
          </button>
          <div className="flex shrink-0 items-center gap-2">
            <div className="flex items-center rounded-[4px] border-2 border-[#0b2a33] p-[2px]" role="group" aria-label="Language">
              {(["en", "vi"] as Lang[]).map((l) => (
                <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`rounded-[2px] px-2.5 py-[2px] text-[12px] font-bold ${lang === l ? "bg-[#0b2a33] text-white" : ""}`}>
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <button onClick={() => setOpen(true)} aria-expanded={open} className="rounded-[4px] border-2 border-[#0b2a33] bg-[#5fcade] px-3 py-[3px] text-[12.5px] font-bold">
              {dir}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <nav className="fixed inset-0 z-[70] overflow-y-auto bg-[#0b2a33]/70 px-4 py-6 backdrop-blur-sm md:py-12" aria-label={u.menu} onClick={() => setOpen(false)}>
          <div className="mx-auto max-w-[760px] rounded-[8px] border-[6px] border-[#3a2a17] bg-[#1d1a17] p-4 text-[#f3ead8] md:p-7" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-[#f3ead8]/20 pb-3">
              <span className="mono text-[14px] font-semibold uppercase tracking-[0.16em]">FTX · {dir}</span>
              <button onClick={() => setOpen(false)} className="rounded-[3px] bg-[#f3ead8] px-3 py-1 text-[13px] font-bold text-[#1d1a17]">
                {u.close} ✕
              </button>
            </div>
            <ol className="mt-2">
              {[-1, ...chapters.map((_, i) => i)].map((i) => {
                const here = i === ci;
                const code = i < 0 ? "R" : chapters[i].code;
                return (
                  <li key={i}>
                    <button onClick={() => jump(i)} className={`flex w-full items-baseline gap-4 border-b border-dashed border-[#f3ead8]/15 px-1 py-2.5 text-left hover:bg-white/5 md:py-3 ${here ? "text-[#5fcade]" : ""}`}>
                      <span className="mono w-[42px] shrink-0 text-[20px] font-semibold md:text-[24px]">{code}</span>
                      <span className="min-w-0 flex-1">
                        <span className="mono block text-[12px] uppercase tracking-[0.12em] opacity-70">{i < 0 ? (lang === "vi" ? "Nóc nhà" : "Roof") : lang === "vi" ? chapters[i].room.vi : chapters[i].room.en}</span>
                        <span className="block text-[18px] font-[800] leading-tight md:text-[21px]">{i < 0 ? u.cover : lang === "vi" ? chapters[i].vi : chapters[i].en}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </nav>
      )}
    </>
  );
}
