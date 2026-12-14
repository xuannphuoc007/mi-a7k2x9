"use client";
/**
 * The elevator shaft (desktop: a column down the left edge; phone: a strip under the top bar).
 * A seven-segment display shows the floor, a brass button panel jumps to any floor,
 * and two small gauges track FTT's price and how much customer money had gone down the pipe.
 */
import { chapters, STOPS, ui, type Hud } from "@/data/story";
import { fmtNum, type Lang } from "@/lib/i18n";
import { chapterStart } from "./App";

const INK = "#0b2a33";
const SEG: Record<string, string> = {
  "0": "abcdef", "1": "bc", "2": "abged", "3": "abgcd", "4": "fgbc", "5": "afgcd", "6": "afgedc", "7": "abc", "8": "abcdefg", "9": "abcdfg",
  B: "cdefg", R: "eg", G: "acdef", "-": "g", " ": "",
};

/** one seven-segment digit, w × 1.8w */
function Digit({ ch, w, on = "#5fcade" }: { ch: string; w: number; on?: string }) {
  const h = w * 1.8;
  const t = w * 0.16;
  const lit = SEG[ch] ?? "";
  const seg = (k: string, x: number, y: number, ww: number, hh: number) => <rect key={k} x={x} y={y} width={ww} height={hh} rx={t / 2} fill={lit.includes(k) ? on : "rgba(95,202,222,0.10)"} />;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden>
      {seg("a", t, 0, w - 2 * t, t)}
      {seg("b", w - t, t, t, h / 2 - 1.5 * t)}
      {seg("c", w - t, h / 2 + t / 2, t, h / 2 - 1.5 * t)}
      {seg("d", t, h - t, w - 2 * t, t)}
      {seg("e", 0, h / 2 + t / 2, t, h / 2 - 1.5 * t)}
      {seg("f", 0, t, t, h / 2 - 1.5 * t)}
      {seg("g", t, h / 2 - t / 2, w - 2 * t, t)}
    </svg>
  );
}

export function Display({ code, dir, w = 22 }: { code: string; dir: -1 | 0 | 1; w?: number }) {
  const chars = code.padStart(2, " ").split("");
  return (
    <div className="flex items-center gap-[5px] rounded-[6px] border-2 border-[#33525b] bg-[#061a20] px-2 py-1.5" aria-label={code}>
      <span className="w-[12px] text-center text-[13px] leading-none text-[#5fcade]" aria-hidden>
        {dir > 0 ? "▼" : dir < 0 ? "▲" : "·"}
      </span>
      {chars.map((c, i) => (
        <Digit key={i} ch={c} w={w} />
      ))}
    </div>
  );
}

function Gauge({ label, value, pct, red }: { label: string; value: string; pct: number; red: boolean }) {
  return (
    <div className="w-full">
      <div className="flex items-baseline justify-between gap-1 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#9fc3cb]">
        <span className="truncate">{label}</span>
      </div>
      <div className="mono mt-0.5 text-[14px] font-semibold tnum" style={{ color: red ? "#ff9a85" : "#bdeef6" }}>
        {value}
      </div>
      <div className="mt-1 h-[6px] w-full overflow-hidden rounded-[2px] bg-white/10">
        <div className={red ? "pipe-flow h-full" : "h-full bg-[#5fcade]"} style={{ width: `${pct}%`, transition: "width .7s" }} />
      </div>
    </div>
  );
}

export function hudParts(hud: Hud, lang: Lang) {
  const u = ui[lang];
  const f = hud.ftt;
  const fPct = f === null ? 0 : Math.min(100, Math.max(3, ((Math.log10(f) + 1) / 3) * 100));
  const fText = f === null ? u.none : lang === "vi" ? `${fmtNum(f, f < 1 ? 2 : f < 10 ? 1 : 0, lang)} $` : `$${fmtNum(f, f < 1 ? 2 : f < 10 ? 1 : 0, lang)}`;
  const d = hud.drained;
  const dPct = d === null ? 0 : Math.min(100, Math.max(3, (d / 8) * 100));
  const dText = d === null ? u.hidden : lang === "vi" ? `${fmtNum(d, d < 1 ? 1 : 0, lang)} tỷ $` : `$${fmtNum(d, d < 1 ? 1 : 0, lang)}B`;
  return { fPct, fText, fRed: f !== null && f < 10, dPct, dText, dRed: d !== null };
}

