"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { chapters, cover, ui, boardAt, type Screen } from "@/data/story";
import { CAMS, TRAIL, SHADOW, type Cam } from "@/data/map";
import { useI18n } from "@/lib/i18n";
import { asset } from "@/lib/asset";
import { clamp, lerp, smooth } from "@/hooks/useTime";
import Blueprint, { Shadow } from "./Blueprint";
import { FLAT, type ScrollState } from "./App";

const nn = (n: number) => String(n).padStart(2, "0");
const screenAt = (i: number): Screen | null => (i <= 0 ? null : chapters[FLAT[i].ci].screens[FLAT[i].si]);
const camAt = (i: number): Cam => (i <= 0 ? CAMS.all : CAMS[screenAt(i)!.cam]);

function useViewport() {
  const [v, setV] = useState({ w: 1280, h: 800 });
  useEffect(() => {
    const on = () => setV({ w: window.innerWidth, h: window.innerHeight });
    on();
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return v;
}

/** pane = the part of the screen the blueprint is framed for; the card sits beside it (desktop) or under it (phone) */
function layout(w: number, h: number, phOverride?: number) {
  const desk = w >= 900;
  const top = desk ? 52 : 50;
  if (desk) {
    const cardW = Math.round(clamp(w * 0.4, 430, 600));
    return { desk, top, cardW, pane: { x: cardW, y: top, w: w - cardW, h: h - top } };
  }
  const ph = Math.round(phOverride ?? (h - top) * 0.41);
  return { desk, top, cardW: w, pane: { x: 0, y: top, w, h: ph } };
}

function Card({ s, ci, si, o, dy, desk, short = false, measure = false }: { s: Screen; ci: number; si: number; o: number; dy: number; desk: boolean; short?: boolean; measure?: boolean }) {
  const { lang } = useI18n();
  const x = s[lang];
  const u = ui[lang];
  const ch = chapters[ci];
  if (o <= 0.001) return null;
  return (
    <div
      className={measure ? "relative" : "absolute inset-0 flex flex-col"}
      style={measure ? undefined : { opacity: o, transform: `translateY(${dy}px)`, pointerEvents: o > 0.5 ? "auto" : "none" }}
      aria-hidden={measure ? true : o < 0.5}
      data-card={measure ? undefined : "1"}
    >
      <div className={desk ? "flex h-full flex-col justify-center px-8 py-8 xl:px-12" : "flex flex-col px-4 pb-2 pt-3"}>
        <div className="mono flex items-center gap-2 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#7cc4ef] min-[900px]:text-[13px]">
          <span className="rounded-[3px] bg-[#ff4545] px-1.5 py-[1px] text-[#07111f]">
            {u.file} {nn(ci + 1)}
          </span>
          <span className="truncate">
            {ch.room[lang]} · {nn(si + 1)}/03
          </span>
        </div>
        <div className={`mt-2 font-extrabold leading-[1.02] tracking-[-0.03em] tnum ${desk ? "text-[clamp(44px,4.6vw,72px)]" : short ? "text-[30px]" : "text-[clamp(32px,9.5vw,42px)]"} ${["xrp", "ten", "total", "fifty", "container", "fbi"].includes(s.scene) ? "text-[#ff5a5a]" : ["nets", "refill", "back"].includes(s.scene) ? "text-[#3ddc84]" : "text-[#f0b90b]"}`}>
          {x.big}
        </div>
        <h2 className={`mt-2 font-bold leading-[1.2] text-white ${desk ? "text-[clamp(23px,2vw,30px)]" : short ? "text-[18.5px]" : "text-[20px]"}`}>{x.head}</h2>
        <p className={`mt-2 leading-[1.5] text-[#cfdbe8] ${desk ? "text-[clamp(17px,1.35vw,20px)]" : short ? "text-[16px] leading-[1.42]" : "text-[16.5px]"}`}>{x.line}</p>
        <div className={`mt-3 grid gap-2.5 ${desk ? "min-[900px]:mt-5 min-[900px]:gap-3" : "grid-cols-2"}`}>
          {x.tags.map((t, i) => (
            <div key={i} className="tagcard relative rounded-[6px] border border-[#2a4466] bg-[#0f1d33] py-2 pl-3 pr-3 min-[900px]:py-2.5 min-[900px]:pl-4">
              <div className={`mono text-[12px] font-bold uppercase tracking-[0.08em] min-[900px]:text-[12.5px] ${i === 0 ? "text-[#7cc4ef]" : "text-[#ff8a8a]"}`}>{t.k}</div>
              <div className={`mt-0.5 leading-[1.4] text-[#e8eef5] ${desk ? "text-[16.5px]" : short ? "text-[14px]" : "text-[14.5px]"}`}>{t.t}</div>
            </div>
          ))}
        </div>
        {(x.name || x.note || s.portrait) && (
          <div className="mt-3 flex items-center gap-3">
            {s.portrait && <img src={asset(s.portrait === "cz" ? "/cz-four-art.png" : "/richard-teng.png")} alt={u.caption[s.portrait]} className={`${desk ? "h-[64px] w-[64px]" : "h-[44px] w-[44px]"} shrink-0 rounded-full grayscale-[35%]`} />}
            <div className="min-w-0">
              {s.portrait && <div className="text-[14px] font-semibold text-[#e8eef5]">{u.caption[s.portrait]}</div>}
              {x.name && <div className="mono text-[13px] text-[#7cc4ef] min-[900px]:text-[13.5px]">{x.name}</div>}
              {x.note && <div className="text-[13px] italic text-[#8ea3ba] min-[900px]:text-[13.5px]">{x.note}</div>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function CaseBoard({ flat, desk }: { flat: number; desk: boolean }) {
  const { lang } = useI18n();
  const u = ui[lang];
  const b = boardAt(flat);
  const rows: [string, string, string][] = [
    [u.thief, b.thief ? (desk ? u.named : u.namedShort) : desk ? u.unknown : "?", b.thief ? "#ff8a8a" : "#8ea3ba"],
    [u.taken, b.taken === 0 ? u.none : b.taken === 1 ? u.counting : desk ? u.takenVal : u.takenShort, b.taken ? "#ff8a8a" : "#8ea3ba"],
    [u.frozen, b.frozen ? u.frozenVal : u.none, b.frozen ? "#3ddc84" : "#8ea3ba"],
    [u.back, b.back === 0 ? u.none : b.back === 1 ? u.zero : desk ? u.backVal : u.backShort, b.back === 2 ? "#3ddc84" : "#8ea3ba"],
  ];
  if (!desk)
    return (
      <div className="pointer-events-none grid grid-cols-4 border-b border-[#1f3654] bg-[#050a13]/88">
        {rows.map(([k, v, c]) => (
          <div key={k} className="min-w-0 border-r border-[#1f3654] px-1.5 py-1 last:border-r-0">
            <div className="mono truncate text-[11px] font-semibold uppercase tracking-[0.04em] text-[#7cc4ef]">{k}</div>
            <div className="mono truncate text-[13.5px] font-bold leading-tight" style={{ color: c }}>
              {v}
            </div>
          </div>
        ))}
      </div>
    );
  return (
    <div className="pointer-events-none rounded-[6px] border border-[#2a4466] bg-[#060d19]/90 px-4 py-3">
      <div className="mono mb-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#7cc4ef]">{u.board}</div>
      <div className="grid grid-cols-[auto_auto] gap-x-4 gap-y-1">
        {rows.map(([k, v, c]) => (
          <div key={k} className="contents">
            <span className="mono text-[13px] font-semibold text-[#8ea3ba]">{k}</span>
            <span className="mono text-[14px] font-bold" style={{ color: c }}>
              {v}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** renders every phone card off-screen once to learn its height, so the map pane can take whatever is left */
function Measure({ w, short, onDone }: { w: number; short: boolean; onDone: (hs: number[]) => void }) {
  const { lang } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const run = () => onDone([0, ...[...el.children].map((c) => (c as HTMLElement).offsetHeight)]);
    run();
    // fonts may arrive later and change line breaks
    document.fonts?.ready.then(run).catch(() => {});
  }, [w, short, lang, onDone]);
  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute left-0 top-0 -z-10 opacity-0" style={{ width: w, visibility: "hidden" }}>
      {FLAT.slice(1).map((f, n) => (
        <Card key={n} s={chapters[f.ci].screens[f.si]} ci={f.ci} si={f.si} o={1} dy={0} desk={false} short={short} measure />
      ))}
    </div>
  );
}

export default function Stage({ st, reduced }: { st: ScrollState; reduced: boolean }) {
  const { lang } = useI18n();
  const { w, h } = useViewport();
  const { i, p, t, dark } = st;
  const last = FLAT.length - 1;
  const j = Math.min(last, i + 1);
  const moving = t > 0 && i < last;
  const desk0 = w >= 900;
  const short = !desk0 && h < 760;
  const [hs, setHs] = useState<number[]>([]);
  const onMeasured = useRef((v: number[]) => setHs(v)).current;
  const phFor = (n: number) => {
    const avail = h - 50;
    const ch = hs[n] || avail * 0.59;
    return clamp(avail - ch - (short ? 6 : 48), 150, avail * 0.5);
  };
  const kPh = !moving ? 0 : dark ? (t > 0.5 ? 1 : 0) : smooth(t);
  const L = layout(w, h, desk0 ? undefined : lerp(phFor(Math.max(1, i)), phFor(Math.max(1, j)), i === 0 ? 1 : kPh));
  // which screen's state the blueprint shows
  const shown = moving && t > 0.5 ? j : i;

  // camera: pans glide; blackouts cut while the screen is black
  const ca = camAt(i);
  const cb = camAt(j);
  const k = !moving ? 0 : dark ? (t > 0.5 ? 1 : 0) : smooth(t);
  const mob = L.desk ? 1 : 0.9;
  const vw = Math.exp(lerp(Math.log(ca.vw), Math.log(cb.vw), k)) * mob;
  const cx = lerp(ca.cx, cb.cx, k);
  const cy = lerp(ca.cy, cb.cy, k);
  const ppu = L.pane.w / vw;
  const fx = L.pane.x + L.pane.w / 2;
  const fy = L.pane.y + L.pane.h / 2;
  const vb = `${cx - fx / ppu} ${cy - fy / ppu} ${w / ppu} ${h / ppu}`;

  // flashlight: radius grows on wide shots; swings a little behind the camera while panning
  const wide = vw / mob > 1800;
  const base = Math.min(L.pane.w, L.pane.h);
  const r = base * (wide ? 0.9 : 0.6);
  const swing = moving && !dark && !reduced ? Math.sin(Math.PI * t) : 0;
  const dirx = (cb.cx - ca.cx) * ppu;
  const diry = (cb.cy - ca.cy) * ppu;
  const dl = Math.hypot(dirx, diry) || 1;
  const bx = fx + (dirx / dl) * swing * 70;
  const by = fy + (diry / dl) * swing * 40;

  // shadow figure
  const sa = SHADOW[i] ?? null;
  const sb = SHADOW[j] ?? null;
  const sk = !moving ? 0 : dark ? (t > 0.5 ? 1 : 0) : smooth(clamp((t - 0.15) / 0.7));
  let shadowPos: [number, number] | null = null;
  let shadowO = 1;
  if (sa && sb) shadowPos = [lerp(sa[0], sb[0], sk), lerp(sa[1], sb[1], sk)];
  else if (sa) [shadowPos, shadowO] = [sa, 1 - sk];
  else if (sb) [shadowPos, shadowO] = [sb, sk];

  // the trail; the newest piece draws itself as you read
  const trail = TRAIL.filter((tr) => tr.from <= shown).map((tr) => {
    let dk = 1;
    if (!reduced) {
      if (tr.from === i && shown === i) dk = clamp(0.2 + p * 2.4);
      else if (tr.from === j && shown === j) dk = clamp((t - 0.5) * 2) * 0.2;
    }
    return { ...tr, dk };
  });

  // blackout between chapters
  const black = moving && dark ? (t < 0.3 ? t / 0.3 : t > 0.72 ? (1 - t) / 0.28 : 1) : 0;
  const nextCh = FLAT[j].ci;
  const typed = moving && dark ? clamp((t - 0.25) / 0.35) : 0;

  // cards
  const sA = screenAt(i);
  const sB = screenAt(j);
  const oA = moving ? (dark ? clamp(1 - t / 0.25) : clamp(1 - t * 2.4)) : 1;
  const oB = moving ? (dark ? clamp((t - 0.78) / 0.22) : clamp((t - 0.55) / 0.35)) : 0;

  // cover
  const isCover = i === 0;
  const coverO = isCover ? (moving ? clamp(1 - t / 0.3) : 1) : 0;
  const c = cover[lang];
  const u = ui[lang];

  const titleCh = chapters[nextCh] ?? chapters[0];
  const titleText = titleCh ? (lang === "vi" ? titleCh.vi : titleCh.en) : "";

  return (
    <div className="fixed inset-0 z-10 overflow-hidden bg-[#03060c]">
      {!desk0 && <Measure w={w} short={short} onDone={onMeasured} />}
      {/* the blueprint */}
      <svg className="absolute inset-0 h-full w-full" viewBox={vb} preserveAspectRatio="none" aria-hidden>
        <Blueprint flat={shown} lang={lang} ppu={ppu} wide={wide} scene={shown > 0 ? screenAt(shown)!.scene : "cover"} />
        <g filter="url(#glow)">
          {trail.map((tr, n) => (
            <polyline key={n} points={tr.pts.map((q) => q.join(",")).join(" ")} fill="none" stroke="#ff4545" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tr.dk} />
          ))}
        </g>
        {shadowPos && shown > 0 && (
          <g opacity={shadowO}>
            <Shadow x={shadowPos[0]} y={shadowPos[1]} named={shown >= 22} fs={Math.max(22, 15.5 / ppu)} lang={lang} />
          </g>
        )}
      </svg>

      {/* flashlight */}
      <div
        className={`pointer-events-none absolute ${reduced ? "" : isCover ? "sweep" : "wobble"}`}
        style={{
          left: -w,
          top: -h,
          width: w * 3,
          height: h * 3,
          background: `radial-gradient(circle ${r}px at ${w + (isCover ? w * 0.62 : bx)}px ${h + (isCover ? h * 0.5 : by)}px, rgba(2,5,11,0) 0%, rgba(2,5,11,0.08) 45%, rgba(2,5,11,0.78) 82%, rgba(2,5,11,0.93) 100%)`,
        }}
      />
      {/* fog + grain */}
      <div className={`pointer-events-none absolute inset-0 ${reduced ? "" : "fog"}`} />
      <div className={`pointer-events-none absolute inset-0 grain ${reduced ? "" : "grain-move"}`} style={{ backgroundImage: `url(${asset("/grain.png")})` }} />

      {/* case board */}
      {!isCover && (
        <div className="absolute" style={L.desk ? { right: 18, bottom: 18 } : { left: 0, right: 0, top: L.pane.y }}>
          <CaseBoard flat={shown} desk={L.desk} />
        </div>
      )}

      {/* the card */}
      {!isCover || moving ? (
        <div
          className="absolute overflow-hidden"
          style={
            L.desk
              ? { left: 0, top: L.top, width: L.cardW, bottom: 0, background: "linear-gradient(90deg, rgba(5,10,19,0.97) 0%, rgba(5,10,19,0.95) 88%, rgba(5,10,19,0) 100%)" }
              : { left: 0, right: 0, top: L.pane.y + L.pane.h, bottom: 0, background: "#050a13", borderTop: "1px solid #1f3654" }
          }
        >
          {sA && i > 0 && <Card s={sA} ci={FLAT[i].ci} si={FLAT[i].si} o={oA} dy={reduced ? 0 : (1 - oA) * -14} desk={L.desk} short={short} />}
          {sB && moving && <Card s={sB} ci={FLAT[j].ci} si={FLAT[j].si} o={oB} dy={reduced ? 0 : (1 - oB) * 16} desk={L.desk} short={short} />}
        </div>
      ) : null}

      {/* cover */}
      {coverO > 0 && (
        <div className="absolute inset-0 flex items-end min-[900px]:items-center" style={{ opacity: coverO }}>
          <div className="pointer-events-none absolute inset-0" style={{ background: L.desk ? "linear-gradient(90deg, rgba(3,6,12,0.96) 0%, rgba(3,6,12,0.9) 38%, rgba(3,6,12,0.35) 55%, rgba(3,6,12,0) 66%)" : "linear-gradient(0deg, rgba(3,6,12,0.97) 0%, rgba(3,6,12,0.94) 76%, rgba(3,6,12,0.55) 88%, rgba(3,6,12,0.1) 100%)" }} />
          <div className="relative w-full px-5 pb-9 min-[900px]:max-w-[720px] min-[900px]:px-14 min-[900px]:pb-0">
            <div className="mono text-[12.5px] font-semibold uppercase tracking-[0.16em] text-[#7cc4ef] min-[900px]:text-[13.5px]">{c.kicker}</div>
            <h1 className="flicker mt-3 text-[44px] font-extrabold leading-[0.98] tracking-[-0.035em] text-white min-[900px]:text-[84px]">{c.title}</h1>
            <p className="mt-4 text-[21px] font-bold leading-snug text-[#f0b90b] min-[900px]:text-[27px]">{c.head}</p>
            <p className="mt-3 max-w-[600px] text-[16.5px] leading-[1.55] text-[#cfdbe8] min-[900px]:text-[18.5px]">{c.line}</p>
            <div className="mt-5 flex flex-wrap items-end gap-x-6 gap-y-3">
              <div>
                <div className="text-[40px] font-extrabold leading-none tracking-[-0.03em] text-[#ff5a5a] tnum min-[900px]:text-[56px]">{c.big}</div>
                <div className="mono mt-1 text-[13px] text-[#8ea3ba]">{c.bigNote}</div>
              </div>
              <div className="rounded-[4px] border border-[#2a4466] bg-[#060d19] px-3 py-2">
                <div className="mono text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#7cc4ef]">{c.suspect}</div>
                <div className="mt-1 flex items-center gap-2">
                  <span className="inline-block h-[18px] w-[150px] bg-[#e8eef5]" />
                  <span className="mono text-[13px] text-[#8ea3ba]">{u.unknown}</span>
                </div>
              </div>
            </div>
            <p className="mt-5 max-w-[600px] text-[15.5px] leading-relaxed text-[#9fb4ca] min-[900px]:text-[16.5px]">{c.why}</p>
            <div className="mono mt-5 text-[13.5px] font-semibold text-[#e8eef5]">
              <span className="blink mr-2">▼</span>
              {c.cta}
              <span className="block pl-6 text-[#8ea3ba] min-[900px]:ml-2 min-[900px]:inline min-[900px]:pl-0">{c.read}</span>
            </div>
          </div>
        </div>
      )}

      {/* blackout + case file title */}
      {black > 0 && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#010204]" style={{ opacity: black }}>
          <div className="px-6 text-center">
            <div className="mono text-[14px] font-semibold uppercase tracking-[0.3em] text-[#ff4545]">
              {u.file} {nn(nextCh + 1)} / {nn(chapters.length)}
            </div>
            <div className="mt-4 text-[34px] font-extrabold leading-tight tracking-[-0.02em] text-white min-[900px]:text-[60px]">
              {titleText.slice(0, Math.ceil(titleText.length * typed))}
              <span className="blink text-[#ff4545]">▌</span>
            </div>
            <div className="mono mt-4 text-[15px] text-[#7cc4ef] min-[900px]:text-[17px]" style={{ opacity: clamp((typed - 0.6) / 0.4) }}>
              {titleCh?.date[lang]} · {titleCh?.room[lang]}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
