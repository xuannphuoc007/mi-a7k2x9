"use client";
/** Everything that sits on the felt above the bet slip. All driven by p (0..1 while the stop holds). */
import { useI18n, type Lang } from "@/lib/i18n";
import type { Visual } from "@/data/story";
import { asset } from "@/lib/asset";
import { useIsMobile } from "@/hooks/useMedia";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (k: number) => 1 - Math.pow(1 - clamp(k), 3);
/** staggered entrance: element j of m */
const at = (p: number, j: number, m: number, reduced: boolean) => (reduced ? 1 : ease(p * (m + 1.2) - j * 0.8));

const SCRAM = "7♠3♥9♦$4♣8201%";
function scramble(target: string, k: number): string {
  if (k >= 1) return target;
  const lock = Math.floor(target.length * k);
  return target
    .split("")
    .map((ch, i) => (i < lock || ch === " " || ch === "," || ch === "." ? ch : SCRAM[(i * 5 + Math.floor(k * 60)) % SCRAM.length]))
    .join("");
}

function Plaque({ children, red = false }: { children: React.ReactNode; red?: boolean }) {
  return (
    <div
      className={`mono rounded-md px-3 py-1 text-[13px] font-extrabold tracking-wide md:text-[15px] ${
        red ? "bg-[var(--velvet)] text-[#ffd9d2] ring-1 ring-[#a03a2e]" : "bg-[rgba(4,22,16,0.72)] text-[var(--gold-hi)] ring-1 ring-[var(--gold-dim)]"
      }`}
    >
      {children}
    </div>
  );
}

