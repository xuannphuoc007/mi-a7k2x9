"use client";
/** One picture, drawn twice and joined along the orange seam: cream "seen" on the left, dark "real" on the right. */
import { useId } from "react";
import type { SceneKey } from "@/data/story";
import { ui } from "@/data/story";
import { useI18n } from "@/lib/i18n";
import { useClock, useEntry } from "@/hooks/useTime";
import { SceneArt, SEEN, REAL } from "./scenes";

export default function Picture({ k, split, active, reduced, className = "", chips = true }: { k: SceneKey | "cover"; split: number; active: boolean; reduced: boolean; className?: string; chips?: boolean }) {
  const { lang } = useI18n();
  const L = (vi: string, en: string) => (lang === "vi" ? vi : en);
  const e = useEntry(1400, reduced);
  const t = useClock(active, reduced, 30);
  const uid = useId().replace(/:/g, "");
  const X = 600 * split;
  const u = ui[lang];
  return (
    <div className={`relative overflow-hidden rounded-[10px] border-[3px] border-[#17181e] bg-[#17181e] ${className}`}>
      <svg viewBox="0 0 600 300" className="block h-full w-full" role="img" aria-label={`${u.seen} / ${u.real}`}>
        <defs>
          <clipPath id={`l${uid}`}><rect x={0} y={0} width={X} height={300} /></clipPath>
          <clipPath id={`r${uid}`}><rect x={X} y={0} width={600 - X} height={300} /></clipPath>
          <pattern id="hatch" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="12" height="12" fill="#17181E" />
            <line x1="0" y1="0" x2="0" y2="12" stroke="#FF6B5B" strokeWidth="3" />
          </pattern>
          <pattern id={`g${uid}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20,0 L0,0 0,20" fill="none" stroke={REAL.grid} strokeWidth="1.2" />
          </pattern>
        </defs>
        <g clipPath={`url(#l${uid})`}>
          <rect width={600} height={300} fill={SEEN.bg} />
          <SceneArt k={k} P={SEEN} xr={false} e={e} t={t} L={L} />
        </g>
        <g clipPath={`url(#r${uid})`}>
          <rect width={600} height={300} fill={REAL.bg} />
          <rect width={600} height={300} fill={`url(#g${uid})`} />
          <SceneArt k={k} P={REAL} xr e={e} t={t} L={L} />
        </g>
        <line x1={X} y1={0} x2={X} y2={300} stroke="#F7A600" strokeWidth={6} />
        <g transform={`translate(${X},150)`}>
          <rect x={-15} y={-26} width={30} height={52} rx={8} fill="#F7A600" stroke="#17181E" strokeWidth={3} />
          <line x1={-4} y1={-12} x2={-4} y2={12} stroke="#17181E" strokeWidth={3} />
          <line x1={4} y1={-12} x2={4} y2={12} stroke="#17181E" strokeWidth={3} />
        </g>
      </svg>
      {chips && (
        <>
          <span className="mono pointer-events-none absolute left-2 top-2 rounded-[4px] bg-[#17181e] px-1.5 py-[2px] text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#fff9ec] md:text-[12.5px]">{u.seen}</span>
          <span className="mono pointer-events-none absolute right-2 top-2 rounded-[4px] bg-[#f7a600] px-1.5 py-[2px] text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#17181e] md:text-[12.5px]">{u.real}</span>
        </>
      )}
    </div>
  );
}
