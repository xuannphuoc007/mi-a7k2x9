"use client";
import { useState } from "react";
import { chapters, ui } from "@/data/story";
import { useI18n, type Lang } from "@/lib/i18n";
import { asset } from "@/lib/asset";
import { chapterStart } from "./App";

const nn = (n: number) => String(n).padStart(2, "0");

/** top bar + the contents, laid out as the index of a case file: one folder per chapter */
export default function TopBar({ ci, go, prog }: { ci: number; go: (i: number) => void; prog: number }) {
  const { lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const u = ui[lang];
  const jump = (c: number) => {
    setOpen(false);
    go(c < 0 ? 0 : chapterStart(c));
  };
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#33291f] bg-[#0d0b09]/95 text-[#f4ecdd] backdrop-blur">
        <div className="flex h-[49px] items-center justify-between gap-3 px-3 md:h-[51px] md:px-5">
          <button onClick={() => jump(-1)} className="flex min-w-0 items-center gap-3 text-left">
            <img src={asset("/binance-mark.png")} alt="Binance" className="h-[24px] w-[24px] md:h-[26px] md:w-[26px]" />
            <span className="hidden text-[15px] font-bold sm:inline">{lang === "vi" ? "Phi vụ trong bóng tối" : "The Heist in the Dark"}</span>
            {ci >= 0 && (
              <span className="mono hidden truncate border-l border-[#f4ecdd]/20 pl-3 text-[13.5px] font-semibold text-[#b3a48c] lg:inline">
                {u.file} {nn(ci + 1)} / {nn(chapters.length)} · {lang === "vi" ? chapters[ci].vi : chapters[ci].en}
              </span>
            )}
            {ci >= 0 && <span className="mono text-[13px] font-semibold text-[#b3a48c] lg:hidden">{nn(ci + 1)}/{nn(chapters.length)}</span>}
          </button>
          <div className="flex shrink-0 items-center gap-2">
            <div className="flex items-center rounded-[4px] border border-[#3d3127] p-[2px]" role="group" aria-label="Language">
              {(["en", "vi"] as Lang[]).map((l) => (
                <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`rounded-[2px] px-2.5 py-[2px] text-[12px] font-bold ${lang === l ? "bg-[#f4ecdd] text-[#0d0b09]" : "text-[#b3a48c]"}`}>
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <button onClick={() => setOpen(true)} aria-expanded={open} className="rounded-[4px] bg-[#ff4545] px-3 py-[4px] text-[12.5px] font-bold text-[#0d0b09]">
              {u.menu}
            </button>
          </div>
        </div>
        <div className="absolute -bottom-px left-0 h-[2px] bg-[#ff4545] shadow-[0_0_10px_#ff4545]" style={{ width: `${prog * 100}%` }} />
      </header>

      {open && (
        <nav className="fixed inset-0 z-[70] overflow-y-auto bg-[#010204]/80 px-4 py-6 md:py-12" aria-label={u.menu} onClick={() => setOpen(false)}>
          <div className="mx-auto max-w-[760px] overflow-hidden rounded-[8px] border border-[#3d3127] bg-[#14100d] text-[#f4ecdd]" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-[#3d3127] px-4 py-3 md:px-6">
              <span className="mono text-[13.5px] font-semibold uppercase tracking-[0.16em] text-[#ff4545]">Binance · {u.menu}</span>
              <button onClick={() => setOpen(false)} className="rounded-[4px] bg-[#f4ecdd] px-3 py-1 text-[13px] font-bold text-[#0d0b09]">
                {u.close} ✕
              </button>
            </div>
            <ol className="px-2 py-2 md:px-4">
              {[-1, ...chapters.map((_, i) => i)].map((i) => {
                const here = i === ci;
                return (
                  <li key={i}>
                    <button onClick={() => jump(i)} className={`grid w-full grid-cols-[52px_1fr_auto] items-baseline gap-3 border-b border-dashed border-[#f4ecdd]/10 px-2 py-3 text-left hover:bg-white/5 ${here ? "text-[#f0b90b]" : ""}`}>
                      <span className="mono text-[18px] font-semibold md:text-[22px]">{i < 0 ? "00" : nn(i + 1)}</span>
                      <span className="min-w-0">
                        <span className="mono block text-[12.5px] uppercase tracking-[0.1em] text-[#e3b25a]">{i < 0 ? (lang === "vi" ? "29–30/10/2026" : "29–30 Oct 2026") : `${chapters[i].date[lang]} · ${chapters[i].room[lang]}`}</span>
                        <span className="block text-[18px] font-bold leading-tight md:text-[21px]">{i < 0 ? u.cover : lang === "vi" ? chapters[i].vi : chapters[i].en}</span>
                      </span>
                      <span className="mono text-[13px] text-[#ff4545]">{here ? "●" : ""}</span>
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
