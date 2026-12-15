"use client";
import { references, ACCESSED } from "@/data/references";
import { ui } from "@/data/story";
import { useI18n } from "@/lib/i18n";
import { useReducedMotion } from "@/hooks/useMedia";
import { asset } from "@/lib/asset";

export default function Footer({ go }: { go: (i: number) => void }) {
  const { lang } = useI18n();
  const u = ui[lang];
  const reduced = useReducedMotion();
  return (
    <footer className="relative z-[56] grid border-t-4 border-[#ffd54a] bg-[#081638] text-white md:grid-cols-[1.3fr_1fr]">
      <div className="min-w-0 px-5 pb-16 pt-12 md:px-10">
        <div className="cond inline-block rounded-[4px] bg-[#ffd54a] px-2.5 py-[3px] text-[13px] font-black uppercase tracking-[0.1em] text-[#0b1d4d]">{u.sources}</div>
        <h2 className="cond mt-3 text-[40px] font-black uppercase leading-none md:text-[52px]">{u.sourcesHead}</h2>
        <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-[#d6e2ff]">{u.sourcesNote}</p>
        <ol className="mt-6 list-none overflow-hidden rounded-[12px] bg-white p-0 text-[#0b1d4d]">
          {references.map((r, i) => (
            <li key={i} className="grid grid-cols-[2.4rem_1fr] gap-2 border-b border-[#e3e8f2] px-4 py-3 last:border-b-0">
              <span className="mono text-[13px] font-bold tnum text-[#ff3b30]">{String(i + 1).padStart(2, "0")}</span>
              <div className="min-w-0">
                <a href={r.url} target="_blank" rel="noreferrer" className="text-[15.5px] font-bold text-[#0b1d4d] underline decoration-[#0b1d4d]/25 underline-offset-4 hover:decoration-[#ff3b30]">
                  {r.title}
                </a>
                <div className="mono mt-0.5 text-[12px] font-bold uppercase tracking-[0.03em] text-[#1f66b8]">
                  {r.publisher}
                  {r.date ? ` · ${r.date}` : ""} · {u.accessed} {ACCESSED}
                </div>
                <div className="mt-1 break-words text-[13.5px] leading-snug text-[#3d4b6e]">{r.supports}</div>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="min-w-0 border-t border-white/10 px-5 pb-24 pt-12 md:border-l md:border-t-0 md:px-10">
        <div className="md:sticky md:top-16">
          <div className="rounded-[12px] border-2 border-[#ffd54a] bg-[#0e2763] p-5">
            <div className="cond text-[14px] font-black uppercase tracking-[0.1em] text-[#ffd54a]">{u.disclaimerTitle}</div>
            <p className="mt-3 text-[16px] leading-relaxed">{u.disclaimer}</p>
          </div>
          {reduced && <p className="mt-4 text-[14px] text-[#c9d6f5]">{u.reduced}</p>}
          <p className="mt-6 text-[14px] leading-relaxed text-[#c9d6f5]">{u.credits}</p>
          <button onClick={() => go(0)} className="mt-8 inline-flex items-center gap-2 rounded-[6px] bg-white px-4 py-2 text-[14px] font-bold text-[#0b1d4d]">
            ↑ {u.backToTop}
          </button>
          <div className="mt-14">
            <div className="flex -space-x-3">
              <img src={asset("/usdt.png")} alt="USDT" className="h-[64px] w-[64px] rounded-full ring-4 ring-[#081638] md:h-[80px] md:w-[80px]" />
              <img src={asset("/usdc.png")} alt="USDC" className="h-[64px] w-[64px] rounded-full ring-4 ring-[#081638] md:h-[80px] md:w-[80px]" />
            </div>
            <p className="cond mt-5 text-[34px] font-black uppercase leading-[1.05] text-[#ffd54a] md:text-[46px]">{u.closing}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
