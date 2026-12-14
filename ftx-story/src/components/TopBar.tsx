"use client";
import { useState } from "react";
import { chapters, ui, type Hud } from "@/data/story";
import { useI18n, fmtNum, type Lang } from "@/lib/i18n";
import { asset } from "@/lib/asset";
import { chapterStart, FLAT } from "./App";
import Logo from "./Logo";

const INK = "#0b2a33";

function priceText(v: number, lang: Lang) {
  const d = v < 1 ? 2 : v < 10 ? 1 : 0;
  return lang === "vi" ? `${fmtNum(v, d, lang)} $` : `$${fmtNum(v, d, lang)}`;
}

/**
 * Follows you down the page: FTT's price (log scale, $0.1 → $100) and how much customer money had gone
 * down the hidden pipe to Alameda ($0 → $8B+). Before it was public, the pipe reads "hidden".
 */
function Strip({ hud, lang }: { hud: Hud; lang: Lang }) {
  const u = ui[lang];
  const f = hud.ftt;
  const fPct = f === null ? 0 : Math.min(100, Math.max(3, ((Math.log10(f) + 1) / 3) * 100));
  const falling = f !== null && f < 10;
  const d = hud.drained;
  const dPct = d === null ? 0 : Math.min(100, Math.max(3, (d / 8) * 100));
  const dText = d === null ? u.hidden : lang === "vi" ? `${fmtNum(d, d < 1 ? 1 : 0, lang)} tỷ $` : `$${fmtNum(d, d < 1 ? 1 : 0, lang)}B`;
  return (
    <div className="mx-auto flex h-[30px] max-w-[1500px] items-center gap-2.5 px-3 text-[11.5px] md:h-[36px] md:gap-5 md:pl-[4.5vw] md:pr-[3vw] md:text-[13px]">
      <span className="mono shrink-0 rounded-[4px] bg-[#5fcade] px-2 py-[1px] font-semibold tnum text-[#0b2a33]">{hud.when[lang]}</span>
      <div className="flex min-w-0 flex-1 items-center gap-1.5 md:gap-2.5">
        <img src={asset("/ftt.png")} alt="" className="h-[16px] w-[16px] shrink-0 md:h-[18px] md:w-[18px]" />
        <span className={`hidden shrink-0 font-semibold md:inline ${falling ? "text-[#ffb4a3]" : "text-[#b3e3ea]"}`}>{u.ftt}</span>
        <div className="relative h-[8px] min-w-0 flex-1 overflow-hidden rounded-[3px] bg-white/15 md:h-[10px]">
          <div className="absolute inset-y-0 left-0 transition-[width] duration-700" style={{ width: `${fPct}%`, background: falling ? "#ff7a5c" : "#5fcade" }} />
        </div>
        <span className="mono w-[50px] shrink-0 whitespace-nowrap text-right font-semibold tnum md:w-[58px]">{f === null ? u.none : priceText(f, lang)}</span>
      </div>
      <div className="flex min-w-0 flex-1 items-center gap-1.5 md:gap-2.5">
        <span className={`shrink-0 font-semibold ${d === null ? "text-[#b3e3ea]" : "text-[#ffb4a3]"}`}>
          <span className="md:hidden">{u.drainedShort}</span>
          <span className="hidden md:inline">{u.drained}</span>
        </span>
        <div className="relative h-[8px] min-w-0 flex-1 overflow-hidden rounded-[3px] bg-white/15 md:h-[10px]">
          {d === null ? (
            <div className="absolute inset-0" style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(255,255,255,.28) 0 6px, transparent 6px 12px)" }} />
          ) : (
            <div className="pipe-flow absolute inset-y-0 left-0 transition-[width] duration-700" style={{ width: `${dPct}%` }} />
          )}
        </div>
        <span className="mono w-[54px] shrink-0 whitespace-nowrap text-right font-semibold tnum md:w-[64px]">{dText}</span>
      </div>
    </div>
  );
}

