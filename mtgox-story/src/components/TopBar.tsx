"use client";
import { useState } from "react";
import { chapters, ui, type Hud } from "@/data/story";
import { useI18n, type Lang } from "@/lib/i18n";
import { chapterStart, FLAT } from "./App";
import Logo from "./Logo";

const SCALE = 850; // thousand BTC

/** the two counters that follow you down the page: what the book says vs. what is really in the vault */
function Counters({ hud, lang }: { hud: Hud | null; lang: Lang }) {
  const u = ui[lang];
  const fmt = (n: number) => (n >= 1 ? `${Math.round(n * (n < 100 ? 10 : 1)) / (n < 100 ? 10 : 1)}`.replace(".", lang === "vi" ? "," : ".") + "k" : "≈ 0");
  const bookPct = !hud ? 100 : hud.book === "full" ? 100 : (hud.book / SCALE) * 100;
  const vaultPct = !hud ? 100 : hud.vault === "?" ? (hud.vaultPct ?? 100) : (hud.vault / SCALE) * 100;
  const unknown = !!hud && hud.vault === "?";
  const short = !!hud && (hud.vault === "?" ? (hud.vaultPct ?? 100) < 99 : true);
  const bookText = !hud || hud.book === "full" ? u.full : fmt(hud.book);
  const vaultText = !hud ? "?" : hud.vault === "?" ? u.unknown : fmt(hud.vault);
  return (
    <div className="mx-auto flex h-[30px] max-w-[1500px] items-center gap-2.5 px-3 text-[11.5px] md:h-[36px] md:gap-5 md:pl-[4.5vw] md:pr-[3vw] md:text-[13px]">
      <span className="mono shrink-0 rounded-[4px] bg-white/15 px-1.5 py-[1px] font-semibold tnum text-[#ffd79a]">{hud ? hud.when[lang] : "2010 →"}</span>
      <div className="flex min-w-0 flex-1 items-center gap-1.5 md:gap-2.5">
        <span className="shrink-0 font-semibold text-[#bfe3c6]">{u.book}</span>
        <div className="relative h-[8px] min-w-0 flex-1 overflow-hidden rounded-full bg-white/15 md:h-[10px]">
          <div className="absolute inset-y-0 left-0 rounded-full bg-[#5fb27a] transition-[width] duration-700" style={{ width: `${bookPct}%` }} />
        </div>
        <span className="mono w-[44px] shrink-0 text-right font-semibold tnum md:w-[64px]">{bookText}</span>
      </div>
      <div className="flex min-w-0 flex-1 items-center gap-1.5 md:gap-2.5">
        <span className={`shrink-0 font-semibold ${short ? "text-[#ffb4a3]" : "text-[#ffd79a]"}`}>{u.vault}</span>
        <div className="relative h-[8px] min-w-0 flex-1 overflow-hidden rounded-full bg-white/15 md:h-[10px]">
          <div className={`absolute inset-y-0 left-0 rounded-full transition-[width] duration-700 ${unknown ? "hatch" : ""}`} style={{ width: `${Math.max(1.5, vaultPct)}%`, background: unknown ? undefined : "#f39a1e" }} />
        </div>
        <span className={`mono shrink-0 text-right font-semibold tnum ${unknown ? "hidden whitespace-nowrap md:inline md:w-[124px]" : "w-[44px] md:w-[64px]"}`}>{vaultText}</span>
      </div>
    </div>
  );
}

