"use client";
import { useState } from "react";
import { chapters, ui } from "@/data/story";
import { useI18n, type Lang } from "@/lib/i18n";
import { chapterStart } from "./App";
import Logo from "./Logo";

/** masthead like a newspaper: logo + name, chapter, EN/VI, contents; a thin route line shows reading progress */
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
      <header className="rule2 fixed inset-x-0 top-0 z-50 bg-[#fbf8f1]/95 text-[#1a1a1a] backdrop-blur">
        <div className="mx-auto flex h-[52px] max-w-[1500px] items-center justify-between gap-3 px-3 md:h-[62px] md:pl-[4.5vw] md:pr-[3vw]">
          <button onClick={() => jump(-1)} className="flex min-w-0 items-center gap-2.5 text-left">
            <Logo size={30} />
            <span className="serif text-[20px] font-[800] tracking-[-0.02em] md:text-[23px]">NEAR</span>
            {ci >= 0 && (
              <span className="hidden truncate border-l border-[#1a1a1a]/25 pl-3 text-[13px] font-semibold uppercase tracking-[0.1em] text-[#4d4a42] lg:inline">
                {u.chapter} {String(ci + 1).padStart(2, "0")} · {lang === "vi" ? chapters[ci].vi : chapters[ci].en}
              </span>
            )}
          </button>
          <div className="flex shrink-0 items-center gap-2">
            <div className="flex items-center border-[1.5px] border-[#1a1a1a] p-[2px]" role="group" aria-label="Language">
              {(["en", "vi"] as Lang[]).map((l) => (
                <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`px-2.5 py-[3px] text-[12px] font-bold ${lang === l ? "bg-[#1a1a1a] text-[#fbf8f1]" : "text-[#1a1a1a]"}`}>
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <button onClick={() => setOpen(true)} aria-expanded={open} className="bg-[#00ec97] px-3 py-[6px] text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a] tnum">
              {ci >= 0 ? `${String(ci + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}` : u.menu}
            </button>
          </div>
        </div>
        {/* reading progress: the envelope's route */}
        <div className="absolute inset-x-0 -bottom-[5px] h-[3px] bg-transparent">
          <div className="h-full origin-left bg-[#00744c]" style={{ transform: `scaleX(${prog})` }} />
        </div>
      </header>

      {open && (
        <nav className="sheet fixed inset-0 z-[70] overflow-y-auto bg-[#f3ead8] px-5 py-6 text-[#1a1a1a] md:px-[4.5vw] md:py-10" aria-label={u.menu}>
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#5c3f12]">{u.menu}</span>
            <button onClick={() => setOpen(false)} className="bg-[#1a1a1a] px-3 py-1 text-[12px] font-bold uppercase tracking-[0.1em] text-[#fbf8f1]">
              {u.close} ✕
            </button>
          </div>
          <ol className="mt-6 grid gap-x-10 md:mt-10 md:grid-cols-2">
            {[-1, ...chapters.map((_, i) => i)].map((i) => (
              <li key={i} className="border-t border-[#1a1a1a]/15">
                <button onClick={() => jump(i)} className="group flex w-full items-baseline gap-4 py-3 text-left md:py-4">
                  <span className="serif w-10 text-[18px] font-[800] tnum text-[#00744c]">{String(i + 1).padStart(2, "0")}</span>
                  <span className={`serif text-[26px] font-[800] leading-[1.05] tracking-[-0.02em] group-hover:text-[#00744c] md:text-[clamp(28px,2.8vw,44px)] ${i === ci ? "text-[#00744c]" : ""}`}>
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
