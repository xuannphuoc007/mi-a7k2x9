"use client";
import { useEffect, useState } from "react";
import type { Icon, L, Tone, Widget } from "@/data/story";
import { ui, chapters, QUESTIONS } from "@/data/story";
import { asset } from "@/lib/asset";

export const TONE: Record<Tone, { fg: string; bg: string; grad: string; text: string }> = {
  usdt: { fg: "#13875f", bg: "#e2f5ec", grad: "linear-gradient(150deg,#2bb989,#0f7552)", text: "#fff" },
  usdc: { fg: "#1f66b8", bg: "#e4eefb", grad: "linear-gradient(150deg,#4b9bf0,#1d5fb0)", text: "#fff" },
  red: { fg: "#d42a20", bg: "#fde7e4", grad: "linear-gradient(150deg,#ff6447,#c41f19)", text: "#fff" },
  orange: { fg: "#cc5f00", bg: "#ffeedd", grad: "linear-gradient(150deg,#ffa63c,#df6400)", text: "#fff" },
  yellow: { fg: "#8a6a00", bg: "#fff6d2", grad: "linear-gradient(150deg,#ffe066,#f2b400)", text: "#0b1d4d" },
  green: { fg: "#12804f", bg: "#e1f4e9", grad: "linear-gradient(150deg,#33cf8f,#12805a)", text: "#fff" },
  ice: { fg: "#1474b8", bg: "#e2f3ff", grad: "linear-gradient(150deg,#a6dcff,#3d95dc)", text: "#06284f" },
  plain: { fg: "#0b1d4d", bg: "#eef1f7", grad: "linear-gradient(150deg,#5b6f9e,#2c3c66)", text: "#fff" },
};

export function Ico({ k, size = 22, color = "currentColor" }: { k: Icon; size?: number; color?: string }) {
  const p = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: color, strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  switch (k) {
    case "storm":
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="2.6" />
          <path d="M12 3.5c-4.6 0-7.6 2.6-7.8 5.6M12 20.5c4.6 0 7.6-2.6 7.8-5.6M3.5 12c0 4.6 2.6 7.6 5.6 7.8M20.5 12c0-4.6-2.6-7.6-5.6-7.8" />
        </svg>
      );
    case "bolt":
      return (
        <svg {...p}>
          <path d="M6.5 15.5a4 4 0 0 1 .4-8 5.2 5.2 0 0 1 10 1.4 3.6 3.6 0 0 1 .6 6.6" />
          <path d="M12.5 12.5l-2.2 4h3.6l-2.2 4" />
        </svg>
      );
    case "sun":
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
        </svg>
      );
    case "cloud":
      return (
        <svg {...p}>
          <path d="M7 18a4.5 4.5 0 0 1-.4-9 5.5 5.5 0 0 1 10.6 1.6A3.7 3.7 0 0 1 17 18z" />
        </svg>
      );
    case "rain":
      return (
        <svg {...p}>
          <path d="M7 14a4.5 4.5 0 0 1-.4-9 5.5 5.5 0 0 1 10.6 1.6A3.7 3.7 0 0 1 17 14z" />
          <path d="M8 17l-1 3M12 17l-1 3M16 17l-1 3" />
        </svg>
      );
    case "ice":
      return (
        <svg {...p}>
          <path d="M12 2.5v19M3.8 7.2l16.4 9.6M3.8 16.8l16.4-9.6M9.5 4l2.5 2 2.5-2M9.5 20l2.5-2 2.5 2" />
        </svg>
      );
    case "court":
      return (
        <svg {...p}>
          <path d="M3 9.5L12 4l9 5.5M5 10v7M9.5 10v7M14.5 10v7M19 10v7M3 20h18" />
        </svg>
      );
    case "lock":
      return (
        <svg {...p}>
          <rect x="4.5" y="10.5" width="15" height="10" rx="2" />
          <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M12 14.5v2.5" />
        </svg>
      );
    case "bank":
      return (
        <svg {...p}>
          <path d="M3 9l9-5 9 5H3zM5 9v8M9.5 9v8M14.5 9v8M19 9v8M3 20h18" />
        </svg>
      );
    case "eye":
      return (
        <svg {...p}>
          <path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
  }
}

