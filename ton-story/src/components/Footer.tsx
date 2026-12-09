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
    <footer className="wall relative z-[45] overflow-hidden border-t border-[#cfe0ee] bg-[#eaf3fa] text-[#0f1b2a]">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-24 pt-12 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:px-10">
        <div className="min-w-0">
          <div className="pill inline-block bg-[rgba(15,27,42,.62)] px-3 py-[2px] text-[12.5px] font-semibold text-white">{u.sources}</div>
          <h2 className="mt-3 text-[38px] font-[900] leading-none tracking-[-0.03em]">{u.sourcesHead}</h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed">{u.sourcesNote}</p>
          <ol className="mt-6 overflow-hidden rounded-[20px] bg-white">
            {references.map((r, i) => (
              <li key={i} className="grid grid-cols-[2.2rem_1fr] gap-2 border-b border-[#e3edf6] px-4 py-2.5 last:border-b-0">
                <span className="text-[13px] font-[900] tnum text-[#0068a8]">{String(i + 1).padStart(2, "0")}</span>
                <div className="min-w-0">
                  <a href={r.url} target="_blank" rel="noreferrer" className="text-[15px] font-semibold underline decoration-[#0f1b2a]/25 underline-offset-4 hover:decoration-[#0088cc]">
                    {r.title}
                  </a>
                  <div className="mt-0.5 text-[12px] font-semibold uppercase tracking-[0.03em] text-[#3d5568]">
                    {r.publisher}
                    {r.date ? ` · ${r.date}` : ""} · {u.accessed} {ACCESSED}
                  </div>
                  <div className="mt-0.5 break-words text-[13px] leading-snug text-[#3d5568]">{r.supports}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="min-w-0 md:pt-14">
          <div className="rounded-[22px] border-2 border-[#a8361f] bg-[#fbede8] p-5">
            <div className="text-[12.5px] font-extrabold uppercase tracking-[0.12em] text-[#a8361f]">{u.disclaimerTitle}</div>
            <p className="mt-3 text-[15px] leading-relaxed">{u.disclaimer}</p>
          </div>
          {reduced && <p className="mt-4 text-[13px] text-[#3d5568]">{u.reduced}</p>}
          <p className="mt-6 text-[13px] text-[#3d5568]">{u.credits}</p>
          <button onClick={() => go(0)} className="pill mt-8 inline-flex items-center gap-2 bg-[#0f1b2a] px-4 py-2 text-[13px] font-bold text-white hover:bg-[#0070b8]">
            ↑ {u.backToTop}
          </button>
          <div className="mt-14 flex items-center gap-4">
            <Logo className="h-[52px] w-[52px] md:h-[76px] md:w-[76px]" />
            <span className="text-[40px] font-[900] leading-none tracking-[-0.04em] md:text-[80px]">TON · Gram</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
