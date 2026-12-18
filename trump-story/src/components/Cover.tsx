"use client";
import { useI18n } from "@/lib/i18n";
import { cover } from "@/data/story";
import { asset } from "@/lib/asset";
import { useIsMobile } from "@/hooks/useMedia";

function Bulbs({ n = 14, className = "" }: { n?: number; className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-2 ${className}`} aria-hidden>
      {Array.from({ length: n }).map((_, i) => (
        <span key={i} className="bulb" style={{ animationDelay: `${(i % 4) * 0.4}s` }} />
      ))}
    </div>
  );
}

export default function Cover({ p, go }: { p: number; go: () => void }) {
  const { lang } = useI18n();
  const mobile = useIsMobile();
  // Entrance is time-based (CSS), not scroll-based: the cover is the landing view and must be visible at scroll 0.
  const up = (k: number) => ({ animation: `coverUp 0.7s ${0.12 * k}s cubic-bezier(0.2,0.8,0.3,1) both` });

  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden px-4">
      <div className="relative flex w-full max-w-5xl flex-col items-center gap-4 pb-14 md:gap-5" style={{ paddingTop: mobile ? 8 : 0 }}>
        {/* portrait in a gilded oval */}
        <div className="relative" style={up(0)}>
          <div
            className="overflow-hidden rounded-full"
            style={{
              width: mobile ? 118 : 168,
              height: mobile ? 118 : 168,
              border: "4px solid var(--gold)",
              outline: "2px solid #6b531a",
              boxShadow: "0 16px 44px rgba(0,0,0,0.55), 0 0 0 7px rgba(212,175,55,0.15)",
            }}
          >
            <img src={asset("/trump.webp")} alt="Donald Trump (minh hoạ)" className="h-full w-full object-cover object-top" />
          </div>
          <img
            src={asset("/trump-coin.png")}
            alt=""
            className="absolute -bottom-2 -right-3 rounded-full ring-2 ring-[var(--gold)]"
            style={{ width: mobile ? 44 : 60, height: mobile ? 44 : 60, boxShadow: "0 8px 18px rgba(0,0,0,0.5)" }}
          />
        </div>

        <div className="mono text-[11.5px] font-bold uppercase tracking-[0.3em] text-[#9db8a9] md:text-[13px]" style={up(1)}>
          {cover.kicker[lang]}
        </div>

        {/* marquee */}
        <div className="w-full max-w-3xl rounded-2xl border-2 border-[var(--gold-dim)] bg-[rgba(4,22,16,0.55)] px-4 py-4 text-center shadow-[0_26px_60px_rgba(0,0,0,0.45)] md:px-8 md:py-6" style={up(2)}>
          <Bulbs n={mobile ? 9 : 15} />
          <h1 className="serif goldtext mx-auto mt-3 text-balance text-[40px] font-black leading-[1.02] md:text-[72px]">{cover.title[lang]}</h1>
          <p className="mx-auto mt-3 max-w-xl text-[16px] font-medium leading-snug text-[#e9f3ec] md:text-[19px]">{cover.sub[lang]}</p>
          <div className="mono mt-4 inline-block rounded-md border border-[var(--gold-dim)] bg-[rgba(212,175,55,0.12)] px-3 py-1.5 text-[15px] font-extrabold tracking-[0.12em] text-[var(--gold-hi)] md:text-[18px]">
            {cover.marquee[lang]}
          </div>
          <div className="mt-1.5 text-[12.5px] italic text-[#b8cabc] md:text-[13.5px]">{cover.small[lang]}</div>
          <Bulbs n={mobile ? 9 : 15} className="mt-4" />
        </div>

        <div className="slip w-full max-w-2xl px-5 py-4 text-center md:px-7" style={up(3)}>
          <p className="text-[15.5px] leading-relaxed md:text-[17px]">{cover.why[lang]}</p>
        </div>

        <button onClick={go} className="drift mt-1 flex flex-col items-center gap-1 text-[#cfe0d4]" style={up(3)}>
          <span className="text-[13.5px] font-semibold">{cover.scroll[lang]}</span>
          <span aria-hidden className="text-[18px] leading-none text-[var(--gold)]">▼</span>
        </button>
      </div>
    </div>
  );
}
