"use client";
/** One stop at the table: the visual on the felt, the bet slip carrying the words, and the ink stamp. */
import { useLayoutEffect, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { ui, type Chapter, type Screen } from "@/data/story";
import { useIsMobile } from "@/hooks/useMedia";
import Stagepiece from "./Visuals";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/** Uniformly scales its child down so the stage visual always fits above the slip — nothing ever clips. */
function FitBox({ children }: { children: React.ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(1);
  useLayoutEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    const fit = () => setS(Math.min(1, o.clientHeight / Math.max(1, i.scrollHeight)));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(o);
    ro.observe(i);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={outer} className="flex h-full w-full items-center justify-center overflow-hidden">
      <div ref={inner} className="w-full" style={{ transform: `scale(${s})`, transformOrigin: "center center" }}>
        {children}
      </div>
    </div>
  );
}

export default function ScreenView({
  chapter,
  screen,
  si,
  accent,
  p,
  reduced,
}: {
  chapter: Chapter;
  screen: Screen;
  si: number;
  accent: string;
  p: number;
  reduced: boolean;
}) {
  const { lang } = useI18n();
  const u = ui[lang];
  const mobile = useIsMobile();
  const slipIn = reduced ? 1 : 1 - Math.pow(1 - clamp(p * 2.2), 3);
  const showStamp = screen.stamp && (reduced || p > 0.62);

  return (
    <div className="absolute inset-0 flex flex-col">
      {/* the felt stage */}
      <div className="relative min-h-0 flex-1 pt-1">
        <FitBox>
          <Stagepiece v={screen.visual} p={p} reduced={reduced} />
        </FitBox>
      </div>

      {/* the bet slip */}
      <div className="relative z-[20] flex justify-center px-3 pb-14 md:px-6 md:pb-7">
        <div
          className="slip slip-zoom w-full max-w-[760px] px-4 pb-4 pt-3.5 md:px-7 md:pb-5 md:pt-4"
          style={{ opacity: slipIn, transform: `translateY(${(1 - slipIn) * 26}px) rotate(${si % 2 ? 0.5 : -0.45}deg)` }}
        >
          <div className="ribbon" style={{ background: accent }} aria-hidden />
          <div className="flex items-baseline justify-between gap-3">
            <div className="mono text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#8a6a1c] md:text-[12px]">
              {chapter.card[lang]} · {chapter.name[lang]}
            </div>
            <div className="mono shrink-0 text-[11px] font-bold text-[rgba(36,27,16,0.4)]">♠ ♥ ♦ ♣</div>
          </div>
          <h2 className="serif mt-1.5 text-balance text-[21px] font-black leading-[1.12] text-[#241b10] md:text-[28px]">{screen.title[lang]}</h2>
          <p className="mt-1.5 text-[15.5px] leading-snug text-[#3c3122] md:mt-2 md:text-[17.5px] md:leading-relaxed">{screen.explain[lang]}</p>

          {screen.facts.length > 0 && (
            <div className={`slip-rule mt-3 grid gap-1.5 pt-3 md:gap-2 ${!mobile && screen.facts.length > 2 ? "md:grid-cols-2" : ""}`}>
              {screen.facts.map((f, i) => (
                <div key={i} className="fact" style={{ opacity: reduced ? 1 : clamp(p * 3 - 0.5 - i * 0.25, 0, 1) }}>
                  <span className={`fact-k ${f.red ? "red" : ""}`}>{f.k[lang]}</span>
                  <span className="text-[13.5px] leading-snug text-[#3c3122] md:text-[14.5px]">{f.v[lang]}</span>
                </div>
              ))}
            </div>
          )}

          {screen.note && (
            <div className="hand mt-3 flex items-start gap-2 text-[15px] leading-snug text-[#6d4a12] md:text-[16.5px]" style={{ opacity: reduced ? 1 : clamp(p * 3 - 1.4) }}>
              <span aria-hidden className="mt-0.5 shrink-0 text-[13px] text-[#b3261e]">♠</span>
              <span>
                <b className="mr-1 uppercase tracking-wide text-[12px] text-[#8a6a1c]">{u.dealer}:</b>
                {screen.note[lang]}
              </span>
            </div>
          )}

          {showStamp && (
            <div className="stamp right-4 top-[-14px] text-[13px] md:right-8 md:text-[16px]" aria-label={u.stamp}>
              {u.stamp}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