const COVER_HUD: Hud = { when: { vi: "1/2022", en: "Jan 2022" }, ftt: 40, drained: null };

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
      <header className="fixed inset-x-0 top-0 z-50 text-[#0b2a33]">
        <div className="border-b-[3px] border-[#0b2a33] bg-white/95 backdrop-blur">
          <div className="mx-auto flex h-[50px] max-w-[1500px] items-center justify-between gap-3 px-3 md:h-[60px] md:pl-[4.5vw] md:pr-[3vw]">
            <button onClick={() => jump(-1)} className="flex min-w-0 items-center gap-2.5 text-left">
              <Logo className="h-[22px] md:h-[28px]" />
              <span className="hidden text-[15px] font-[800] tracking-[-0.01em] text-[#03708a] sm:inline md:text-[17px]">{lang === "vi" ? "Cửa sau" : "The back door"}</span>
              {ci >= 0 && (
                <span className="hidden truncate border-l-2 border-[#0b2a33]/20 pl-3 text-[14px] font-semibold text-[#3d4856] lg:inline">
                  {u.chapter} {String(ci + 1).padStart(2, "0")} · {lang === "vi" ? chapters[ci].vi : chapters[ci].en}
                </span>
              )}
            </button>
            <div className="flex shrink-0 items-center gap-2">
              <div className="flex items-center rounded-[6px] border-[2px] border-[#0b2a33] p-[2px]" role="group" aria-label="Language">
                {(["en", "vi"] as Lang[]).map((l) => (
                  <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`rounded-[4px] px-2.5 py-[3px] text-[12px] font-bold ${lang === l ? "bg-[#0b2a33] text-white" : "text-[#0b2a33]"}`}>
                    {l.toUpperCase()}
                  </button>
                ))}
              </div>
              <button onClick={() => setOpen(true)} aria-expanded={open} className="mono rounded-[6px] border-[2px] border-[#0b2a33] bg-[#5fcade] px-3 py-[4px] text-[12.5px] font-semibold text-[#0b2a33] tnum">
                {ci >= 0 ? `${String(ci + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}` : u.menu}
              </button>
            </div>
          </div>
        </div>
        <div className="relative bg-[#0b2a33] text-white">
          <Strip hud={hud} lang={lang} />
          <div className="absolute inset-x-0 bottom-0 h-[3px]">
            <div className="h-full origin-left bg-[#5fcade]" style={{ transform: `scaleX(${prog})` }} />
          </div>
        </div>
      </header>

      {open && (
        <nav className="grid-bg fixed inset-0 z-[70] overflow-y-auto bg-[#f3fbfc] px-4 py-5 text-[#0b2a33] md:px-[4.5vw] md:py-10" aria-label={u.menu}>
          <div className="mx-auto max-w-[900px]">
            <div className="flex items-center justify-between">
              <span className="mono text-[14px] font-semibold uppercase tracking-[0.12em] text-[#03708a]">{u.menu}</span>
              <button onClick={() => setOpen(false)} className="rounded-[6px] bg-[#0b2a33] px-3.5 py-1.5 text-[13px] font-bold text-white">
                {u.close} ✕
              </button>
            </div>
            <ol className="card mt-5 overflow-hidden bg-white md:mt-8">
              {[-1, ...chapters.map((_, i) => i)].map((i) => {
                const here = i === ci;
                return (
                  <li key={i} className="border-b-2 border-[#0b2a33]/10 last:border-b-0">
                    <button onClick={() => jump(i)} className={`flex w-full items-center gap-3.5 px-4 py-3 text-left hover:bg-[#e3f6f9] md:px-6 md:py-4 ${here ? "bg-[#e3f6f9]" : ""}`}>
                      <span className={`mono grid h-[42px] w-[42px] shrink-0 place-items-center rounded-[6px] border-[2.5px] border-[#0b2a33] text-[15px] font-bold tnum md:h-[48px] md:w-[48px] md:text-[17px] ${i < 0 ? "bg-[#02a6c2] text-white" : here ? "bg-[#5fcade] text-[#0b2a33]" : "bg-white text-[#0b2a33]"}`}>
                        {i < 0 ? "★" : i + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[18px] font-[800] leading-tight md:text-[22px]">{i < 0 ? u.cover : lang === "vi" ? chapters[i].vi : chapters[i].en}</span>
                        <span className="block truncate text-[13.5px] text-[#3d4856] md:text-[15px]">{i < 0 ? (lang === "vi" ? "Mặt tiền sáng choang. Cửa sau mở toang." : "A shining shopfront. A wide-open back door.") : lang === "vi" ? chapters[i].screens[0].vi.head : chapters[i].screens[0].en.head}</span>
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

export { INK };
