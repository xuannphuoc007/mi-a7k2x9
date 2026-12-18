"use client";
import { forwardRef, useLayoutEffect, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { chapters, cover, ui } from "@/data/story";

type Props = { ci: number; si: number; opacity: number; mobile: boolean; maxH: number };

const Card = forwardRef<HTMLDivElement, Props>(function Card({ ci, si, opacity, mobile, maxH }, ref) {
  const { lang } = useI18n();
  const u = ui[lang];
  const inner = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);

  // On a short phone the card shrinks rather than cutting a sentence in half.
  useLayoutEffect(() => {
    const el = inner.current;
    if (!el) return;
    setZoom(1);
    const id = requestAnimationFrame(() => {
      const need = el.scrollHeight;
      const room = maxH - (mobile ? 32 : 48);
      setZoom(need > room ? Math.max(0.72, room / need) : 1);
    });
    return () => cancelAnimationFrame(id);
  }, [ci, si, mobile, maxH, lang]);

  if (ci < 0) {
    return (
      <div
        ref={ref}
        className={`card-shell absolute z-[60] rounded-2xl border border-[rgba(243,238,228,0.14)] ${
          mobile ? "inset-x-2.5 bottom-[54px] p-3.5" : "right-7 top-1/2 w-[420px] -translate-y-1/2 p-6"
        }`}
        style={{ opacity, maxHeight: maxH, overflow: "hidden" }}
      >
        <div ref={inner} style={{ zoom }}>
        <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#7f8c99] md:text-[12.5px]">{cover.kicker[lang]}</div>
        <h1 className="disp mt-2 text-[34px] font-extrabold leading-[1.02] text-[#f3eee4] md:text-[46px]">{cover.title[lang]}</h1>
        <p className="mt-2 text-[16px] font-medium leading-snug text-[#c9d2da] md:text-[19px]">{cover.sub[lang]}</p>
        <p className="mt-3 text-[15px] leading-relaxed text-[#9fb0c0] md:text-[17px]">{cover.why[lang]}</p>
        <div className="mt-4 rounded-lg border-l-[3px] border-[#e8b931] bg-[rgba(232,185,49,0.08)] px-3 py-2 text-[14.5px] leading-snug text-[#e9dcb8] md:text-[16px]">
          {cover.guide[lang]}
        </div>
        <div className="mt-4 text-[12px] font-semibold uppercase tracking-[0.1em] text-[#7f8c99] md:text-[13px]">↓ {cover.scroll[lang]}</div>
        </div>
      </div>
    );
  }

  const c = chapters[ci];
  const s = c.screens[si];
  const tone = s.lane === "attack" ? "#ff6b5e" : s.lane === "defense" ? "#4fd598" : "#f3eee4";

  return (
    <div
      ref={ref}
      className={`card-shell absolute z-[60] rounded-2xl border ${
        mobile ? "inset-x-2.5 bottom-[54px] p-3.5" : "right-7 top-1/2 w-[430px] -translate-y-1/2 p-6"
      }`}
      style={{ opacity, maxHeight: maxH, overflow: "hidden", borderColor: `${tone}44` }}
    >
      <div ref={inner} style={{ zoom }}>
      <div className="flex items-center gap-2">
        <span className="rounded px-1.5 py-0.5 text-[11px] font-semibold tnum" style={{ background: `${tone}22`, color: tone }}>
          {c.num} · {s.when[lang]}
        </span>
        <span className="truncate text-[11.5px] font-semibold tracking-[0.02em] text-[#7f8c99]">{c.name[lang]}</span>
      </div>

      <div className="mt-2 flex items-baseline gap-2">
        <div className="disp text-[40px] font-extrabold leading-[0.95] tnum md:text-[54px]" style={{ color: tone }}>
          {s.big[lang]}
        </div>
      </div>
      {s.bigSub && <div className="mt-1 text-[14px] leading-tight text-[#9fb0c0] md:text-[15.5px]">{s.bigSub[lang]}</div>}

      <h2 className="disp mt-2 text-[20px] font-bold leading-[1.15] text-[#f3eee4] md:text-[24px]">{s.title[lang]}</h2>
      <p className="mt-1.5 text-[15.5px] leading-[1.45] text-[#c9d2da] md:text-[17.5px] md:leading-relaxed">{s.explain[lang]}</p>

      <div className="mt-2.5 flex flex-col gap-1">
        {s.pills.map((p, i) => (
          <div
            key={i}
            className={`flex items-start gap-2 rounded-lg border px-2.5 py-1 ${p.hot ? "pill-hot" : "border-[rgba(243,238,228,0.1)] bg-[rgba(243,238,228,0.03)]"}`}
          >
            <span className="shrink-0 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#8d9aa7] md:text-[12px]" style={{ minWidth: 92 }}>
              {p.k[lang]}
            </span>
            <span className="text-[14px] font-medium leading-snug text-[#eae4d8] md:text-[15.5px]">{p.v[lang]}</span>
          </div>
        ))}
      </div>

      {s.term && (
        <div className="mt-2.5 text-[12.5px] leading-snug text-[#8d9aa7] md:text-[13.5px]">
          <span className="font-bold uppercase tracking-[0.1em] text-[#5e6b78]">{u.term}: </span>
          {s.term[lang]}
        </div>
      )}
      {s.src && !mobile && <div className="mt-1.5 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#5e6b78] md:text-[12px]">{s.src[lang]}</div>}
      </div>
    </div>
  );
});

export default Card;