/* ----------------------------------------------------------------- */
export default function Stagepiece({ v, p, reduced }: { v: Visual; p: number; reduced: boolean }) {
  const { lang } = useI18n();
  const mobile = useIsMobile();

  switch (v.kind) {
    case "bigword": {
      const k = at(p, 0, 1, reduced);
      return (
        <div className="flex h-full flex-col items-center justify-center gap-3 px-4 text-center">
          <div
            className="serif goldtext text-balance font-black leading-[1.02]"
            style={{ fontSize: mobile ? 44 : 92, opacity: k, transform: `scale(${0.92 + 0.08 * k})`, textShadow: "0 24px 60px rgba(0,0,0,0.5)" }}
          >
            {v.word[lang]}
          </div>
          {v.sub && (
            <div className="text-[15px] font-medium italic text-[#cfe0d4] md:text-[18px]" style={{ opacity: at(p, 1, 2, reduced) }}>
              {v.sub[lang]}
            </div>
          )}
        </div>
      );
    }

    case "coin": {
      const k = at(p, 0, 2, reduced);
      const k2 = at(p, 1, 2, reduced);
      const size = mobile ? 132 : 230;
      return (
        <div className="flex h-full flex-col items-center justify-center gap-4 px-4">
          <div className="relative" style={{ opacity: k, transform: `translateY(${(1 - k) * 20}px) rotate(${(1 - k) * -8}deg)` }}>
            <img src={asset(v.img)} alt={v.name} style={{ width: size, height: size, filter: "drop-shadow(0 22px 40px rgba(0,0,0,0.55))" }} />
            <span className="coinshine" style={{ width: size, height: size }} />
            {v.drop && (
              <div
                className="mono absolute -right-5 -top-3 rotate-[8deg] rounded-lg bg-[var(--red)] px-2.5 py-1 text-[16px] font-extrabold text-white shadow-lg md:text-[20px]"
                style={{ opacity: k2 }}
              >
                {v.drop[lang]}
              </div>
            )}
          </div>
          <div className="flex flex-col items-center gap-1.5" style={{ opacity: k2, transform: `translateY(${(1 - k2) * 12}px)` }}>
            {v.from && <Plaque>{v.from[lang]}</Plaque>}
            {v.to && <Plaque red={!!v.drop}>{v.to[lang]}</Plaque>}
          </div>
        </div>
      );
    }

    case "coins2": {
      const kA = at(p, 0, 2, reduced);
      const kB = at(p, 1, 2, reduced);
      const size = mobile ? 112 : 200;
      return (
        <div className="flex h-full items-center justify-center gap-4 px-4 md:gap-10">
          {[
            { img: v.a, tag: v.tagA, k: kA, rot: -6 },
            { img: v.b, tag: v.tagB, k: kB, rot: 7 },
          ].map((c, i) => (
            <div key={i} className="flex flex-col items-center gap-3" style={{ opacity: c.k, transform: `translateY(${(1 - c.k) * 26}px) rotate(${c.rot * (1 - 0.3 * c.k)}deg)` }}>
              <span className="relative inline-block">
                <img src={asset(c.img)} alt="" style={{ width: size, height: size, filter: "drop-shadow(0 20px 36px rgba(0,0,0,0.55))" }} />
                <span className="coinshine" />
              </span>
              <Plaque>{c.tag[lang]}</Plaque>
            </div>
          ))}
        </div>
      );
    }

    case "slots": {
      return (
        <div className="flex h-full items-center justify-center px-4">
          <div className="board w-full max-w-3xl px-4 py-3.5 md:px-8 md:py-7">
            <div className="mono mb-2.5 text-center text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--gold-dim)] md:mb-4 md:text-[12px]"><span className="starpulse">★ ★ ★</span></div>
            <div className={`grid grid-cols-1 gap-3 md:gap-5 ${v.reels.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
              {v.reels.map((r, i) => {
                const k = at(p, i, v.reels.length + 1, reduced);
                return (
                  <div key={i} className="flex flex-col items-center gap-2">
                    <div className="slot-win w-full px-2 py-2 text-center md:py-5">
                      <span className={`mono text-[23px] font-extrabold tnum md:text-[40px] ${r.red ? "text-[#b3261e]" : "text-[#1d5c3f]"}`}>
                        {scramble(r.value[lang], k)}
                      </span>
                    </div>
                    <div className="text-center text-[13px] font-semibold text-[#e2d7b8] md:text-[14.5px]">{r.label[lang]}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      );
    }

    case "chips": {
      const kL = at(p, 0, 3, reduced);
      const kR = at(p, 1, 3, reduced);
      const kP = at(p, 2, 3, reduced);
      const Stack = ({ n, color, k, h }: { n: number; color: string; k: number; h: number }) => (
        <div className="flex flex-col-reverse items-center" style={{ height: h }}>
          {Array.from({ length: n }).map((_, i) => (
            <span
              key={i}
              className="chip -mt-[9px] block first:mt-0"
              style={{ width: mobile ? 56 : 84, height: mobile ? 16 : 22, ["--c" as string]: color, opacity: k * (i + 2) > i + 1 ? 1 : 0, transition: "opacity .12s" }}
            />
          ))}
        </div>
      );
      const H = mobile ? 150 : 220;
      return (
        <div className="flex h-full flex-col items-center justify-center gap-4 px-4">
          <div className="flex items-end gap-8 md:gap-20">
            <div className="flex flex-col items-center gap-2">
              <Stack n={mobile ? 10 : 12} color="#caa43a" k={kL} h={H} />
              <div className="mono text-[17px] font-extrabold text-[var(--gold-hi)] md:text-[22px]">{v.left.n[lang]}</div>
              <div className="text-[13px] text-[#cfe0d4]">{v.left.label[lang]} · <b className="text-[#7fd6a4]">{v.left.sub[lang]}</b></div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Stack n={3} color="#c23b2e" k={kR} h={H} />
              <div className="mono text-[17px] font-extrabold text-[#ff9f93] md:text-[22px]">{v.right.n[lang]}</div>
              <div className="text-[13px] text-[#cfe0d4]">{v.right.label[lang]} · <b className="text-[#ff9f93]">{v.right.sub[lang]}</b></div>
            </div>
          </div>
          <div style={{ opacity: kP }}>
            <Plaque red>{v.plate[lang]}</Plaque>
          </div>
        </div>
      );
    }

    case "dinner": {
      const k = at(p, 0, 2, reduced);
      const k2 = at(p, 1, 2, reduced);
      const R = mobile ? 86 : 170;
      const seats = 14;
      return (
        <div className="flex h-full flex-col items-center justify-center gap-4 px-4">
          <div className="relative" style={{ width: R * 2 + 40, height: R * 2 + 40, opacity: k, transform: `scale(${0.9 + 0.1 * k})` }}>
            {/* table */}
            <div
              className="absolute inset-5 rounded-full"
              style={{
                background: "radial-gradient(circle at 50% 36%, #1b7a58, #0e4d38 62%, #093527 100%)",
                border: "7px solid #7a5516",
                outline: "3px solid var(--gold-dim)",
                boxShadow: "0 30px 70px rgba(0,0,0,0.6), inset 0 10px 50px rgba(0,0,0,0.45), inset 0 -4px 24px rgba(255,255,255,0.06)",
              }}
            />
            {/* plates */}
            {Array.from({ length: seats }).map((_, i) => {
              const a = (i / seats) * Math.PI * 2;
              return (
                <span
                  key={i}
                  className="absolute rounded-full"
                  style={{
                    width: mobile ? 17 : 24,
                    height: mobile ? 17 : 24,
                    left: R + 20 + Math.cos(a) * (R - 4) - (mobile ? 8 : 12),
                    top: R + 20 + Math.sin(a) * (R - 4) - (mobile ? 8 : 12),
                    background: "radial-gradient(circle at 35% 30%, #fffdf4, #ded3b4)",
                    boxShadow: "0 3px 6px rgba(0,0,0,0.4)",
                    opacity: at(p, 1 + (i % 5) * 0.2, 4, reduced),
                  }}
                />
              );
            })}
            {/* centerpiece */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="rounded-lg bg-[rgba(4,22,16,0.8)] px-4 py-2.5 text-center ring-1 ring-[var(--gold-dim)]">
                <div className="serif text-[26px] font-black leading-none text-[var(--gold-hi)] md:text-[38px]">{v.seats[lang]}</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-center gap-1.5" style={{ opacity: k2 }}>
            <Plaque>{v.tag[lang]}</Plaque>
            <Plaque red>{v.price[lang]}</Plaque>
          </div>
        </div>
      );
    }

    case "portrait": {
      const k = at(p, 0, 2, reduced);
      const k2 = at(p, 1, 2, reduced);
      const w = v.wide ? (mobile ? 210 : 300) : mobile ? 180 : 250;
      return (
        <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
          <div
            className="overflow-hidden rounded-xl"
            style={{
              width: w,
              border: "6px solid var(--gold)",
              outline: "3px solid #6b531a",
              boxShadow: "0 26px 60px rgba(0,0,0,0.6)",
              opacity: k,
              transform: `translateY(${(1 - k) * 18}px)`,
            }}
          >
            <img src={asset(v.img)} alt={v.name[lang]} className="block w-full object-cover" style={{ maxHeight: mobile ? 200 : 300, objectPosition: "top" }} />
          </div>
          <div className="flex flex-col items-center gap-1.5" style={{ opacity: k2 }}>
            <div className="serif text-[18px] font-bold text-[var(--gold-hi)] md:text-[22px]">{v.name[lang]}</div>
            <Plaque>{v.plaque[lang]}</Plaque>
          </div>
        </div>
      );
    }

    case "poster": {
      const k = at(p, 0, 1, reduced);
      return (
        <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
          <img
            src={asset(v.img)}
            alt=""
            className="rounded-xl"
            style={{ maxWidth: mobile ? "88%" : 520, border: "6px solid var(--gold)", boxShadow: "0 26px 60px rgba(0,0,0,0.6)", opacity: k }}
          />
          <Plaque>{v.caption[lang]}</Plaque>
        </div>
      );
    }

    case "scales": {
      const k = at(p, 0, 2, reduced);
      const kT = at(p, 1, 2, reduced);
      const W = mobile ? 262 : 480;
      const Pan = ({ label, sub, gold }: { label: string; sub: string; gold: boolean }) => (
        <div className="flex flex-col items-center gap-1">
          <div
            className="flex items-center justify-center rounded-b-[60px] px-4 pb-4 pt-2"
            style={{
              width: W * 0.36,
              minHeight: mobile ? 46 : 72,
              background: gold ? "linear-gradient(180deg,#f1d27a,#b98a1e)" : "linear-gradient(180deg,#e0695f,#8e1f20)",
              boxShadow: "inset 0 -8px 16px rgba(0,0,0,0.3), 0 14px 30px rgba(0,0,0,0.45)",
            }}
          >
            <span className="mono whitespace-nowrap text-[15px] font-extrabold text-[#241b10] tnum md:text-[26px]" style={{ color: gold ? "#241b10" : "#fff" }}>
              {label}
            </span>
          </div>
          <div className="text-[13px] font-semibold text-[#cfe0d4] md:text-[14.5px]">{sub}</div>
        </div>
      );
      return (
        <div className="flex h-full flex-col items-center justify-center gap-2 px-4" style={{ opacity: k }}>
          {/* beam */}
          <div className="relative flex flex-col items-center">
            <div className="h-4 w-2 rounded bg-[var(--gold-dim)] md:h-6" />
            <div className="h-2.5 rounded-full bg-gradient-to-r from-[#8a6a1c] via-[var(--gold)] to-[#8a6a1c]" style={{ width: W, boxShadow: "0 8px 20px rgba(0,0,0,0.4)" }} />
            <div className="absolute left-0 top-7 flex w-full justify-between px-2">
              <div className="h-10 w-0.5 bg-[var(--gold-dim)] md:h-14" />
              <div className="h-10 w-0.5 bg-[var(--gold-dim)] md:h-14" />
            </div>
          </div>
          <div className="mt-8 flex justify-between md:mt-12" style={{ width: W + 40 }}>
            <Pan label={v.left[lang]} sub={v.subL[lang]} gold />
            <Pan label={v.right[lang]} sub={v.subR[lang]} gold={false} />
          </div>
          <div className="mt-3 h-8 w-3 rounded bg-gradient-to-b from-[var(--gold-dim)] to-[#5a4512] md:h-20" />
          <div className="h-3 w-40 rounded-full bg-[#5a4512] md:w-56" style={{ boxShadow: "0 10px 24px rgba(0,0,0,0.5)" }} />
          <div className="mt-2 text-[13px] italic text-[#b8cabc]" style={{ opacity: kT }}>
            {lang === "vi" ? "Cân thăng bằng tuyệt đối." : "Perfectly balanced."}
          </div>
        </div>
      );
    }

    case "gauge": {
      const k = reduced ? 1 : ease(clamp(p * 1.6));
      const a0 = -80; // needle angle at 1.00
      const a1 = 62; // at 0.94
      const ang = a0 + (a1 - a0) * k;
      const R = mobile ? 120 : 180;
      return (
        <div className="flex h-full flex-col items-center justify-center gap-4 px-4">
          <div className="relative" style={{ width: R * 2, height: R + 30 }}>
            <div
              className="absolute inset-x-0 top-0 overflow-hidden rounded-t-full"
              style={{
                height: R,
                background: "conic-gradient(from 270deg at 50% 100%, #2f9e63 0deg, #2f9e63 60deg, #e8b931 95deg, #e0322c 140deg, #8e1f20 180deg, transparent 180deg)",
                border: "6px solid var(--gold-dim)",
                borderBottom: "none",
                boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
              }}
            />
            <div className="absolute inset-x-0 top-0 rounded-t-full" style={{ height: R, background: "radial-gradient(circle at 50% 100%, #0a2f23 46%, transparent 47%)" }} />
            {/* ticks */}
            <div className="mono absolute left-3 text-[13px] font-bold text-[#9fe0ba]" style={{ top: R * 0.52 }}>
              {v.from}
            </div>
            <div className="mono absolute right-2 text-[13px] font-bold text-[#ff9f93]" style={{ top: R * 0.52 }}>
              {v.to}
            </div>
            {/* needle */}
            <div className="absolute" style={{ left: "50%", bottom: 28, width: 4, height: R * 0.72, background: "#f7efdc", transformOrigin: "50% 100%", transform: `translateX(-50%) rotate(${ang}deg)`, borderRadius: 4, boxShadow: "0 0 10px rgba(0,0,0,0.6)" }} />
            <div className="absolute left-1/2 -translate-x-1/2 rounded-full bg-[var(--gold)]" style={{ bottom: 18, width: 26, height: 26, boxShadow: "0 4px 10px rgba(0,0,0,0.5)" }} />
            <div className="mono absolute inset-x-0 text-center text-[30px] font-extrabold text-[#ff9f93] tnum md:text-[40px]" style={{ bottom: -26 }}>
              {(1 - (1 - 0.94) * k).toFixed(2).replace(".", lang === "vi" ? "," : ".")} $
            </div>
          </div>
          <div className="mt-6">
            <Plaque red>{v.label[lang]}</Plaque>
          </div>
        </div>
      );
    }

    case "tricards": {
      return (
        <div className="flex h-full items-center justify-center px-3">
          <div className={`grid w-full max-w-4xl gap-3 md:gap-5 ${mobile ? "grid-cols-1" : "grid-cols-3"}`}>
            {v.cards.map((c, i) => {
              const k = at(p, i, 4, reduced);
              return (
                <div
                  key={i}
                  className="bumper-card relative px-4 py-3 md:px-5 md:py-6"
                  style={{ opacity: k, transform: mobile ? `translateY(${(1 - k) * 18}px)` : `translateY(${(1 - k) * 26}px) rotate(${(i - 1) * 2.5}deg)` }}
                >
                  <div className="mono absolute left-3 top-2 text-[16px] font-extrabold text-[#b3261e]">{["A♥", "K♠", "Q♦"][i]}</div>
                  <div className="mono absolute bottom-2 right-3 rotate-180 text-[16px] font-extrabold text-[#b3261e]">{["A♥", "K♠", "Q♦"][i]}</div>
                  <div className="serif mt-3 text-center text-[18px] font-black leading-tight text-[#241b10] md:mt-4 md:text-[22px]">{c.t[lang]}</div>
                  <p className="mt-2 text-center text-[13.5px] leading-snug text-[#4a3d2a] md:text-[14.5px]">{c.d[lang]}</p>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    case "lawbook": {
      return (
        <div className="flex h-full items-center justify-center px-4">
          <div className="board w-full max-w-3xl px-4 py-4 md:px-9 md:py-7">
            <div className="mono mb-3 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.3em] text-[var(--gold-dim)]">
              <span className="h-px flex-1 bg-[rgba(212,175,55,0.3)]" />♦<span className="h-px flex-1 bg-[rgba(212,175,55,0.3)]" />
            </div>
            <div className="flex flex-col gap-2.5 md:gap-4">
              {v.rows.map((r, i) => {
                const k = at(p, i, v.rows.length + 1, reduced);
                return (
                  <div key={i} className="board-row" style={{ opacity: k, transform: `translateX(${(1 - k) * -14}px)` }}>
                    <span className="mono rounded bg-[rgba(212,175,55,0.14)] px-2 py-0.5 text-[13px] font-extrabold text-[var(--gold-hi)] tnum md:text-[15px]">{r.d}</span>
                    <span className="text-[14px] font-medium leading-snug text-[#efe6cd] md:text-[17px]">{r.t[lang]}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      );
    }
  }
}
