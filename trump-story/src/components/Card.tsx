"use client";
/** The dealer's card that carries the words for the current stop. Fixed on screen; cross-fades between stops. */
import { forwardRef, useLayoutEffect, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { chapters, cover, ui } from "@/data/story";

const ChipDot = ({ red }: { red?: boolean }) => (
  <span
    aria-hidden
    className="mt-[5px] inline-block h-[14px] w-[14px] shrink-0 rounded-full"
    style={{ background: `radial-gradient(circle, ${red ? "#b3261e" : "#0b3d2e"} 52%, #f5efdf 54%, #f5efdf 66%, ${red ? "#b3261e" : "#0b3d2e"} 68%)` }}
  />
);

function useFitZoom(maxH: number, dep: unknown) {
  const ref = useRef<HTMLDivElement>(null);
  const [z, setZ] = useState(1);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.zoom = "1";
    const h = el.scrollHeight;
    const nz = h > maxH ? Math.max(0.72, maxH / h) : 1;
    el.style.zoom = String(nz);
    setZ(nz);
  }, [maxH, dep]);
  return { ref, z };
}

type Props = { ci: number; si: number; opacity: number; mobile: boolean; maxH: number };

const Card = forwardRef<HTMLDivElement, Props>(function Card({ ci, si, opacity, mobile, maxH }, outer) {
  const { lang } = useI18n();
  const u = ui[lang];
  const { ref } = useFitZoom(maxH, `${ci}-${si}-${lang}-${mobile}`);

  const box: React.CSSProperties = mobile
    ? { position: "absolute", left: 10, right: 10, bottom: 70, zIndex: 50 }
    : { position: "absolute", right: 28, top: "50%", transform: "translateY(-50%)", marginTop: 27, width: 460, zIndex: 50 };

  if (ci < 0) {
    return (
      <div ref={outer} style={{ ...box, opacity }} className="fadeable">
        <div ref={ref} className="dealer-card px-5 pb-5 pt-4 md:px-7 md:pb-6 md:pt-5">
          <div className="mono text-[11.5px] font-extrabold uppercase tracking-[0.24em] text-[#8a6a1c]">{cover.kicker[lang]}</div>
          <h1 className="serif mt-2 text-[34px] font-black leading-[1.02] text-[#241b10] md:text-[48px]">{cover.title[lang]}</h1>
          <p className="mt-2 text-[16px] font-medium leading-snug text-[#3c3122] md:text-[18px]">{cover.sub[lang]}</p>
          <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="mono rounded-md bg-[#0b3d2e] px-2.5 py-1 text-[15px] font-extrabold tracking-[0.1em] text-[#f1d27a]">{cover.marquee[lang]}</span>
            <span className="text-[13px] italic text-[#6d5a3a]">{cover.small[lang]}</span>
          </div>
          <div className="slip-rule mt-3 pt-3 text-[15.5px] leading-relaxed text-[#3c3122] md:text-[16.5px]">{cover.why[lang]}</div>
          <div className="drift mt-3 text-center text-[13.5px] font-semibold text-[#8a6a1c]">
            {cover.scroll[lang]} <span className="text-[#b3261e]">▼</span>
          </div>
        </div>
      </div>
    );
  }

  const ch = chapters[ci];
  const sc = ch.screens[si];
  return (
    <div ref={outer} style={{ ...box, opacity }} className="fadeable">
      <div ref={ref} className="dealer-card px-4 pb-4 pt-3.5 md:px-7 md:pb-6 md:pt-5">
        {si === 0 && (
          <div className="hand mb-2 border-b border-dashed border-[rgba(36,27,16,0.2)] pb-2 text-[14.5px] leading-snug text-[#6d4a12] md:text-[15.5px]">
            ↳ {ch.bridge[lang]}
          </div>
        )}
        <div className="flex items-center justify-between gap-3">
          <div className="mono min-w-0 text-[11px] font-extrabold uppercase leading-snug tracking-[0.14em] text-[#8a6a1c] md:text-[12px]">
            {ch.card[lang]} · {ch.name[lang]}
          </div>
          <div className="mono shrink-0 rounded-full bg-[#0b3d2e] px-2.5 py-[3px] text-[11.5px] font-extrabold text-[#f1d27a] md:text-[12.5px]">
            {sc.when[lang]}
          </div>
        </div>
        <h2 className="serif mt-1.5 text-balance text-[21px] font-black leading-[1.12] text-[#241b10] md:text-[27px]">{sc.title[lang]}</h2>
        <p className="mt-1.5 text-[15.5px] leading-snug text-[#3c3122] md:mt-2 md:text-[17px] md:leading-relaxed">{sc.explain[lang]}</p>
        {sc.facts.length > 0 && (
          <div className="slip-rule mt-3 grid gap-2 pt-3">
            {sc.facts.map((f, i) => (
              <div key={i} className="flex gap-2.5">
                <ChipDot red={f.red} />
                <div className="text-[14px] leading-snug text-[#3c3122] md:text-[15px]">
                  <b className={`mono mr-1.5 text-[13px] md:text-[14px] ${f.red ? "text-[#a3221a]" : "text-[#0b3d2e]"}`}>{f.k[lang]}</b>
                  {f.v[lang]}
                </div>
              </div>
            ))}
          </div>
        )}
        {sc.note && (
          <div className="hand mt-3 rounded-lg bg-[rgba(212,175,55,0.14)] px-3 py-2 text-[15.5px] leading-snug text-[#5e3f0e] md:text-[16.5px]">
            <b className="mr-1 text-[11.5px] uppercase tracking-wide text-[#8a6a1c]">{u.dealer}:</b>
            {sc.note[lang]}
          </div>
        )}
      </div>
    </div>
  );
});

export default Card;
