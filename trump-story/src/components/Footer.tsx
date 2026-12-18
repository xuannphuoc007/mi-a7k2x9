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
    <footer className="relative z-[60] grid border-t-4 border-[var(--gold)] bg-[#06231a] text-[#e9f3ec] md:grid-cols-[1.3fr_1fr]">
      <div className="min-w-0 px-5 pb-16 pt-12 md:px-10">
        <div className="mono inline-block rounded-[4px] bg-[var(--gold)] px-2.5 py-[3px] text-[13px] font-extrabold uppercase tracking-[0.1em] text-[#241b10]">
          {u.sources}
        </div>
        <h2 className="serif mt-3 text-[34px] font-black leading-tight text-[var(--gold-hi)] md:text-[46px]">{u.sourcesHead}</h2>
        <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-[#cfe0d4]">{u.sourcesNote}</p>
        <ol className="mt-6 list-none overflow-hidden rounded-[12px] bg-[var(--cream)] p-0 text-[#241b10]">
          {references.map((r, i) => (
            <li key={i} className="grid grid-cols-[2.4rem_1fr] gap-2 border-b border-[rgba(36,27,16,0.12)] px-4 py-3 last:border-b-0">
              <span className="mono text-[13px] font-bold text-[#b3261e] tnum">{String(i + 1).padStart(2, "0")}</span>
              <div className="min-w-0">
                <a
                  href={r.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[15px] font-bold text-[#241b10] underline decoration-[rgba(36,27,16,0.3)] underline-offset-4 hover:decoration-[#b3261e]"
                >
                  {r.title}
                </a>
                <div className="mono mt-0.5 text-[11.5px] font-bold uppercase tracking-[0.03em] text-[#0b3d2e]">
                  {r.publisher}
                  {r.date ? ` · ${r.date}` : ""} · {u.accessed} {ACCESSED}
                </div>
                <div className="mt-1 break-words text-[13px] leading-snug text-[#4a3d2a]">{r.supports}</div>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="min-w-0 border-t border-white/10 px-5 pb-24 pt-12 md:border-l md:border-t-0 md:px-10">
        <div className="md:sticky md:top-10">
          <div className="rounded-[12px] border-2 border-[var(--gold)] bg-[#0a2f23] p-5">
            <div className="mono text-[13px] font-extrabold uppercase tracking-[0.1em] text-[var(--gold-hi)]">{u.disclaimerTitle}</div>
            <p className="mt-3 text-[15.5px] leading-relaxed">{u.disclaimer}</p>
          </div>
          {reduced && <p className="mt-4 text-[14px] text-[#b8cabc]">{u.reduced}</p>}
          <p className="mt-6 text-[13.5px] leading-relaxed text-[#b8cabc]">{u.credits}</p>
          <button onClick={() => go(0)} className="mt-8 inline-flex items-center gap-2 rounded-[6px] bg-[var(--gold)] px-4 py-2 text-[14px] font-bold text-[#241b10]">
            ↑ {u.backToTop}
          </button>
          <div className="mt-14">
            <img
              src={asset("/trio.webp")}
              alt=""
              className="w-full max-w-[380px] rounded-xl border-4 border-[var(--gold-dim)] opacity-95"
              style={{ boxShadow: "0 24px 50px rgba(0,0,0,0.5)" }}
            />
            <p className="serif mt-5 text-[30px] font-black leading-[1.08] text-[var(--gold-hi)] md:text-[40px]">{u.closing}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
