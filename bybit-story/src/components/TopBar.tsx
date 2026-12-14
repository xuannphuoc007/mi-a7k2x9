"use client";
import { useState } from "react";
import { chapters, ui } from "@/data/story";
import { useI18n, type Lang } from "@/lib/i18n";
import { asset } from "@/lib/asset";
import { chapterStart } from "./App";

const nn = (n: number) => String(n).padStart(2, "0");

/** top bar + the contents, laid out like a signing log: one signed line per chapter */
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
      <header className="fixed inset-x-0 top-0 z-50 border-b-[3px] border-[#17181e] bg-[#fff9ec] text-[#17181e]">
        <div className="flex h-[47px] items-center justify-between gap-3 px-3 md:h-[49px] md:px-5">
          <button onClick={() => jump(-1)} className="flex min-w-0 items-center gap-3 text-left">
            <img src={asset("/bybit-logo.png")} alt="Bybit" className="h-[18px] w-auto md:h-[21px]" />
            <span className="hidden text-[15px] font-bold sm:inline">{lang === "vi" ? "Màn hình nói dối" : "The lying screen"}</span>
            {ci >= 0 && (
              <span className="mono hidden truncate border-l-2 border-[#17181e]/20 pl-3 text-[13.5px] font-semibold text-[#6b6455] lg:inline">
                {nn(ci + 1)} / {nn(chapters.length)} · {lang === "vi" ? chapters[ci].vi : chapters[ci].en}
              </span>
            )}
            {ci >= 0 && <span className="mono text-[12.5px] font-semibold text-[#6b6455] lg:hidden">{nn(ci + 1)}/{nn(chapters.length)}</span>}
          </button>
          <div className="flex shrink-0 items-center gap-2">
            <div className="flex items-center rounded-[4px] border-2 border-[#17181e] p-[2px]" role="group" aria-label="Language">
              {(["en", "vi"] as Lang[]).map((l) => (
                <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`rounded-[2px] px-2.5 py-[2px] text-[12px] font-bold ${lang === l ? "bg-[#17181e] text-[#fff9ec]" : ""}`}>
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <button onClick={() => setOpen(true)} aria-expanded={open} className="rounded-[4px] border-2 border-[#17181e] bg-[#f7a600] px-3 py-[3px] text-[12.5px] font-bold">
              {u.menu}
            </button>
          </div>
        </div>
        <div className="absolute -bottom-[3px] left-0 h-[3px] bg-[#f7a600]" style={{ width: `${prog * 100}%` }} />
      </header>

      {open && (
        <nav className="fixed inset-0 z-[70] overflow-y-auto bg-[#17181e]/70 px-4 py-6 md:py-12" aria-label={u.menu} onClick={() => setOpen(false)}>
          <div className="mx-auto max-w-[760px] overflow-hidden rounded-[10px] border-[3px] border-[#f7a600] bg-[#17181e] text-[#f4ebd6]" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-[#f7a600]/40 px-4 py-3 md:px-6">
              <span className="mono text-[13.5px] font-semibold uppercase tracking-[0.16em] text-[#f7a600]">Bybit · {u.menu}</span>
              <button onClick={() => setOpen(false)} className="rounded-[4px] bg-[#f4ebd6] px-3 py-1 text-[13px] font-bold text-[#17181e]">
                {u.close} ✕
              </button>
            </div>
            <ol className="px-2 py-2 md:px-4">
              {[-1, ...chapters.map((_, i) => i)].map((i) => {
                const here = i === ci;
                return (
                  <li key={i}>
                    <button onClick={() => jump(i)} className={`grid w-full grid-cols-[52px_1fr_auto] items-baseline gap-3 border-b border-dashed border-[#f4ebd6]/15 px-2 py-3 text-left hover:bg-white/5 ${here ? "text-[#f7a600]" : ""}`}>
                      <span className="mono text-[18px] font-semibold md:text-[22px]">{i < 0 ? "00" : nn(i + 1)}</span>
                      <span className="min-w-0">
                        <span className="mono block text-[12px] uppercase tracking-[0.12em] text-[#a79e8b]">{i < 0 ? "21/2/2025" : chapters[i].date[lang]}</span>
                        <span className="block text-[18px] font-bold leading-tight md:text-[21px]">{i < 0 ? u.cover : lang === "vi" ? chapters[i].vi : chapters[i].en}</span>
                      </span>
                      <span className="mono text-[13px] text-[#4cc38a]">{here ? "●" : "✓"}</span>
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
