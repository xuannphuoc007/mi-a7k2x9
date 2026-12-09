"use client";
import { useState } from "react";
import { chapters, ui } from "@/data/story";
import { useI18n, type Lang } from "@/lib/i18n";
import { chapterStart } from "./App";
import Logo from "./Logo";

export default function TopBar({ ci, prog, go }: { ci: number; prog: number; go: (i: number) => void }) {
  const { lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const u = ui[lang];
  const n = chapters.length;
  const jump = (c: number) => {
    setOpen(false);
    go(c < 0 ? 0 : chapterStart(c));
  };
  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[60] h-[3px] bg-[#072723]/10">
        <div className="h-full origin-left bg-[#072723]" style={{ transform: `scaleX(${prog})` }} />
      </div>
      <header className={`fixed inset-x-0 top-[3px] z-50 flex h-[52px] transition-colors ${prog >= 1 ? "bg-[#f3ebdd]/95 shadow-[0_1px_0_rgba(7,39,35,.12)]" : ""} items-center justify-between gap-3 px-5 text-[#072723] md:h-[68px] md:px-[4.5vw]`}>
        <button onClick={() => jump(-1)} className="flex min-w-0 items-center gap-2.5 text-left">
          <Logo size={30} color="#072723" />
          <span className="text-[17px] font-black tracking-[-0.02em] md:text-[19px]">Hyperliquid</span>
          {ci >= 0 && (
            <span className="hidden truncate text-[13px] font-bold uppercase tracking-[0.12em] lg:inline">
              · {String(ci + 1).padStart(2, "0")} / {String(n).padStart(2, "0")} {lang === "vi" ? chapters[ci].vi : chapters[ci].en}
            </span>
          )}
        </button>
        <div className="flex shrink-0 items-center gap-2 md:gap-3">
          <div className="flex items-center rounded-full border-2 border-[#072723] bg-[#fbf8f1]/70 p-[2px]" role="group" aria-label="Language">
            {(["en", "vi"] as Lang[]).map((l) => (
              <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`rounded-full px-2.5 py-0.5 text-[12px] font-black ${lang === l ? "bg-[#072723] text-[#97fce4]" : ""}`}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <button onClick={() => setOpen(true)} aria-expanded={open} className="rounded-full border-2 border-[#072723] bg-[#fbf8f1]/70 px-3 py-[3px] text-[12px] font-black uppercase tracking-[0.08em] tnum">
            {ci >= 0 ? `${String(ci + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}` : u.menu}
          </button>
        </div>
      </header>

      {open && (
        <nav className="fixed inset-0 z-[70] overflow-y-auto bg-[#fbf8f1] px-5 py-6 text-[#072723] md:px-[4.5vw] md:py-10" aria-label={u.menu}>
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-bold uppercase tracking-[0.16em]">{u.menu}</span>
            <button onClick={() => setOpen(false)} className="rounded-full border-2 border-[#072723] px-3 py-1 text-[12px] font-black uppercase tracking-[0.1em]">
              {u.close} ✕
            </button>
          </div>
          <ol className="mt-6 md:mt-10">
            <li className="border-t border-[#072723]/15">
              <button onClick={() => jump(-1)} className="group flex w-full items-baseline gap-4 py-3 text-left md:py-4">
                <span className="w-10 text-[15px] font-black">00</span>
                <span className="text-[28px] font-black leading-none tracking-[-0.03em] group-hover:text-[#1f9d6b] md:text-[clamp(32px,4vw,60px)]">{u.cover}</span>
              </button>
            </li>
            {chapters.map((c, i) => (
              <li key={i} className="border-t border-[#072723]/15">
                <button onClick={() => jump(i)} className="group flex w-full items-baseline gap-4 py-3 text-left md:py-4">
                  <span className="w-10 text-[15px] font-black tnum">{String(i + 1).padStart(2, "0")}</span>
                  <span className={`text-[28px] font-black leading-none tracking-[-0.03em] group-hover:text-[#1f9d6b] md:text-[clamp(32px,4vw,60px)] ${i === ci ? "underline decoration-[#97fce4] decoration-[8px] underline-offset-[6px]" : ""}`}>
                    {lang === "vi" ? c.vi : c.en}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
      )}
    </>
  );
}
