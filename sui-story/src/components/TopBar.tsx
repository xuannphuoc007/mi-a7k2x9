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
      {/* reading progress: a thin line of water across the very top */}
      <div className="fixed inset-x-0 top-0 z-[60] h-[4px] bg-[#4da2ff]/15">
        <div className="h-full origin-left bg-[#2f8cf5]" style={{ transform: `scaleX(${prog})` }} />
      </div>
      <header className="fixed inset-x-3 top-[10px] z-50 flex h-[46px] items-center justify-between gap-3 rounded-full bg-white/90 pl-2 pr-2 text-[#011829] shadow-[0_2px_14px_rgba(1,24,41,.08)] ring-1 ring-[#011829]/8 backdrop-blur md:inset-x-[3vw] md:top-[16px] md:h-[56px] md:pl-3">
        <button onClick={() => jump(-1)} className="flex min-w-0 items-center gap-2.5 text-left">
          <Logo size={32} />
          <span className="text-[18px] font-extrabold tracking-[-0.02em] md:text-[20px]">Sui</span>
          {ci >= 0 && (
            <span className="hidden truncate text-[13px] font-semibold uppercase tracking-[0.1em] text-[#1f6fd1] lg:inline">
              {String(ci + 1).padStart(2, "0")} / {String(n).padStart(2, "0")} · {lang === "vi" ? chapters[ci].vi : chapters[ci].en}
            </span>
          )}
        </button>
        <div className="flex shrink-0 items-center gap-2">
          <div className="flex items-center rounded-full bg-[#e4f1ff] p-[3px]" role="group" aria-label="Language">
            {(["en", "vi"] as Lang[]).map((l) => (
              <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`rounded-full px-2.5 py-[3px] text-[12px] font-bold ${lang === l ? "bg-[#2f8cf5] text-white" : "text-[#1f6fd1]"}`}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <button onClick={() => setOpen(true)} aria-expanded={open} className="rounded-full bg-[#011829] px-3 py-[5px] text-[12px] font-bold uppercase tracking-[0.06em] text-white tnum">
            {ci >= 0 ? `${String(ci + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}` : u.menu}
          </button>
        </div>
      </header>

      {open && (
        <nav className="fixed inset-0 z-[70] overflow-y-auto bg-[#e4f1ff] px-5 py-6 text-[#011829] md:px-[4.5vw] md:py-10" aria-label={u.menu}>
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#1f6fd1]">{u.menu}</span>
            <button onClick={() => setOpen(false)} className="rounded-full bg-[#011829] px-3 py-1 text-[12px] font-bold uppercase tracking-[0.1em] text-white">
              {u.close} ✕
            </button>
          </div>
          <ol className="mt-6 grid gap-x-10 md:mt-10 md:grid-cols-2">
            {[-1, ...chapters.map((_, i) => i)].map((i) => (
              <li key={i} className="border-t border-[#011829]/12">
                <button onClick={() => jump(i)} className="group flex w-full items-baseline gap-4 py-3 text-left md:py-4">
                  <span className="w-9 text-[15px] font-extrabold tnum text-[#2f8cf5]">{String(i + 1).padStart(2, "0")}</span>
                  <span className={`text-[26px] font-extrabold leading-[1.05] tracking-[-0.03em] group-hover:text-[#1f6fd1] md:text-[clamp(28px,2.8vw,44px)] ${i === ci ? "text-[#1f6fd1]" : ""}`}>
                    {i < 0 ? u.cover : lang === "vi" ? chapters[i].vi : chapters[i].en}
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
