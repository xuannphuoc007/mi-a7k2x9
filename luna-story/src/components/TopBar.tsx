"use client";
import { useState } from "react";
import { chapters, ui, type Hud } from "@/data/story";
import { useI18n, fmtNum, type Lang } from "@/lib/i18n";
import { chapterStart, FLAT } from "./App";
import Logo from "./Logo";

/** LUNA supply in millions → readable text */
function supplyText(m: number, lang: Lang) {
  if (m >= 1e6) return lang === "vi" ? `${fmtNum(m / 1e3, 0, lang)} tỷ` : `${fmtNum(m / 1e6, 1, lang)}T`;
  if (m >= 1e3) return lang === "vi" ? `${fmtNum(m / 1e3, 1, lang)} tỷ` : `${fmtNum(m / 1e3, 1, lang)}B`;
  return lang === "vi" ? `${fmtNum(m, 0, lang)} tr` : `${fmtNum(m, 0, lang)}M`;
}

/** follows you down the page: is UST still worth $1, and how many LUNA have been printed (log scale, 100M → 10T) */
function Strip({ hud, lang }: { hud: Hud; lang: Lang }) {
  const u = ui[lang];
  const ust = hud.ust;
  const off = ust !== null && ust < 0.97;
  const lunaPct = hud.luna === null ? 0 : Math.min(100, Math.max(2, ((Math.log10(hud.luna) - 2) / 5) * 100));
  const ustText = ust === null ? u.none : lang === "vi" ? `${fmtNum(ust, ust < 0.01 ? 3 : ust < 0.1 ? 2 : 2, lang)} $` : `$${fmtNum(ust, ust < 0.01 ? 3 : ust < 0.1 ? 2 : 2, lang)}`;
  return (
    <div className="mx-auto flex h-[30px] max-w-[1500px] items-center gap-2.5 px-3 text-[11.5px] md:h-[36px] md:gap-5 md:pl-[4.5vw] md:pr-[3vw] md:text-[13px]">
      <span className="mono shrink-0 rounded-full bg-[#FFD83D] px-2 py-[1px] font-semibold tnum text-[#172852]">{hud.when[lang]}</span>
      <div className="flex min-w-0 flex-1 items-center gap-1.5 md:gap-2.5">
        <span className={`shrink-0 font-semibold ${off ? "text-[#ffb4a3]" : "text-[#b9cffd]"}`}><span className="md:hidden">UST</span><span className="hidden md:inline">{u.ust}</span></span>
        <div className="relative h-[8px] min-w-0 flex-1 overflow-hidden rounded-full bg-white/15 md:h-[10px]">
          <div className="absolute inset-y-0 left-0 rounded-full transition-[width] duration-700" style={{ width: `${ust === null ? 0 : Math.max(2, ust * 100)}%`, background: off ? "#ff7a5c" : "#5493F7" }} />
        </div>
        <span className="mono w-[50px] shrink-0 whitespace-nowrap text-right font-semibold tnum md:w-[62px]">{ustText}</span>
      </div>
      <div className="flex min-w-0 flex-1 items-center gap-1.5 md:gap-2.5">
        <span className={`shrink-0 font-semibold ${lunaPct > 60 ? "text-[#ffb4a3]" : "text-[#ffe680]"}`}><span className="md:hidden">LUNA</span><span className="hidden md:inline">{u.luna}</span></span>
        <div className="relative h-[8px] min-w-0 flex-1 overflow-hidden rounded-full bg-white/15 md:h-[10px]">
          <div className="absolute inset-y-0 left-0 rounded-full transition-[width] duration-700" style={{ width: `${lunaPct}%`, background: lunaPct > 60 ? "#ff7a5c" : "#FFD83D" }} />
        </div>
        <span className="mono w-[62px] shrink-0 whitespace-nowrap text-right font-semibold tnum md:w-[76px]">{hud.luna === null ? u.none : supplyText(hud.luna, lang)}</span>
      </div>
    </div>
  );
}

const COVER_HUD: Hud = { when: { vi: "4/2022", en: "Apr 2022" }, ust: 1, luna: 350 };

