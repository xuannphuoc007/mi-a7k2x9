"use client";
/** The journey strip along the bottom: a mountain ridge with a camp per chapter; Vy walks along it as you scroll. */
import { chapters, ui } from "@/data/story";
import { useI18n } from "@/lib/i18n";
import { chapterStart, FLAT } from "./App";

const W = 1000;
const ridgeY = (x: number) => 26 - 9 * Math.sin(x / 70) - 6 * Math.sin(x / 23 + 1.3) - 4 * Math.sin(x / 11);

export default function Trail({ prog, ci, go }: { prog: number; ci: number; go: (i: number) => void }) {
  const { lang } = useI18n();
  const pts = Array.from({ length: 101 }, (_, k) => {
    const x = (k / 100) * W;
    return [x, ridgeY(x)] as const;
  });
  const d = pts.map(([x, y], k) => `${k ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const vx = prog * W;
  const last = FLAT.length - 1;
  return (
    <nav aria-label={ui[lang].trail} className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-[46px] md:h-[56px]">
      <div className="pointer-events-auto absolute bottom-[8px] left-[86px] right-4 h-[38px] md:bottom-[10px] md:left-[190px] md:right-[4.5vw] md:h-[44px]">
        <svg viewBox={`0 -6 ${W} 50`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
          <defs>
            <clipPath id="done">
              <rect x={-10} y={-20} width={vx + 10} height={80} />
            </clipPath>
          </defs>
          <path d={`${d} L${W} 44 L0 44Z`} fill="#072723" fillOpacity={0.06} />
          <path d={d} fill="none" stroke="#072723" strokeOpacity={0.35} strokeWidth={2} strokeDasharray="5 6" vectorEffect="non-scaling-stroke" />
          <path d={d} fill="none" stroke="#072723" strokeWidth={3} clipPath="url(#done)" vectorEffect="non-scaling-stroke" />
        </svg>
        {chapters.map((c, i) => {
          const at = chapterStart(i) / last;
          const x = at * 100;
          const passed = ci >= i;
          return (
            <button
              key={i}
              onClick={() => go(chapterStart(i))}
              title={lang === "vi" ? c.vi : c.en}
              aria-label={lang === "vi" ? c.vi : c.en}
              className="absolute -translate-x-1/2 text-[10px] font-black tnum md:text-[11px]"
              style={{ left: `${x}%`, top: `${((ridgeY(at * W) + 6) / 50) * 100}%`, marginTop: -11 }}
            >
              <span className={`grid h-[20px] w-[20px] place-items-center rounded-full border-2 border-[#072723] ${passed ? "bg-[#072723] text-[#97fce4]" : "bg-[#fbf8f1] text-[#072723]"}`}>{i + 1}</span>
            </button>
          );
        })}
        <div
          className="pointer-events-none absolute h-[16px] w-[16px] -translate-x-1/2 rounded-full border-[3px] border-[#072723] bg-[#97fce4] shadow-[0_0_0_4px_rgba(151,252,228,.55)]"
          style={{ left: `${prog * 100}%`, top: `${((ridgeY(vx) + 6) / 50) * 100}%`, marginTop: -8 }}
        />
      </div>
    </nav>
  );
}
