"use client";
/** Chapter hand-off: three oversized playing cards sweep across the felt; the middle card names the chapter. */
import { useI18n } from "@/lib/i18n";
import type { Chapter } from "@/data/story";
import { useIsMobile } from "@/hooks/useMedia";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export default function Bumper({ t, chapter }: { t: number; chapter: Chapter }) {
  const { lang } = useI18n();
  const mobile = useIsMobile();
  // cards slide in from the right, pause over the centre, slide out left
  const x = t < 0.38 ? 1 - t / 0.38 : t > 0.68 ? -((t - 0.68) / 0.32) : 0; // 1 = offscreen right, -1 = offscreen left
  const wash = clamp(t < 0.5 ? t / 0.2 : (1 - t) / 0.2);
  const W = mobile ? 230 : 360;
  const H = W * 1.42;

  return (
    <div className="pointer-events-none absolute inset-0 z-[40] overflow-hidden">
      <div className="absolute inset-0" style={{ background: "rgba(4,20,15,0.55)", opacity: wash }} />
      <div className="absolute inset-0 flex items-center justify-center" style={{ transform: `translateX(${x * 130}vw)` }}>
        {[-1, 0, 1].map((o) => (
          <div
            key={o}
            className="bumper-card absolute flex flex-col items-center justify-center px-6 text-center"
            style={{
              width: o === 0 ? W : W * 0.86,
              height: o === 0 ? H : H * 0.86,
              transform: `translateX(${o * (mobile ? 90 : 170)}px) rotate(${o * 9}deg)`,
              zIndex: o === 0 ? 2 : 1,
              opacity: o === 0 ? 1 : 0.55,
            }}
          >
            {o === 0 ? (
              <>
                <div className="mono text-[13px] font-extrabold uppercase tracking-[0.25em] text-[#8a6a1c] md:text-[15px]">{chapter.card[lang]}</div>
                <div className="serif mt-3 text-balance text-[30px] font-black leading-[1.05] text-[#241b10] md:text-[44px]">{chapter.name[lang]}</div>
                <div className="mono mt-5 text-[22px] text-[#b3261e] md:text-[30px]">♦ ♠ ♥</div>
              </>
            ) : (
              <div className="mono text-[46px] text-[#b3261e] md:text-[70px]">{o < 0 ? "♥" : "♠"}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
