"use client";
import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { chapters, cover, ui, QUESTIONS } from "@/data/story";
import { useI18n } from "@/lib/i18n";
import { asset } from "@/lib/asset";
import WidgetView, { TONE, Ico } from "./Widgets";
import { TOP_H, TICK_H, accentOf, type Geo } from "@/lib/layout";

const nn = (n: number) => String(n).padStart(2, "0");

/** shrinks its content (CSS zoom) when a small screen can't hold the whole bulletin, so nothing is ever cut off */
function Fit({ children, deps, className, style }: { children: ReactNode; deps: unknown[]; className?: string; style?: CSSProperties }) {
  const box = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(1);
  useLayoutEffect(() => {
    const b = box.current;
    const i = inner.current;
    if (!b || !i) return;
    i.style.zoom = "1";
    const need = i.scrollHeight;
    const have = b.clientHeight;
    const z = need > have ? Math.max(0.72, have / need) : 1;
    i.style.zoom = String(z);
    setK(z);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return (
    <div ref={box} className="min-h-0 flex-1 overflow-hidden">
      <div ref={inner} className={className} style={{ ...style, zoom: k }}>
        {children}
      </div>
    </div>
  );
}

function Frame({ geo, alpha, shift, dark, children }: { geo: Geo; alpha: number; shift: number; dark?: boolean; children: ReactNode }) {
  const outer: CSSProperties = geo.mobile
    ? { position: "fixed", left: 0, right: 0, top: TOP_H + geo.mapH, bottom: TICK_H, zIndex: 20, display: "flex", flexDirection: "column" }
    : { position: "fixed", right: 24, top: TOP_H + 18, bottom: TICK_H + 18, width: geo.panelW, zIndex: 20, display: "flex", flexDirection: "column", justifyContent: "center" };
  const card: CSSProperties = geo.mobile
    ? {
        flex: 1,
        minHeight: 0,
        borderRadius: "22px 22px 0 0",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        boxShadow: "0 -10px 30px rgba(0,0,0,0.35)",
        background: dark ? "linear-gradient(180deg,#0e2763,#0a1a45)" : "#fff",
      }
    : {
        maxHeight: "100%",
        borderRadius: 20,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
        background: dark ? "rgba(9,24,62,0.86)" : "#fff",
        backdropFilter: dark ? "blur(10px)" : undefined,
        border: dark ? "1px solid rgba(255,255,255,0.16)" : undefined,
      };
  return (
    <div style={outer}>
      <div style={{ ...card, opacity: alpha, transform: `translateY(${shift}px)` }}>{children}</div>
    </div>
  );
}

export function CoverCard({ geo, alpha, shift }: { geo: Geo; alpha: number; shift: number }) {
  const { lang } = useI18n();
  const c = cover[lang];
  const m = geo.mobile;
  return (
    <Frame geo={geo} alpha={alpha} shift={shift} dark>
      <Fit deps={[lang, geo.vw, geo.vh]} className={m ? "flex flex-col px-[18px] pb-12 pt-4" : "flex flex-col px-8 pb-7 pt-8"} style={{ animation: "rise .6s ease-out both" }}>
        <span className="cond self-start rounded-[4px] bg-[#ffd54a] px-2 py-[3px] text-[12px] font-black tracking-[0.1em] text-[#0b1d4d] md:text-[13px]">{c.kicker}</span>
        <h1 className={`cond m-0 mt-3 font-black uppercase leading-[1.04] tracking-[-0.005em] text-white ${m ? (geo.compact ? "text-[38px]" : "text-[44px]") : "text-[64px]"}`}>{c.head}</h1>
        <p className={`m-0 mt-3 leading-[1.5] text-[#d6e2ff] ${m ? "text-[15.5px]" : "text-[18px]"}`}>{c.line}</p>
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          {(["usdt", "usdc"] as const).map((k) => (
            <div key={k} className="flex items-center gap-2.5 rounded-[12px] px-3 py-2.5" style={{ background: TONE[k].grad, boxShadow: "0 8px 18px rgba(0,0,0,0.3)" }}>
              <img src={asset(`/${k}.png`)} alt={k.toUpperCase()} className="h-[30px] w-[30px] rounded-full bg-white" />
              <div className="min-w-0">
                <div className="text-[12px] font-bold text-white/90">{k === "usdt" ? (lang === "vi" ? "Trạm USDT · Tether" : "USDT station · Tether") : lang === "vi" ? "Trạm USDC · Circle" : "USDC station · Circle"}</div>
                <div className="cond text-[26px] font-black leading-none text-white">{lang === "vi" ? "1,00 đô" : "$1.00"}</div>
              </div>
            </div>
          ))}
        </div>
        <div className={`nudge flex items-center justify-center gap-2 text-[14px] font-bold text-[#ffd54a] ${m ? "mt-5" : "mt-6"}`}>
          {ui[lang].scroll}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden>
            <path d="M6 9l6 6 6-6" />
          </svg>
        </div>
      </Fit>
    </Frame>
  );
}

export default function Bulletin({ geo, ci, si, alpha, shift, reduced }: { geo: Geo; ci: number; si: number; alpha: number; shift: number; reduced: boolean }) {
  const { lang } = useI18n();
  const ch = chapters[ci];
  const sc = ch.screens[si];
  const c = sc[lang];
  const m = geo.mobile;
  const storm = sc.radar.storm;
  const accent = accentOf(storm?.kind, storm?.power);
  const strip = ch.who === "usdt" ? TONE.usdt.grad : ch.who === "usdc" ? TONE.usdc.grad : "linear-gradient(90deg,#13875f,#1f66b8)";
  const logos = ch.who === "both" ? ["usdt", "usdc"] : [ch.who];
  return (
    <Frame geo={geo} alpha={alpha} shift={shift}>
      <div className="flex shrink-0 items-center gap-2 px-4 py-2 text-white md:px-6 md:py-2.5" style={{ background: strip }}>
        <span className="flex shrink-0 -space-x-1.5">
          {logos.map((l) => (
            <img key={l} src={asset(`/${l}.png`)} alt={l.toUpperCase()} className="h-[20px] w-[20px] rounded-full bg-white ring-2 ring-white/70" />
          ))}
        </span>
        <span className="cond min-w-0 truncate text-[14px] font-black uppercase tracking-[0.04em] md:text-[15px]">
          {ui[lang].bulletin} {nn(ci + 1)} · {ch.title[lang]}
        </span>
        <span className="ml-auto flex shrink-0 items-center gap-1.5">
          <span className="mono text-[11.5px] font-bold text-white/90">{ch.date[lang]}</span>
          <span className="flex gap-1">
            {ch.screens.map((_, k) => (
              <span key={k} className="h-[7px] w-[7px] rounded-full" style={{ background: k === si ? "#fff" : "rgba(255,255,255,0.4)" }} />
            ))}
          </span>
        </span>
      </div>
      <Fit
        deps={[ci, si, lang, geo.vw, geo.vh]}
        className={`flex flex-col text-[#0b1d4d] ${m ? (geo.compact ? "gap-2 px-[18px] pb-11 pt-3" : "gap-2.5 px-[18px] pb-12 pt-3.5") : "gap-3 px-6 pb-6 pt-5"}`}
        style={{ animation: reduced ? undefined : "rise .5s ease-out both" }}
      >
        {(si === 0 && ch.bridge) || ch.q ? (
          <div className="flex flex-col gap-1.5">
            {si === 0 && ch.bridge && (
              <p className={`m-0 border-l-0 font-semibold italic leading-snug text-[#56658a] ${m ? "text-[13.5px]" : "text-[15px]"}`}>
                <span className="not-italic">↪ </span>
                {ch.bridge[lang]}
              </p>
            )}
            {ch.q && (
              <span className="inline-flex items-center gap-1.5 self-start rounded-full px-2.5 py-[3px] text-[12px] font-extrabold text-white" style={{ background: QUESTIONS[ch.q].color }}>
                <Ico k={QUESTIONS[ch.q].icon} size={13} />
                {QUESTIONS[ch.q].text[lang]}
              </span>
            )}
          </div>
        ) : null}
        <div className={`cond font-black uppercase leading-[1.02] tnum ${m ? (geo.compact ? "text-[36px]" : "text-[42px]") : "text-[60px]"}`} style={{ color: accent }}>
          {c.big}
        </div>
        <h2 className={`m-0 font-extrabold leading-[1.22] ${m ? "text-[19px]" : "text-[24px]"}`}>{c.head}</h2>
        <p className={`m-0 leading-[1.5] text-[#2e3b5e] ${m ? (geo.compact ? "text-[14.5px]" : "text-[15.5px]") : "text-[17px]"}`}>{c.line}</p>
        {c.note && !geo.compact && (
          <div className="flex items-start gap-2.5 rounded-[12px] bg-[#fff6d6] px-3 py-2">
            <span className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full bg-[#ffb400] text-[13px] font-extrabold text-[#0b1d4d]">T</span>
            <span className="text-[13.5px] font-medium leading-snug text-[#4a3b00]">{c.note}</span>
          </div>
        )}
        <div className={m ? "mt-0.5" : "mt-1"}>
          <WidgetView w={sc.widget} lang={lang} reduced={reduced} />
        </div>
        {sc.link && (
          <a href={sc.link.href} className="self-start rounded-[8px] bg-[#0b1d4d] px-3 py-1.5 text-[13.5px] font-bold text-white no-underline hover:bg-[#1b3478]">
            {sc.link.label[lang]}
          </a>
        )}
      </Fit>
    </Frame>
  );
}
