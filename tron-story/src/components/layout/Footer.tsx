"use client";
import { ArrowUp, ExternalLink } from "lucide-react";
import { references } from "@/data/coins/tron/references";
import { useI18n } from "@/lib/i18n";
import { useReducedMotion } from "@/hooks/useMedia";

export default function Footer() {
  const { t } = useI18n();
  const reduced = useReducedMotion();
  const kindLabel = { protocol: t.ui.kinds.protocol, market: t.ui.kinds.market, data: t.ui.data, public: t.ui.kinds.public } as const;
  return (
    <footer className="relative z-[45] bg-[#141217] text-[#f6f1ea]">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.1fr_1fr] md:px-10">
        <div>
          <div className="tag text-white/55">{t.ui.sources}</div>
          <h2 className="mt-3 text-[40px] font-black leading-none tracking-[-0.03em]">{t.references.heading}</h2>
          <p className="mt-4 max-w-md text-[14px] leading-relaxed text-white/80">{t.references.note}</p>
          <ol className="mt-6 divide-y divide-white/15 border-y border-white/15">
            {references.map((r, i) => (
              <li key={r.id} className="grid grid-cols-[2rem_1fr] gap-2 py-2.5">
                <span className="mono text-[11px] text-white/55">{String(i + 1).padStart(2, "0")}</span>
                <div className="min-w-0">
                  <a href={r.url} target="_blank" rel="noreferrer" className="group inline-flex items-baseline gap-1.5 text-[14.5px] hover:text-[#ff4d63]">
                    <span className="underline decoration-white/25 underline-offset-4 group-hover:decoration-[#ff4d63]">{r.title}</span>
                    <ExternalLink size={11} className="shrink-0 translate-y-[1px] text-white/55" />
                  </a>
                  <div className="tag mt-0.5 text-white/55">
                    {r.publisher} · {kindLabel[r.kind]}
                    {r.date ? ` · ${r.date}` : ""} · {t.ui.accessed} {r.accessed}
                  </div>
                  <div className="mt-0.5 text-[12.5px] leading-snug text-white/55">{r.supports}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="md:pt-14">
          <div className="rounded-2xl border border-white/15 bg-white/5 p-5">
            <div className="tag text-[#ff7a5c]">{t.ui.disclaimerTitle}</div>
            <p className="mt-3 text-[14px] leading-relaxed">{t.ui.disclaimer}</p>
          </div>
          {reduced && <p className="tag mt-4 text-white/55">{t.ui.reducedMotion}</p>}
          <p className="mt-6 text-[13px] text-white/55">{t.ui.credits}</p>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="tag mt-8 inline-flex items-center gap-2 rounded-full border border-[#ff4d63] px-4 py-2 text-[#ff4d63] hover:bg-[#ef0027] hover:text-white">
            <ArrowUp size={13} /> {t.ui.backToTop}
          </button>
          <div className="mt-16 text-[64px] font-black leading-[0.85] tracking-[-0.05em] text-[#ef0027] md:text-[110px]">TRON</div>
        </div>
      </div>
    </footer>
  );
}
