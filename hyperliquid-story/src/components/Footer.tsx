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
    <footer className="relative z-[45] overflow-hidden bg-[#f3ebdd] text-[#072723]">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-24 pt-16 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:px-10">
        <div className="min-w-0">
          <div className="text-[12px] font-bold uppercase tracking-[0.14em]">{u.sources}</div>
          <h2 className="mt-3 text-[38px] font-black leading-none tracking-[-0.03em]">{u.sourcesHead}</h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed">{u.sourcesNote}</p>
          <ol className="mt-6 divide-y divide-[#072723]/15 border-y border-[#072723]/15">
            {references.map((r, i) => (
              <li key={i} className="grid grid-cols-[2rem_1fr] gap-2 py-2.5">
                <span className="text-[12px] font-bold tnum opacity-60">{String(i + 1).padStart(2, "0")}</span>
                <div className="min-w-0">
                  <a href={r.url} target="_blank" rel="noreferrer" className="text-[15px] font-semibold underline decoration-[#072723]/30 underline-offset-4 hover:decoration-[#1f9d6b]">
                    {r.title}
                  </a>
                  <div className="mt-0.5 text-[12px] font-semibold uppercase tracking-[0.04em] opacity-65">
                    {r.publisher}
                    {r.date ? ` · ${r.date}` : ""} · {u.accessed} {ACCESSED}
                  </div>
                  <div className="mt-0.5 break-words text-[13px] leading-snug opacity-75">{r.supports}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="min-w-0 md:pt-14">
          <div className="rounded-2xl border-2 border-[#c2361b] bg-[#fdebe4] p-5">
            <div className="text-[12px] font-black uppercase tracking-[0.14em] text-[#c2361b]">{u.disclaimerTitle}</div>
            <p className="mt-3 text-[15px] leading-relaxed">{u.disclaimer}</p>
          </div>
          {reduced && <p className="mt-4 text-[13px] opacity-70">{u.reduced}</p>}
          <p className="mt-6 text-[13px] opacity-70">{u.credits}</p>
          <button onClick={() => go(0)} className="mt-8 inline-flex items-center gap-2 rounded-full border-2 border-[#072723] px-4 py-2 text-[13px] font-black uppercase tracking-[0.1em] hover:bg-[#072723] hover:text-[#97fce4]">
            ↑ {u.backToTop}
          </button>
          <div className="mt-14 flex items-center gap-4">
            <Logo size={64} color="#072723" />
            <span className="text-[40px] sm:text-[54px] font-black leading-none tracking-[-0.05em] md:text-[76px]">Hyperliquid</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
