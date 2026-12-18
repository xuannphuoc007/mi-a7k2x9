"use client";
import { useI18n } from "@/lib/i18n";
import { ui } from "@/data/story";
import { refs } from "@/data/references";

export default function Footer({ go }: { go: (i: number) => void }) {
  const { lang } = useI18n();
  const u = ui[lang];
  return (
    <footer className="border-t border-[rgba(243,238,228,0.12)] bg-[#0a0f14] px-5 py-10 md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="disp text-[20px] font-extrabold text-[#f3eee4] md:text-[24px]">{u.sources}</h2>
        <div className="mt-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#5e6b78]">{u.accessed}</div>
        <ul className="mt-4 flex flex-col gap-3">
          {refs.map((r, i) => (
            <li key={i} className="border-l-2 border-[rgba(243,238,228,0.14)] pl-3">
              <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#8d9aa7]">
                {r.who} · {r.when[lang]}
              </div>
              <div className="mt-0.5 text-[14.5px] leading-snug text-[#c9d2da] md:text-[16px]">{r.t[lang]}</div>
              <a href={r.url} target="_blank" rel="noreferrer" className="mono text-[12px] text-[#4fd598] underline underline-offset-2">
                {r.url.replace(/^https?:\/\//, "").slice(0, 62)}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-8 rounded-xl border border-[rgba(232,185,49,0.35)] bg-[rgba(232,185,49,0.07)] p-4 text-[14.5px] leading-relaxed text-[#e9dcb8] md:text-[16px]">
          {u.disclaimer}
        </div>
        <div className="mt-4 text-[12.5px] text-[#5e6b78]">{u.icons}</div>

        <button
          onClick={() => go(0)}
          className="mt-6 rounded-md border border-[rgba(243,238,228,0.25)] px-3 py-1.5 text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[#f3eee4]"
        >
          ↑ {u.top}
        </button>
      </div>
    </footer>
  );
}