export default function TopBar({ ci, idx, prog, go }: { ci: number; idx: number; prog: number; go: (i: number) => void }) {
  const { lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const u = ui[lang];
  const n = chapters.length;
  const f = FLAT[idx];
  const hud = f.ci >= 0 ? chapters[f.ci].screens[f.si].hud : COVER_HUD;
  const jump = (c: number) => {
    setOpen(false);
    go(c < 0 ? 0 : chapterStart(c));
  };
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 text-[#172852]">
        <div className="border-b-[2.5px] border-[#172852] bg-[#fffdf6]/95 backdrop-blur">
          <div className="mx-auto flex h-[50px] max-w-[1500px] items-center justify-between gap-3 px-3 md:h-[60px] md:pl-[4.5vw] md:pr-[3vw]">
            <button onClick={() => jump(-1)} className="flex min-w-0 items-center gap-2.5 text-left">
              <Logo className="h-[26px] md:h-[32px]" />
              <span className="text-[16px] font-[900] tracking-[-0.02em] md:text-[19px]">Terra / Luna</span>
              {ci >= 0 && (
                <span className="hidden truncate border-l-2 border-[#172852]/20 pl-3 text-[14px] font-semibold text-[#4d5876] lg:inline">
                  {u.chapter} {String(ci + 1).padStart(2, "0")} · {lang === "vi" ? chapters[ci].vi : chapters[ci].en}
                </span>
              )}
            </button>
            <div className="flex shrink-0 items-center gap-2">
              <div className="flex items-center rounded-full border-[2px] border-[#172852] p-[2px]" role="group" aria-label="Language">
                {(["en", "vi"] as Lang[]).map((l) => (
                  <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`rounded-full px-2.5 py-[3px] text-[12px] font-bold ${lang === l ? "bg-[#172852] text-white" : "text-[#172852]"}`}>
                    {l.toUpperCase()}
                  </button>
                ))}
              </div>
              <button onClick={() => setOpen(true)} aria-expanded={open} className="mono rounded-full border-[2px] border-[#172852] bg-[#FFD83D] px-3 py-[4px] text-[12.5px] font-semibold text-[#172852] tnum">
                {ci >= 0 ? `${String(ci + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}` : u.menu}
              </button>
            </div>
          </div>
        </div>
        <div className="relative bg-[#172852] text-white">
          <Strip hud={hud} lang={lang} />
          <div className="absolute inset-x-0 bottom-0 h-[3px]">
            <div className="h-full origin-left bg-[#FFD83D]" style={{ transform: `scaleX(${prog})` }} />
          </div>
        </div>
      </header>

      {open && (
        <nav className="dots fixed inset-0 z-[70] overflow-y-auto bg-[#fbf5ea] px-4 py-5 text-[#172852] md:px-[4.5vw] md:py-10" aria-label={u.menu}>
          <div className="mx-auto max-w-[900px]">
            <div className="flex items-center justify-between">
              <span className="mono text-[14px] font-semibold uppercase tracking-[0.12em] text-[#a8420a]">{u.menu}</span>
              <button onClick={() => setOpen(false)} className="rounded-full bg-[#172852] px-3.5 py-1.5 text-[13px] font-bold text-white">
                {u.close} ✕
              </button>
            </div>
            <ol className="card mt-5 overflow-hidden bg-white md:mt-8">
              {[-1, ...chapters.map((_, i) => i)].map((i) => {
                const here = i === ci;
                return (
                  <li key={i} className="border-b-2 border-[#172852]/10 last:border-b-0">
                    <button onClick={() => jump(i)} className={`flex w-full items-center gap-3.5 px-4 py-3 text-left hover:bg-[#fff3c4] md:px-6 md:py-4 ${here ? "bg-[#fff3c4]" : ""}`}>
                      <span className={`mono grid h-[42px] w-[42px] shrink-0 place-items-center rounded-full border-[2.5px] border-[#172852] text-[15px] font-bold tnum md:h-[48px] md:w-[48px] md:text-[17px] ${i < 0 ? "bg-[#5493F7] text-white" : here ? "bg-[#FFD83D] text-[#172852]" : "bg-white text-[#172852]"}`}>
                        {i < 0 ? "★" : i + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[18px] font-[800] leading-tight md:text-[22px]">{i < 0 ? u.cover : lang === "vi" ? chapters[i].vi : chapters[i].en}</span>
                        <span className="block truncate text-[13.5px] text-[#4d5876] md:text-[15px]">{i < 0 ? (lang === "vi" ? "Cái bập bênh gãy đôi." : "The seesaw that snapped.") : lang === "vi" ? chapters[i].screens[0].vi.head : chapters[i].screens[0].en.head}</span>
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
