"use client";
import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { chapters, ui } from "@/data/story";
import { asset } from "@/lib/asset";
import { chapterStart, type Flat } from "./App";

export const TOP_H = 54;

export default function TopBar({ flat, prog, go }: { flat: Flat; prog: number; go: (i: number) => void }) {
  const { lang, setLang } = useI18n();
  const u = ui[lang];
  const [open, setOpen] = useState(false);
  const ci = Math.max(0, flat.ci);

  return (
    <>
      <header
        className="absolute inset-x-0 top-0 z-[70] flex items-center gap-3 border-b border-[rgba(212,175,55,0.35)] px-3 md:px-5"
        style={{ height: TOP_H, background: "linear-gradient(180deg, rgba(5,26,19,0.92), rgba(5,26,19,0.78))", backdropFilter: "blur(6px)" }}
      >
        <img src={asset("/trump-coin.png")} alt="" className="h-7 w-7 rounded-full ring-1 ring-[var(--gold-dim)]" />
        <div className="min-w-0">
          <div className="serif truncate text-[15px] font-bold leading-tight text-[var(--gold-hi)] md:text-[17px]">
            {lang === "vi" ? "Nhà cái luôn thắng" : "The House Always Wins"}
          </div>
          <div className="mono hidden text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#9db8a9] md:block">Donald Trump · Crypto · 2025–2026</div>
        </div>
        <div className="mono ml-auto shrink-0 text-[12.5px] font-bold text-[#cfe0d4] tnum">
          {flat.ci < 0 ? "—" : `${String(ci + 1).padStart(2, "0")} / ${String(chapters.length).padStart(2, "0")}`}
        </div>
        <button
          onClick={() => setOpen(true)}
          className="shrink-0 rounded-md border border-[rgba(212,175,55,0.5)] px-2.5 py-1 text-[12.5px] font-bold text-[var(--gold-hi)]"
        >
          {u.toc}
        </button>
        <div className="flex shrink-0 overflow-hidden rounded-md border border-[rgba(212,175,55,0.5)]">
          {(["vi", "en"] as const).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`px-2 py-1 text-[12px] font-bold uppercase ${lang === l ? "bg-[var(--gold)] text-[#241b10]" : "text-[#cfe0d4]"}`}
            >
              {l}
            </button>
          ))}
        </div>
        {/* progress */}
        <div className="absolute inset-x-0 bottom-[-2px] h-[3px] bg-[rgba(255,255,255,0.08)]">
          <div className="h-full bg-gradient-to-r from-[var(--gold-dim)] via-[var(--gold)] to-[var(--gold-hi)]" style={{ width: `${prog * 100}%` }} />
        </div>
      </header>

      {open && (
        <div className="absolute inset-0 z-[90] flex items-start justify-center overflow-auto bg-[rgba(3,18,13,0.88)] p-4 pt-16" onClick={() => setOpen(false)}>
          <div className="w-full max-w-md rounded-xl border border-[rgba(212,175,55,0.4)] bg-[#0a2f23] p-4 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-2 flex items-center justify-between">
              <div className="serif text-[18px] font-bold text-[var(--gold-hi)]">{u.toc}</div>
              <button onClick={() => setOpen(false)} className="rounded-md border border-[rgba(212,175,55,0.5)] px-2 py-0.5 text-[12px] font-bold text-[var(--gold-hi)]">
                {u.close}
              </button>
            </div>
            <button
              onClick={() => {
                go(0);
                setOpen(false);
              }}
              className="mb-1 block w-full rounded-lg px-3 py-2 text-left text-[14.5px] font-semibold text-[#e9f3ec] hover:bg-[rgba(212,175,55,0.12)]"
            >
              ♠ {lang === "vi" ? "Bìa" : "Cover"}
            </button>
            {chapters.map((c, i) => (
              <button
                key={c.id}
                onClick={() => {
                  go(chapterStart(i));
                  setOpen(false);
                }}
                className={`block w-full rounded-lg px-3 py-2 text-left text-[14.5px] hover:bg-[rgba(212,175,55,0.12)] ${i === flat.ci ? "bg-[rgba(212,175,55,0.16)]" : ""}`}
              >
                <span className="mono mr-2 text-[12px] font-bold text-[var(--gold)]">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-semibold text-[#e9f3ec]">{c.name[lang]}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
