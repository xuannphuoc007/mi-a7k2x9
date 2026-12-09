"use client";
import { references, ACCESSED } from "@/data/references";
import { ui } from "@/data/story";
import { useI18n } from "@/lib/i18n";
import { useReducedMotion } from "@/hooks/useMedia";
import Logo from "./Logo";

export default function Footer({ go }: { go: (i: number) => void }) {
  const { lang } = useI18n();
  const u = ui[lang];
  const reduced = useReducedMotion();
  return (
    <footer className="sheet relative z-[45] overflow-hidden border-t-[3px] border-double border-[#1a1a1a] bg-[#f3ead8] text-[#1a1a1a]">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-24 pt-12 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:px-10">
        <div className="min-w-0">
          <div className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#5c3f12]">{u.sources}</div>
          <h2 className="serif mt-3 text-[40px] font-[800] leading-none tracking-[-0.02em]">{u.sourcesHead}</h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed">{u.sourcesNote}</p>
          <ol className="mt-6 divide-y divide-[#1a1a1a]/12 border-y border-[#1a1a1a]/12">
            {references.map((r, i) => (
              <li key={i} className="grid grid-cols-[2rem_1fr] gap-2 py-2.5">
                <span className="serif text-[13px] font-[800] tnum text-[#00744c]">{String(i + 1).padStart(2, "0")}</span>
                <div className="min-w-0">
                  <a href={r.url} target="_blank" rel="noreferrer" className="text-[15px] font-semibold underline decoration-[#1a1a1a]/25 underline-offset-4 hover:decoration-[#00744c]">
                    {r.title}
                  </a>
                  <div className="mt-0.5 text-[12px] font-semibold uppercase tracking-[0.04em] opacity-70">
                    {r.publisher}
                    {r.date ? ` · ${r.date}` : ""} · {u.accessed} {ACCESSED}
                  </div>
                  <div className="mt-0.5 break-words text-[13px] leading-snug opacity-80">{r.supports}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="min-w-0 md:pt-14">
          <div className="border-[3px] border-[#b23a22] bg-[#fbede7] p-5 outline-[1.5px] outline-offset-[-9px] outline-[#b23a22] [outline-style:solid]">
            <div className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#b23a22]">{u.disclaimerTitle}</div>
            <p className="mt-3 text-[15px] leading-relaxed">{u.disclaimer}</p>
          </div>
          {reduced && <p className="mt-4 text-[13px] opacity-75">{u.reduced}</p>}
          <p className="mt-6 text-[13px] opacity-75">{u.credits}</p>
          <button onClick={() => go(0)} className="mt-8 inline-flex items-center gap-2 bg-[#1a1a1a] px-4 py-2 text-[13px] font-bold uppercase tracking-[0.1em] text-[#fbf8f1] hover:bg-[#00744c]">
            ↑ {u.backToTop}
          </button>
          <div className="mt-14 flex items-center gap-4">
            <Logo size={78} />
            <span className="serif text-[60px] font-[800] leading-none tracking-[-0.03em] md:text-[88px]">NEAR</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
