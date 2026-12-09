"use client";
import { useState } from "react";
import { chapters, ui } from "@/data/story";
import { useI18n, type Lang } from "@/lib/i18n";
import { chapterStart } from "./App";
import Logo, { Ticks } from "./Logo";

/** a white app bar like a chat app's: logo + name, chapter, EN/VI, contents; a thin blue line shows reading progress */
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
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#cfe0ee] bg-white/95 text-[#0f1b2a] backdrop-blur">
        <div className="mx-auto flex h-[50px] max-w-[1500px] items-center justify-between gap-3 px-3 md:h-[60px] md:pl-[4.5vw] md:pr-[3vw]">
          <button onClick={() => jump(-1)} className="flex min-w-0 items-center gap-2.5 text-left">
            <Logo size={30} />
            <span className="text-[19px] font-[900] tracking-[-0.03em] md:text-[22px]">TON · Gram</span>
            {ci >= 0 && (
              <span className="hidden truncate border-l border-[#0f1b2a]/20 pl-3 text-[14px] font-semibold text-[#3d5568] lg:inline">
                {u.chapter} {String(ci + 1).padStart(2, "0")} · {lang === "vi" ? chapters[ci].vi : chapters[ci].en}
              </span>
            )}
          </button>
          <div className="flex shrink-0 items-center gap-2">
            <div className="pill flex items-center border-[1.5px] border-[#0f1b2a] p-[2px]" role="group" aria-label="Language">
              {(["en", "vi"] as Lang[]).map((l) => (
                <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`pill px-2.5 py-[3px] text-[12px] font-bold ${lang === l ? "bg-[#0f1b2a] text-white" : "text-[#0f1b2a]"}`}>
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <button onClick={() => setOpen(true)} aria-expanded={open} className="pill bg-[#0070b8] px-3.5 py-[6px] text-[12.5px] font-bold text-white tnum">
              {ci >= 0 ? `${String(ci + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}` : u.menu}
            </button>
          </div>
        </div>
        <div className="absolute inset-x-0 -bottom-px h-[3px]">
          <div className="h-full origin-left bg-[#0088cc]" style={{ transform: `scaleX(${prog})` }} />
        </div>
      </header>

      {open && (
        <nav className="wall fixed inset-0 z-[70] overflow-y-auto bg-[#eaf3fa] px-4 py-5 text-[#0f1b2a] md:px-[4.5vw] md:py-10" aria-label={u.menu}>
          <div className="mx-auto max-w-[900px]">
            <div className="flex items-center justify-between">
              <span className="text-[14px] font-bold uppercase tracking-[0.14em] text-[#0068a8]">{u.menu}</span>
              <button onClick={() => setOpen(false)} className="pill bg-[#0f1b2a] px-3.5 py-1.5 text-[13px] font-bold text-white">
                {u.close} ✕
              </button>
            </div>
            {/* contents as a chat list */}
            <ol className="mt-5 overflow-hidden rounded-[22px] bg-white md:mt-8">
              {[-1, ...chapters.map((_, i) => i)].map((i) => {
                const here = i === ci;
                const passed = i < ci;
                return (
                  <li key={i} className="border-b border-[#e3edf6] last:border-b-0">
                    <button onClick={() => jump(i)} className={`flex w-full items-center gap-3.5 px-4 py-3 text-left hover:bg-[#f2f8fc] md:px-6 md:py-4 ${here ? "bg-[#e6f2fb]" : ""}`}>
                      <span className={`grid h-[42px] w-[42px] shrink-0 place-items-center rounded-full text-[15px] font-[900] tnum text-white md:h-[50px] md:w-[50px] md:text-[17px] ${i < 0 ? "bg-[#0088cc]" : "bg-[#0070b8]"}`}>
                        {i < 0 ? "★" : String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[18px] font-[800] leading-tight md:text-[22px]">{i < 0 ? u.cover : lang === "vi" ? chapters[i].vi : chapters[i].en}</span>
                        <span className="block truncate text-[13.5px] text-[#3d5568] md:text-[15px]">{i < 0 ? (lang === "vi" ? "Tiền đi bằng tin nhắn" : "Money that travels by message") : (lang === "vi" ? chapters[i].screens[0].vi.head : chapters[i].screens[0].en.head)}</span>
                      </span>
                      {passed && <Ticks k={1} color="#0088cc" w={22} />}
                      {here && <span className="pill bg-[#0088cc] px-2 py-[1px] text-[11px] font-bold text-white">●</span>}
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
