"use client";
/** A thin timeline across the top of the table: one segment per chapter (period), a gold chip marks where you are. */
import { useI18n } from "@/lib/i18n";
import { chapters } from "@/data/story";

const C = chapters.length;

export function posOf(ci: number, si: number) {
  if (ci < 0) return 0;
  return (ci + (si + 0.5) / chapters[ci].screens.length) / C;
}

export default function Timeline({ left, width, top, pos, ci, label, mobile }: { left: number; width: number; top: number; pos: number; ci: number; label: string; mobile: boolean }) {
  const { lang } = useI18n();
  const x = Math.max(0, Math.min(1, pos)) * width;
  const bubbleLeft = Math.max(70, Math.min(width - 70, x));
  return (
    <div className="pointer-events-none absolute z-[48]" style={{ left, top, width, height: mobile ? 34 : 50 }} aria-label={label}>
      <div className="absolute rounded-xl" style={{ left: -14, right: -14, top: -4, bottom: -6, background: "linear-gradient(180deg, rgba(4,22,16,0.82), rgba(4,22,16,0.6))", boxShadow: "0 6px 18px rgba(0,0,0,0.35)" }} />
      {/* date bubble */}
      {label && (
        <div
          className="mono absolute whitespace-nowrap rounded-full border border-[#d4af37] bg-[#0b2a20] px-2.5 py-[2px] text-[11.5px] font-extrabold text-[#f6e7b8] shadow-[0_4px_10px_rgba(0,0,0,0.4)] md:text-[12.5px]"
          style={{ left: bubbleLeft, top: 0, transform: "translateX(-50%)" }}
        >
          {label}
        </div>
      )}
      {/* track */}
      <div className="absolute inset-x-0 rounded-full bg-[rgba(255,255,255,0.12)]" style={{ top: mobile ? 26 : 30, height: 4 }} />
      <div className="absolute left-0 rounded-full bg-gradient-to-r from-[#9c7f2a] to-[#f1d27a]" style={{ top: mobile ? 26 : 30, height: 4, width: x }} />
      {/* chapter ticks + period labels */}
      {chapters.map((c, i) => {
        const sx = (i / C) * width;
        const on = i === ci;
        return (
          <div key={c.id}>
            <div className="absolute" style={{ left: sx, top: mobile ? 22 : 26, width: 2, height: 12, background: i <= ci ? "#d4af37" : "rgba(255,255,255,0.3)" }} />
            {!mobile && (
              <div
                className="mono absolute whitespace-nowrap text-[10.5px] font-bold"
                style={{ left: sx + width / C / 2, top: 37, transform: "translateX(-50%)", color: on ? "#f1d27a" : "rgba(233,220,180,0.55)" }}
              >
                {c.period[lang]}
              </div>
            )}
          </div>
        );
      })}
      {/* marker chip */}
      <div
        className="absolute rounded-full"
        style={{
          left: x - 8,
          top: mobile ? 20 : 24,
          width: 16,
          height: 16,
          background: "radial-gradient(circle, #c23b2e 52%, #f5efdf 54%, #f5efdf 66%, #c23b2e 68%)",
          boxShadow: "0 0 0 2px #0b2a20, 0 3px 8px rgba(0,0,0,0.5)",
        }}
      />
    </div>
  );
}
