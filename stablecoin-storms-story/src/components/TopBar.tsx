"use client";
import { useState } from "react";
import { chapters, ui } from "@/data/story";
import { useI18n, type Lang } from "@/lib/i18n";
import { asset } from "@/lib/asset";
import { chapterStart } from "./App";
import { TOP_H } from "@/lib/layout";

const nn = (n: number) => String(n).padStart(2, "0");

/** broadcast bar on top + the contents, laid out as a TV schedule */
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
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#081638]/95 text-white backdrop-blur" style={{ height: TOP_H }}>
        <div className="flex h-full items-center justify-between gap-3 px-3 md:px-5">
          <button onClick={() => jump(-1)} className="flex min-w-0 items-center gap-2.5 text-left">
            <span className="blink cond shrink-0 rounded-[4px] bg-[#ff3b30] px-2 py-[3px] text-[11.5px] font-black tracking-[0.08em]">{u.live}</span>
            <span className="cond shrink-0 text-[16px] font-black tracking-[0.02em] md:text-[18px]">
              <span className="hidden min-[420px]:inline">{u.channel.replace(/24H$/, "")}</span>
              <span className="text-[#ffd54a]">24H</span>
            </span>
            {ci >= 0 && (
              <span className="cond hidden truncate border-l border-white/20 pl-3 text-[15px] font-bold text-[#c9d6f5] lg:inline">
                {u.bulletin} {nn(ci + 1)}/{nn(chapters.length)} · {chapters[ci].title[lang]}
              </span>
            )}
            {ci >= 0 && <span className="mono hidden text-[12.5px] font-bold text-[#c9d6f5] sm:inline lg:hidden">{nn(ci + 1)}/{nn(chapters.length)}</span>}
          </button>
          <div className="flex shrink-0 items-center gap-2">
            <div className="flex items-center rounded-[5px] border border-white/25 p-[2px]" role="group" aria-label="Language">
              {(["en", "vi"] as Lang[]).map((l) => (
                <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`rounded-[3px] px-2.5 py-[2px] text-[12px] font-bold ${lang === l ? "bg-white text-[#0b1d4d]" : "text-[#c9d6f5]"}`}>
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <button onClick={() => setOpen(true)} aria-expanded={open} className="rounded-[5px] bg-[#ffd54a] px-3 py-[4px] text-[12.5px] font-bold text-[#0b1d4d]">
              {u.menu}
            </button>
          </div>
        </div>
        <div className="absolute -bottom-px left-0 h-[3px] bg-[#ffd54a]" style={{ width: `${prog * 100}%` }} />
      </header>

      {open && (
        <nav className="fixed inset-0 z-[70] overflow-y-auto bg-[#020818]/80 px-4 py-6 md:py-12" aria-label={u.menu} onClick={() => setOpen(false)}>
          <div className="mx-auto max-w-[760px] overflow-hidden rounded-[14px] bg-white text-[#0b1d4d] shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between bg-[#0b1d4d] px-4 py-3 text-white md:px-6">
              <span className="cond text-[16px] font-black uppercase tracking-[0.1em]">
                {lang === "vi" ? "Lịch phát sóng" : "Schedule"} · <span className="text-[#ffd54a]">{u.channel}</span>
              </span>
              <button onClick={() => setOpen(false)} className="rounded-[5px] bg-white px-3 py-1 text-[13px] font-bold text-[#0b1d4d]">
                {u.close} ✕
              </button>
            </div>
            <ol className="m-0 list-none p-0">
              {[-1, ...chapters.map((_, i) => i)].map((i) => {
                const here = i === ci;
                const who = i < 0 ? "both" : chapters[i].who;
                return (
                  <li key={i}>
                    <button onClick={() => jump(i)} className={`grid w-full grid-cols-[52px_1fr_auto] items-center gap-3 border-b border-[#e3e8f2] px-4 py-3 text-left hover:bg-[#f2f5fb] md:px-6 ${here ? "bg-[#fff6d6]" : ""}`}>
                      <span className="cond text-[24px] font-black text-[#ff3b30] md:text-[28px]">{i < 0 ? "00" : nn(i + 1)}</span>
                      <span className="min-w-0">
                        <span className="mono block text-[12px] font-bold uppercase tracking-[0.06em] text-[#56658a]">{i < 0 ? "2014 – 2026" : chapters[i].date[lang]}</span>
                        <span className="block text-[17px] font-extrabold leading-tight md:text-[20px]">{i < 0 ? u.cover : chapters[i].title[lang]}</span>
                      </span>
                      <span className="flex -space-x-1.5">
                        {(who === "both" ? ["usdt", "usdc"] : [who]).map((l) => (
                          <img key={l} src={asset(`/${l}.png`)} alt="" className="h-[22px] w-[22px] rounded-full ring-2 ring-white" />
                        ))}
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