export default function TopBar({ ci, idx, prog, go }: { ci: number; idx: number; prog: number; go: (i: number) => void }) {
  const { lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const u = ui[lang];
  const n = chapters.length;
  const f = FLAT[idx];
  const hud = f.ci >= 0 ? chapters[f.ci].screens[f.si].hud : null;
  const jump = (c: number) => {
    setOpen(false);
    go(c < 0 ? 0 : chapterStart(c));
  };
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 text-[#2a1e10]">
        <div className="border-b border-[#e6dcc8] bg-[#fffaf0]/95 backdrop-blur">
          <div className="mx-auto flex h-[50px] max-w-[1500px] items-center justify-between gap-3 px-3 md:h-[60px] md:pl-[4.5vw] md:pr-[3vw]">
            <button onClick={() => jump(-1)} className="flex min-w-0 items-center gap-2.5 text-left">
              <Logo className="h-[22px] w-auto md:h-[28px]" />
              <span className="hidden text-[17px] font-[900] tracking-[-0.02em] sm:inline md:text-[19px]">{lang === "vi" ? "Vụ sụp đổ" : "The Collapse"}</span>
              {ci >= 0 && (
                <span className="hidden truncate border-l border-[#2a1e10]/20 pl-3 text-[14px] font-semibold text-[#5e4a30] lg:inline">
                  {u.chapter} {String(ci + 1).padStart(2, "0")} · {lang === "vi" ? chapters[ci].vi : chapters[ci].en}
                </span>
              )}
            </button>
            <div className="flex shrink-0 items-center gap-2">
              <div className="flex items-center rounded-[6px] border-[1.5px] border-[#2a1e10] p-[2px]" role="group" aria-label="Language">
                {(["en", "vi"] as Lang[]).map((l) => (
                  <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`rounded-[4px] px-2.5 py-[3px] text-[12px] font-bold ${lang === l ? "bg-[#2a1e10] text-white" : "text-[#2a1e10]"}`}>
                    {l.toUpperCase()}
                  </button>
                ))}
              </div>
              <button onClick={() => setOpen(true)} aria-expanded={open} className="mono rounded-[6px] bg-[#9a4f00] px-3 py-[6px] text-[12.5px] font-semibold text-white tnum">
                {ci >= 0 ? `${String(ci + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}` : u.menu}
              </button>
            </div>
          </div>
        </div>
        {/* book vs vault */}
        <div className="relative bg-[#2f3236] text-white">
          <Counters hud={hud} lang={lang} />
          <div className="absolute inset-x-0 bottom-0 h-[3px]">
            <div className="h-full origin-left bg-[#f39a1e]" style={{ transform: `scaleX(${prog})` }} />
          </div>
        </div>
      </header>

      {open && (
        <nav className="ruled fixed inset-0 z-[70] overflow-y-auto bg-[#fbf6ec] px-4 py-5 text-[#2a1e10] md:px-[4.5vw] md:py-10" aria-label={u.menu}>
          <div className="mx-auto max-w-[900px]">
            <div className="flex items-center justify-between">
              <span className="mono text-[14px] font-semibold uppercase tracking-[0.12em] text-[#9a4f00]">{u.menu}</span>
              <button onClick={() => setOpen(false)} className="rounded-[6px] bg-[#2a1e10] px-3.5 py-1.5 text-[13px] font-bold text-white">
                {u.close} ✕
              </button>
            </div>
            <ol className="mt-5 overflow-hidden rounded-[12px] border-2 border-[#2a1e10] bg-[#fffaf0] md:mt-8">
              {[-1, ...chapters.map((_, i) => i)].map((i) => {
                const here = i === ci;
                return (
                  <li key={i} className="border-b border-[#e6dcc8] last:border-b-0">
                    <button onClick={() => jump(i)} className={`flex w-full items-center gap-3.5 px-4 py-3 text-left hover:bg-[#f3ead7] md:px-6 md:py-4 ${here ? "bg-[#f3ead7]" : ""}`}>
                      <span className={`mono grid h-[40px] w-[48px] shrink-0 place-items-center rounded-[6px] text-[15px] font-bold tnum text-white md:h-[46px] md:w-[56px] md:text-[17px] ${i < 0 ? "bg-[#f39a1e]" : here ? "bg-[#a8301c]" : "bg-[#3d4147]"}`}>
                        {i < 0 ? "★" : String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[18px] font-[800] leading-tight md:text-[22px]">{i < 0 ? u.cover : lang === "vi" ? chapters[i].vi : chapters[i].en}</span>
                        <span className="block truncate text-[13.5px] text-[#5e4a30] md:text-[15px]">{i < 0 ? (lang === "vi" ? "Sổ ghi vẫn đầy. Két đã trống." : "The book said full. The vault was empty.") : lang === "vi" ? chapters[i].screens[0].vi.head : chapters[i].screens[0].en.head}</span>
                      </span>
                      {here && <span className="mono rounded-[4px] bg-[#a8301c] px-2 py-[1px] text-[11px] font-bold text-white">●</span>}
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
