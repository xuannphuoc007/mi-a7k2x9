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
    <footer className="grid-bg relative z-[45] overflow-hidden border-t-4 border-[#0b2a33] bg-[#f3fbfc] text-[#0b2a33]">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-24 pt-12 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:px-10">
        <div className="min-w-0">
          <div className="mono inline-block rounded-[4px] bg-[#0b2a33] px-2.5 py-[2px] text-[12.5px] font-semibold uppercase tracking-[0.08em] text-white">{u.sources}</div>
          <h2 className="mt-3 text-[38px] font-[900] leading-none tracking-[-0.03em]">{u.sourcesHead}</h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed">{u.sourcesNote}</p>
          <ol className="mt-6 overflow-hidden rounded-[10px] border-[2.5px] border-[#0b2a33] bg-[#ffffff]">
            {references.map((r, i) => (
              <li key={i} className="grid grid-cols-[2.4rem_1fr] gap-2 border-b border-[#e5e0d2] px-4 py-2.5 last:border-b-0">
                <span className="mono text-[13px] font-bold tnum text-[#03708a]">{String(i + 1).padStart(2, "0")}</span>
                <div className="min-w-0">
                  <a href={r.url} target="_blank" rel="noreferrer" className="text-[15px] font-semibold underline decoration-[#0b2a33]/25 underline-offset-4 hover:decoration-[#02a6c2]">
                    {r.title}
                  </a>
                  <div className="mt-0.5 text-[12px] font-semibold uppercase tracking-[0.03em] text-[#3d4856]">
                    {r.publisher}
                    {r.date ? ` · ${r.date}` : ""} · {u.accessed} {ACCESSED}
                  </div>
                  <div className="mt-0.5 break-words text-[13px] leading-snug text-[#3d4856]">{r.supports}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="min-w-0 md:pt-14">
          <div className="rounded-[10px] border-[2.5px] border-[#b3261e] bg-[#fff0eb] p-5">
            <div className="mono text-[12.5px] font-bold uppercase tracking-[0.1em] text-[#b3261e]">{u.disclaimerTitle}</div>
            <p className="mt-3 text-[15px] leading-relaxed">{u.disclaimer}</p>
          </div>
          {reduced && <p className="mt-4 text-[13px] text-[#3d4856]">{u.reduced}</p>}
          <p className="mt-6 text-[13px] text-[#3d4856]">{u.credits}</p>
          <button onClick={() => go(0)} className="mt-8 inline-flex items-center gap-2 rounded-[6px] bg-[#0b2a33] px-4 py-2 text-[13px] font-bold text-white hover:bg-[#03708a]">
            ↑ {u.backToTop}
          </button>
          <div className="mt-14">
            <Logo className="h-[40px] md:h-[64px]" />
            <p className="mt-3 text-[28px] font-[900] leading-none tracking-[-0.03em] md:text-[44px]">{lang === "vi" ? "Số dư ≠ Tiền trong két" : "Balance ≠ Money in the vault"}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
