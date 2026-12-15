"use client";
/** One whole picture: either the "seen" version (cream, what people saw) or the "real" version (dark, what was really running). */
import { useId } from "react";
import type { SceneKey } from "@/data/story";
import { ui } from "@/data/story";
import { useI18n } from "@/lib/i18n";
import { useClock, useEntry } from "@/hooks/useTime";
import { SceneArt, SEEN, REAL } from "./scenes";

export default function Picture({ k, xr, active, reduced, className = "" }: { k: SceneKey | "cover"; xr: boolean; active: boolean; reduced: boolean; className?: string }) {
  const { lang } = useI18n();
  const L = (vi: string, en: string) => (lang === "vi" ? vi : en);
  const e = useEntry(1400, reduced);
  const t = useClock(active, reduced, 30);
  const uid = useId().replace(/:/g, "");
  const u = ui[lang];
  const P = xr ? REAL : SEEN;
  return (
    <div className={`relative ${className}`}>
      <span className={`mono pointer-events-none absolute -top-[25px] left-0 rounded-[4px] px-1.5 py-[2px] text-[11.5px] font-semibold uppercase tracking-[0.08em] md:text-[12.5px] ${xr ? "bg-[#f7a600] text-[#17181e]" : "bg-[#17181e] text-[#fff9ec]"}`}>{xr ? u.real : u.seen}</span>
      <div className={`h-full w-full overflow-hidden rounded-[10px] border-[3px] ${xr ? "border-[#f7a600]" : "border-[#17181e]"}`} style={{ background: P.bg }}>
      <svg viewBox="0 0 600 300" className="block h-full w-full" role="img" aria-label={xr ? u.real : u.seen}>
        <defs>
          <pattern id="hatch" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="12" height="12" fill="#17181E" />
            <line x1="0" y1="0" x2="0" y2="12" stroke="#FF6B5B" strokeWidth="3" />
          </pattern>
          <pattern id={`g${uid}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20,0 L0,0 0,20" fill="none" stroke={REAL.grid} strokeWidth="1.2" />
          </pattern>
        </defs>
        <rect width={600} height={300} fill={P.bg} />
        {xr && <rect width={600} height={300} fill={`url(#g${uid})`} />}
        <SceneArt k={k} P={P} xr={xr} e={e} t={t} L={L} />
      </svg>
      </div>
    </div>
  );
}
