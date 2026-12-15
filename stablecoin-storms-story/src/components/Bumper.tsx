"use client";
/** Between chapters: a red BREAKING slab sweeps across, names the next bulletin, then sweeps away. */
import { chapters, ui, QUESTIONS } from "@/data/story";
import { useI18n } from "@/lib/i18n";
import { asset } from "@/lib/asset";
import { Ico } from "./Widgets";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
const smooth = (k: number) => k * k * (3 - 2 * k);
const nn = (n: number) => String(n).padStart(2, "0");

export default function Bumper({ t, ci, reduced }: { t: number; ci: number; reduced: boolean }) {
  const { lang } = useI18n();
  if (ci < 0) return null;
  const ch = chapters[ci];
  const k = reduced ? (t > 0.15 && t < 0.85 ? 0 : t <= 0.15 ? -1 : 1) : t < 0.5 ? -(1 - smooth(seg(t, 0, 0.32))) : smooth(seg(t, 0.68, 1));
  const x = k * 100;
  const yel = reduced ? x : t < 0.5 ? x - 6 : x + 6;
  const logos = ch.who === "both" ? ["usdt", "usdc"] : [ch.who];
  const text = clamp(1 - Math.abs(t - 0.5) / 0.2);
  return (
    <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden>
      <div className="absolute inset-0" style={{ transform: `translateX(${yel}%) skewX(-8deg)`, background: "#ffd54a", transformOrigin: "bottom" }} />
      <div
        className="absolute inset-0 flex items-center"
        style={{
          transform: `translateX(${x}%)`,
          background: "repeating-linear-gradient(-55deg, #ff3b30 0 46px, #f0281e 46px 92px)",
        }}
      >
        <div className="spin pointer-events-none absolute right-[6%] top-1/2 hidden -translate-y-1/2 opacity-25 md:block" style={{ ["--spd" as string]: "10s" }}>
          <Ico k={ch.screens[0].radar.storm?.kind === "ice" ? "ice" : ch.screens[0].radar.storm?.kind === "hail" ? "rain" : "storm"} size={420} color="#fff" />
        </div>
        <div className="relative mx-auto w-full max-w-[1100px] px-6 md:px-12" style={{ opacity: text }}>
          <div className="flex items-center gap-3">
            <span className="cond rounded-[4px] bg-[#0b1d4d] px-3 py-1 text-[16px] font-black tracking-[0.12em] text-white md:text-[20px]">{ui[lang].breaking}</span>
            <span className="flex -space-x-2">
              {logos.map((l) => (
                <img key={l} src={asset(`/${l}.png`)} alt="" className="h-[34px] w-[34px] rounded-full bg-white ring-2 ring-white" />
              ))}
            </span>
          </div>
          <div className="cond mt-4 text-[22px] font-black tracking-[0.08em] text-[#0b1d4d] md:text-[30px]">
            {ui[lang].bulletin} {nn(ci + 1)} / {nn(chapters.length)}
          </div>
          <div className="cond mt-1 text-[54px] font-black uppercase leading-[1.02] text-white drop-shadow-[0_4px_0_rgba(11,29,77,0.35)] md:text-[110px]">{ch.title[lang]}</div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="mono inline-block rounded-[4px] bg-white px-3 py-1 text-[15px] font-bold text-[#0b1d4d] md:text-[18px]">{ch.date[lang]}</span>
            {ch.q && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0b1d4d] px-3 py-1 text-[14px] font-extrabold text-white md:text-[16px]">
                <Ico k={QUESTIONS[ch.q].icon} size={16} color={QUESTIONS[ch.q].color} />
                {QUESTIONS[ch.q].text[lang]}
              </span>
            )}
          </div>
          {ch.bridge && <p className="m-0 mt-4 max-w-[760px] text-[17px] font-semibold leading-snug text-white md:text-[22px]">{ch.bridge[lang]}</p>}
        </div>
      </div>
    </div>
  );
}
