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
    <footer className="relative z-[45] grid border-t-[6px] border-[#f7a600] md:grid-cols-2">
      <div className="min-w-0 bg-[#fff9ec] px-5 pb-16 pt-12 text-[#17181e] md:px-10">
        <div className="mono inline-block rounded-[4px] bg-[#17181e] px-2.5 py-[2px] text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#fff9ec]">{u.sources}</div>
        <h2 className="mt-3 text-[38px] font-bold leading-none tracking-[-0.03em]">{u.sourcesHead}</h2>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed">{u.sourcesNote}</p>
        <ol className="mt-6 overflow-hidden rounded-[10px] border-[2.5px] border-[#17181e] bg-white">
          {references.map((r, i) => (
            <li key={i} className="grid grid-cols-[2.4rem_1fr] gap-2 border-b border-[#ece2cc] px-4 py-2.5 last:border-b-0">
              <span className="mono text-[13px] font-semibold tnum text-[#9a6a00]">{String(i + 1).padStart(2, "0")}</span>
              <div className="min-w-0">
                <a href={r.url} target="_blank" rel="noreferrer" className="text-[15px] font-bold underline decoration-[#17181e]/25 underline-offset-4 hover:decoration-[#f7a600]">
                  {r.title}
                </a>
                <div className="mt-0.5 text-[12px] font-semibold uppercase tracking-[0.03em] text-[#5b5547]">
                  {r.publisher}
                  {r.date ? ` · ${r.date}` : ""} · {u.accessed} {ACCESSED}
                </div>
                <div className="mt-0.5 break-words text-[13px] leading-snug text-[#5b5547]">{r.supports}</div>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="scan min-w-0 bg-[#17181e] px-5 pb-24 pt-12 text-[#f4ebd6] md:px-10">
        <div className="md:sticky md:top-12">
          <div className="rounded-[10px] border-[2.5px] border-[#ff6b5b] bg-[#23252d] p-5">
            <div className="mono text-[12.5px] font-semibold uppercase tracking-[0.1em] text-[#ff6b5b]">{u.disclaimerTitle}</div>
            <p className="mt-3 text-[15.5px] leading-relaxed">{u.disclaimer}</p>
          </div>
          {reduced && <p className="mt-4 text-[13.5px] text-[#a79e8b]">{u.reduced}</p>}
          <p className="mt-6 text-[13.5px] text-[#a79e8b]">{u.credits}</p>
          <button onClick={() => go(0)} className="mt-8 inline-flex items-center gap-2 rounded-[6px] bg-[#f7a600] px-4 py-2 text-[13.5px] font-bold text-[#17181e]">
            ↑ {u.backToTop}
          </button>
          <div className="mt-14">
            <img src={asset("/bybit-logo-white.png")} alt="Bybit" className="h-[40px] w-auto md:h-[56px]" />
            <p className="mt-4 text-[30px] font-bold leading-[1.05] tracking-[-0.03em] text-[#f7a600] md:text-[46px]">{u.closing}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