/** desktop shaft. pos = continuous position in STOPS (0 = roof). */
export function Shaft({ pos, code, dir, hud, ci, go, lang }: { pos: number; code: string; dir: -1 | 0 | 1; hud: Hud; ci: number; go: (i: number) => void; lang: Lang }) {
  const u = ui[lang];
  const h = hudParts(hud, lang);
  return (
    <aside className="fixed bottom-0 left-0 top-[52px] z-40 hidden w-[128px] flex-col items-center overflow-hidden border-r-[3px] border-[#0b2a33] bg-[#0b2a33] md:flex" aria-label={u.route}>
      {/* the shaft walls slide past as the car moves */}
      <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: "repeating-linear-gradient(180deg, transparent 0 calc(25vh - 6px), #1b3d47 calc(25vh - 6px) 25vh)", backgroundPosition: `0 ${-pos * 100}vh` }} />
      <div className="pointer-events-none absolute inset-y-0 left-[40px] w-[2px] bg-[#33525b]" />
      <div className="pointer-events-none absolute inset-y-0 right-[40px] w-[2px] bg-[#33525b]" />
      <div className="relative mt-3">
        <Display code={code} dir={dir} w={26} />
      </div>
      <div className="relative mt-4 flex w-full flex-col gap-3 px-3">
        <Gauge label={u.ftt} value={h.fText} pct={h.fPct} red={h.fRed} />
        <Gauge label={u.drainedShort} value={h.dText} pct={h.dPct} red={h.dRed} />
      </div>
      {/* brass button panel */}
      <div className="relative mt-auto mb-[70px] grid grid-cols-2 gap-2 rounded-[10px] border-2 border-[#33525b] bg-[#12333c] p-2.5">
        {[-1, ...chapters.map((_, i) => i)].map((i) => {
          const label = i < 0 ? "R" : chapters[i].code;
          const here = i === ci;
          return (
            <button
              key={i}
              onClick={() => go(i < 0 ? 0 : chapterStart(i))}
              title={i < 0 ? u.cover : `${label} · ${lang === "vi" ? chapters[i].room.vi : chapters[i].room.en}`}
              aria-label={i < 0 ? u.cover : `${label} · ${lang === "vi" ? chapters[i].vi : chapters[i].en}`}
              className="mono grid h-[38px] w-[38px] place-items-center rounded-full border-2 text-[13px] font-semibold transition-colors"
              style={{ borderColor: here ? "#5fcade" : "#b88a3a", background: here ? "#5fcade" : "radial-gradient(circle at 35% 30%, #f3d18a, #b88a3a)", color: INK, boxShadow: here ? "0 0 12px #5fcade" : "inset 0 -2px 0 rgba(0,0,0,.25)" }}
            >
              {label}
            </button>
          );
        })}
      </div>
      <div className="pointer-events-none absolute bottom-0 left-0 w-full" style={{ height: 3, background: "#5fcade", transform: `scaleX(${Math.min(1, pos / (STOPS.length - 1))})`, transformOrigin: "left" }} />
    </aside>
  );
}

/** phone strip: display + the two gauges in one row */
export function Strip({ code, dir, hud, lang }: { code: string; dir: -1 | 0 | 1; hud: Hud; lang: Lang }) {
  const u = ui[lang];
  const h = hudParts(hud, lang);
  return (
    <div className="fixed inset-x-0 top-[48px] z-40 flex h-[46px] items-center gap-3 border-b-[3px] border-[#0b2a33] bg-[#0b2a33] px-3 md:hidden">
      <Display code={code} dir={dir} w={12} />
      <div className="flex min-w-0 flex-1 gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between text-[10.5px] font-semibold text-[#9fc3cb]">
            <span>FTT</span>
            <span className="mono tnum" style={{ color: h.fRed ? "#ff9a85" : "#bdeef6" }}>{h.fText}</span>
          </div>
          <div className="mt-1 h-[5px] overflow-hidden rounded-[2px] bg-white/10"><div className="h-full bg-[#5fcade]" style={{ width: `${h.fPct}%`, background: h.fRed ? "#ff7a5c" : "#5fcade" }} /></div>
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between text-[10.5px] font-semibold text-[#9fc3cb]">
            <span>{u.drainedShort}</span>
            <span className="mono tnum" style={{ color: h.dRed ? "#ff9a85" : "#bdeef6" }}>{h.dText}</span>
          </div>
          <div className="mt-1 h-[5px] overflow-hidden rounded-[2px] bg-white/10"><div className="pipe-flow h-full" style={{ width: `${h.dPct}%` }} /></div>
        </div>
      </div>
    </div>
  );
}