const fmt = (v: number, lang: L) => v.toLocaleString(lang === "vi" ? "vi-VN" : "en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function Gauge({ value, caption, lang, reduced }: { value: number; caption: string; lang: L; reduced: boolean }) {
  const [v, setV] = useState(reduced ? value : 1);
  useEffect(() => {
    if (reduced) return setV(value);
    const id = setTimeout(() => setV(value), 120);
    return () => clearTimeout(id);
  }, [value, reduced]);
  const k = Math.max(0, Math.min(1, (v - 0.85) / 0.15));
  const pt = (deg: number) => [90 + 72 * Math.cos((deg * Math.PI) / 180), 90 - 72 * Math.sin((deg * Math.PI) / 180)];
  const arc = (a: number, b: number) => {
    const [x1, y1] = pt(a);
    const [x2, y2] = pt(b);
    return `M${x1} ${y1} A72 72 0 0 1 ${x2} ${y2}`;
  };
  const zones = ui[lang].pressureZones;
  const bad = value < 0.9 ? "#d42a20" : value < 0.95 ? "#cc5f00" : value < 0.98 ? "#8a6a00" : "#12804f";
  return (
    <div className="flex items-center gap-3 rounded-[14px] bg-[#f2f5fb] p-3">
      <svg viewBox="0 0 180 104" className="h-auto w-[150px] shrink-0 md:w-[176px]" role="img" aria-label={`${ui[lang].pressure}: ${fmt(value, lang)}`}>
        <path d={arc(180, 120)} stroke="#ff3b30" strokeWidth="15" fill="none" />
        <path d={arc(120, 60)} stroke="#ff8a1f" strokeWidth="15" fill="none" />
        <path d={arc(60, 24)} stroke="#ffd64a" strokeWidth="15" fill="none" />
        <path d={arc(24, 0)} stroke="#24b47e" strokeWidth="15" fill="none" />
        <g className="needle" style={{ transform: `rotate(${-(1 - k) * 180}deg)`, transformOrigin: "90px 90px" }}>
          <path d="M90 85 L158 90 L90 95 Z" fill="#0b1d4d" />
        </g>
        <circle cx="90" cy="90" r="8" fill="#0b1d4d" />
        <text x="10" y="103" fontSize="10.5" fontWeight="700" fill="#56658a">0,85</text>
        <text x="148" y="103" fontSize="10.5" fontWeight="700" fill="#56658a">1,00</text>
      </svg>
      <div className="min-w-0">
        <div className="mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#56658a]">{ui[lang].pressure}</div>
        <div className="cond text-[40px] font-black leading-[0.95] tnum md:text-[46px]" style={{ color: bad }}>
          {fmt(value, lang)}
        </div>
        <div className="mt-1 text-[13.5px] font-semibold leading-snug text-[#0b1d4d]">{caption}</div>
        <div className="mt-1.5 flex flex-wrap gap-x-2 gap-y-0.5 text-[11px] font-bold text-[#56658a]">
          {zones.map((z, i) => (
            <span key={i} className="flex items-center gap-1">
              <span className="inline-block h-2 w-2 rounded-full" style={{ background: ["#ff3b30", "#ff8a1f", "#ffd64a", "#24b47e"][i] }} />
              {z}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function WidgetView({ w, lang, reduced }: { w: Widget; lang: L; reduced: boolean }) {
  switch (w.kind) {
    case "gauge":
      return <Gauge value={w.value} caption={w.caption[lang]} lang={lang} reduced={reduced} />;
    case "forecast":
      return (
        <div className="grid grid-cols-3 gap-2">
          {w.days.map((d, i) => {
            const t = TONE[d.tone];
            return (
              <div key={i} className="flex min-w-0 flex-col gap-1.5 rounded-[12px] px-2.5 py-2.5 shadow-[0_6px_16px_rgba(11,29,77,0.18)]" style={{ background: t.grad, color: t.text }}>
                <span className="text-[12px] font-extrabold leading-tight">{d.day[lang]}</span>
                <Ico k={d.icon} size={26} />
                <span className="text-[13.5px] font-semibold leading-[1.3]">{d.text[lang]}</span>
              </div>
            );
          })}
        </div>
      );
    case "stations":
      return (
        <div className="grid grid-cols-2 gap-2">
          {w.items.map((s, i) => {
            const t = TONE[s.tone];
            return (
              <div key={i} className="min-w-0 rounded-[12px] px-3 py-2.5" style={{ background: t.bg }}>
                <div className="text-[12.5px] font-bold leading-tight" style={{ color: t.fg }}>
                  {s.label[lang]}
                </div>
                <div className="cond mt-0.5 text-[24px] font-black leading-[1.05] text-[#0b1d4d] md:text-[27px]">{s.value[lang]}</div>
                {s.sub && <div className="mt-0.5 text-[12.5px] font-medium leading-snug text-[#3d4b6e]">{s.sub[lang]}</div>}
              </div>
            );
          })}
        </div>
      );
    case "calendar": {
      const n = 100;
      const on = Math.round(w.pct);
      return (
        <div className="rounded-[14px] bg-[#f2f5fb] p-3">
          <div className="grid gap-[3px]" style={{ gridTemplateColumns: "repeat(20, minmax(0, 1fr))" }}>
            {Array.from({ length: n }, (_, i) => (
              <span key={i} className="aspect-square rounded-[2px]" style={{ background: i < on ? "#24b47e" : "#ff5a47", opacity: i < on ? 1 : 0.85 }} />
            ))}
          </div>
          <div className="mt-2 flex justify-between gap-3 text-[13px] font-bold">
            <span className="text-[#12804f]">
              ■ {w.a[lang]}: {w.pct.toLocaleString(lang === "vi" ? "vi-VN" : "en-US")}%
            </span>
            <span className="text-[#d42a20]">
              ■ {w.b[lang]}: {(100 - w.pct).toLocaleString(lang === "vi" ? "vi-VN" : "en-US")}%
            </span>
          </div>
        </div>
      );
    }
    case "supply": {
      const max = w.from;
      return (
        <div className="flex flex-col gap-2 rounded-[14px] bg-[#f2f5fb] p-3">
          {[
            { d: w.a[lang], v: w.from, c: "linear-gradient(90deg,#2bb989,#0f7552)" },
            { d: w.b[lang], v: w.to, c: "linear-gradient(90deg,#7fd8b6,#2bb989)" },
          ].map((r, i) => (
            <div key={i} className="grid grid-cols-[92px_1fr] items-center gap-2">
              <span className="text-[12.5px] font-bold text-[#3d4b6e]">{r.d}</span>
              <div className="relative h-[30px] rounded-[6px] bg-white">
                <div className="flex h-full items-center justify-end rounded-[6px] pr-2 text-[14px] font-extrabold text-white" style={{ width: `${(r.v / max) * 100}%`, background: r.c }}>
                  {r.v} {w.unit[lang]}
                </div>
              </div>
            </div>
          ))}
          <div className="text-right text-[13px] font-extrabold text-[#d42a20]">
            − {w.from - w.to} {w.unit[lang]}
          </div>
        </div>
      );
    }
    case "duo":
      return (
        <div className="grid grid-cols-2 gap-2">
          {w.items.map((d, i) => {
            const t = TONE[d.tone];
            return (
              <div key={i} className="min-w-0 rounded-[12px] px-3 py-2.5" style={{ background: t.bg }}>
                <div className="flex items-center gap-1.5 text-[13px] font-extrabold" style={{ color: t.fg }}>
                  <Ico k={d.icon} size={18} />
                  {d.title[lang]}
                </div>
                <div className="mt-1 text-[14px] font-medium leading-[1.4] text-[#0b1d4d]">{d.text[lang]}</div>
              </div>
            );
          })}
        </div>
      );
    case "questions":
      return (
        <div className="flex flex-col gap-1.5">
          {w.items.map((q, i) => (
            <div key={i} className="flex items-center gap-3 rounded-[12px] bg-[#f2f5fb] px-3 py-2">
              <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full text-white" style={{ background: ["#ff8a1f", "#ff3b30", "#3d95dc"][i] }}>
                <Ico k={q.icon} size={19} />
              </span>
              <span className="text-[15px] font-bold leading-snug text-[#0b1d4d]">{q.text[lang]}</span>
            </div>
          ))}
        </div>
      );
    case "freeze":
      return (
        <div>
          <div className="grid grid-cols-2 gap-2">
            {w.items.map((f, i) => {
              const frozen = f.tone !== "green";
              const logo = f.tone === "usdt" ? "/usdt.png" : f.tone === "usdc" ? "/usdc.png" : null;
              return (
                <div
                  key={i}
                  className="relative min-w-0 overflow-hidden rounded-[12px] px-3 py-2.5"
                  style={
                    frozen
                      ? { background: "linear-gradient(150deg,#f4fbff 0%,#cfeaff 45%,#9fd2fb 100%)", boxShadow: "inset 0 0 0 2px rgba(255,255,255,0.9), inset 0 -10px 24px rgba(80,160,230,0.35)" }
                      : { background: TONE.green.bg }
                  }
                >
                  {frozen && <div className="pointer-events-none absolute -right-3 -top-3 h-14 w-14 rotate-12 rounded-[10px] bg-white/50" />}
                  <div className="flex items-center gap-1.5 text-[12.5px] font-bold" style={{ color: frozen ? "#1474b8" : TONE.green.fg }}>
                    {logo ? <img src={asset(logo)} alt="" className="h-[18px] w-[18px]" /> : <Ico k={frozen ? "lock" : "sun"} size={16} />}
                    {f.label[lang]}
                  </div>
                  <div className="cond relative mt-0.5 text-[22px] font-black leading-[1.08] text-[#0b1d4d] md:text-[25px]">{f.value[lang]}</div>
                  {frozen && (
                    <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-white/80 px-2 py-0.5 text-[11.5px] font-extrabold text-[#1474b8]">
                      <Ico k="ice" size={13} /> {lang === "vi" ? "ĐÓNG BĂNG" : "FROZEN"}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className="mt-1.5 text-[13px] font-semibold text-[#3d4b6e]">{w.caption[lang]}</div>
        </div>
      );
    case "route":
      return (
        <ol className="m-0 flex list-none flex-col gap-1 p-0">
          {chapters.map((c, i) =>
            !c.q ? null : (
              <li key={i} className="grid grid-cols-[22px_42px_1fr_auto] items-center gap-2 rounded-[8px] bg-[#f2f5fb] px-2 py-1.5">
                <span className="cond text-[15px] font-black text-[#ff3b30]">{i}</span>
                <span className="mono text-[11.5px] font-bold text-[#56658a]">{c.year}</span>
                <span className="min-w-0 truncate text-[13.5px] font-bold leading-tight text-[#0b1d4d]">{c.title[lang]}</span>
                <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full text-white" style={{ background: QUESTIONS[c.q].color }} title={QUESTIONS[c.q].text[lang]}>
                  <Ico k={QUESTIONS[c.q].icon} size={13} />
                </span>
              </li>
            ),
          )}
          <li className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-[11.5px] font-bold text-[#3d4b6e]">
            {(Object.keys(QUESTIONS) as (keyof typeof QUESTIONS)[]).map((k) => (
              <span key={k} className="flex items-center gap-1">
                <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: QUESTIONS[k].color }} />
                {QUESTIONS[k].text[lang]}
              </span>
            ))}
          </li>
        </ol>
      );
    case "verdict":
      return (
        <div>
          <div className="grid grid-cols-2 gap-2">
            {w.cols.map((c, i) => {
              const t = TONE[c.tone];
              return (
                <div key={i} className="min-w-0 overflow-hidden rounded-[12px]" style={{ background: t.bg }}>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-extrabold" style={{ background: t.grad, color: t.text }}>
                    <img src={asset(c.tone === "usdt" ? "/usdt.png" : "/usdc.png")} alt="" className="h-[18px] w-[18px] rounded-full bg-white" />
                    {c.name}
                  </div>
                  <div className="px-3 pb-2 pt-1.5 text-[13.5px] leading-[1.35] text-[#0b1d4d]">
                    <p className="m-0">
                      <b className="text-[#12804f]">+ </b>
                      {c.good[lang]}
                    </p>
                    <p className="m-0 mt-1">
                      <b className="text-[#d42a20]">− </b>
                      {c.bad[lang]}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-2 flex items-center gap-2 rounded-[10px] bg-[#0b1d4d] px-3 py-2 text-[14px] font-bold text-white">
            <Ico k="lock" size={17} color="#9fd6ff" />
            {w.both[lang]}
          </div>
        </div>
      );
  }
}
