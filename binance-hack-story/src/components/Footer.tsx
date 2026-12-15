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
    <footer className="relative z-[45] grid border-t-2 border-[#ff4545] bg-[#0d0b09] text-[#f4ecdd] md:grid-cols-[1.3fr_1fr]">
      <div className="min-w-0 px-5 pb-16 pt-12 md:px-10">
        <div className="mono inline-block rounded-[3px] bg-[#ff4545] px-2.5 py-[2px] text-[12.5px] font-bold uppercase tracking-[0.1em] text-[#0d0b09]">{u.sources}</div>
        <h2 className="mt-3 text-[36px] font-extrabold leading-none tracking-[-0.03em] md:text-[42px]">{u.sourcesHead}</h2>
        <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-[#e6dccb]">{u.sourcesNote}</p>
        <ol className="mt-6 overflow-hidden rounded-[8px] border border-[#3d3127] bg-[#14100d]">
          {references.map((r, i) => (
            <li key={i} className="grid grid-cols-[2.4rem_1fr] gap-2 border-b border-[#2a221a] px-4 py-3 last:border-b-0">
              <span className="mono text-[13px] font-semibold tnum text-[#ff8a8a]">{String(i + 1).padStart(2, "0")}</span>
              <div className="min-w-0">
                <a href={r.url} target="_blank" rel="noreferrer" className="text-[15.5px] font-bold text-white underline decoration-white/25 underline-offset-4 hover:decoration-[#ff4545]">
                  {r.title}
                </a>
                <div className="mono mt-0.5 text-[12px] font-semibold uppercase tracking-[0.03em] text-[#e3b25a]">
                  {r.publisher}
                  {r.date ? ` · ${r.date}` : ""} · {u.accessed} {ACCESSED}
                </div>
                <div className="mt-1 break-words text-[13.5px] leading-snug text-[#c9b9a0]">{r.supports}</div>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="min-w-0 border-t border-[#2a221a] px-5 pb-24 pt-12 md:border-l md:border-t-0 md:px-10">
        <div className="md:sticky md:top-16">
          <div className="rounded-[8px] border border-[#f0b90b] bg-[#1b1612] p-5">
            <div className="mono text-[12.5px] font-bold uppercase tracking-[0.1em] text-[#f0b90b]">{u.disclaimerTitle}</div>
            <p className="mt-3 text-[16px] leading-relaxed">{u.disclaimer}</p>
          </div>
          {reduced && <p className="mt-4 text-[14px] text-[#b3a48c]">{u.reduced}</p>}
          <p className="mt-6 text-[14px] leading-relaxed text-[#b3a48c]">{u.credits}</p>
          <button onClick={() => go(0)} className="mt-8 inline-flex items-center gap-2 rounded-[4px] bg-[#f4ecdd] px-4 py-2 text-[14px] font-bold text-[#0d0b09]">
            ↑ {u.backToTop}
          </button>
          <div className="mt-14">
            <img src={asset("/binance-logo.png")} alt="Binance" className="h-[60px] w-auto md:h-[80px]" />
            <p className="mt-5 text-[30px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#ff4545] md:text-[42px]">{u.closing}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
