"use client";
/**
 * Objects lying on the card table. All sizes are world pixels (the camera scales the whole table).
 * phase: "future" = not reached yet (stamps/arrows not drawn), "on" = the camera is here (k = 0..1 progress), "past".
 */
import { memo } from "react";
import { useI18n, type L } from "@/lib/i18n";
import type { Prop } from "@/data/story";
import { asset } from "@/lib/asset";

export type Phase = "future" | "on" | "past";
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const SH = "0 1px 0 rgba(255,255,255,0.5) inset, 0 26px 44px rgba(0,0,0,0.5), 0 6px 14px rgba(0,0,0,0.35)";
const RED = "#b3261e";

const SCRAM = "7♠3♥9♦$4♣8201%";
function scramble(target: string, k: number): string {
  if (k >= 1) return target;
  const lock = Math.floor(target.length * k);
  return target
    .split("")
    .map((ch, i) => (i < lock || " ,.:%$→".includes(ch) ? ch : SCRAM[(i * 5 + Math.floor(k * 60)) % SCRAM.length]))
    .join("");
}

/* ---------------------------------------------------------------- */
function Silhouette() {
  return (
    <svg viewBox="0 0 100 108" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id="silbg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a5058" />
          <stop offset="1" stopColor="#1b1f24" />
        </linearGradient>
      </defs>
      <rect width="100" height="108" fill="url(#silbg)" />
      <circle cx="50" cy="42" r="19" fill="#0e1114" />
      <path d="M8 108 C10 80 28 68 50 68 C72 68 90 80 92 108 Z" fill="#0e1114" />
      <text x="50" y="50" textAnchor="middle" fontSize="26" fontWeight="900" fill="#d4af37" fontFamily="Playfair Display, serif">
        ?
      </text>
    </svg>
  );
}

function Tag({ text, red, size }: { text: string; red?: boolean; size: number }) {
  return (
    <div
      className="mono"
      style={{
        position: "absolute",
        whiteSpace: "nowrap",
        fontWeight: 800,
        fontSize: size,
        lineHeight: 1,
        padding: `${size * 0.32}px ${size * 0.6}px ${size * 0.32}px ${size * 1.05}px`,
        background: red ? "linear-gradient(180deg,#d23b2f,#a32018)" : "linear-gradient(180deg,#fbf6e6,#ebe0c2)",
        color: red ? "#fff3ee" : "#2a2214",
        clipPath: `polygon(${size * 0.55}px 0, 100% 0, 100% 100%, ${size * 0.55}px 100%, 0 50%)`,
        filter: "drop-shadow(0 8px 10px rgba(0,0,0,0.45))",
      }}
    >
      <span
        style={{
          position: "absolute",
          left: size * 0.5,
          top: "50%",
          width: size * 0.3,
          height: size * 0.3,
          marginTop: -size * 0.15,
          borderRadius: 99,
          background: red ? "#5d0f0b" : "#8a7a52",
        }}
      />
      {text}
    </div>
  );
}

function Chip({ c, cx, cy, rx, ry }: { c: string; cx: number; cy: number; rx: number; ry: number }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy + 12} rx={rx} ry={ry} fill={shade(c, -0.35)} />
      <rect x={cx - rx} y={cy} width={rx * 2} height={12} fill={shade(c, -0.25)} />
      {[-0.82, -0.42, 0, 0.42, 0.82].map((f, i) => (
        <rect key={i} x={cx + f * rx - 5} y={cy} width={10} height={12} fill="#f6efdc" opacity={0.85} />
      ))}
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={c} />
      <ellipse cx={cx} cy={cy} rx={rx * 0.68} ry={ry * 0.68} fill="none" stroke="#f6efdc" strokeWidth={3} strokeDasharray="8 7" opacity={0.85} />
    </g>
  );
}

function shade(hex: string, amt: number) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255,
    g = (n >> 8) & 255,
    b = n & 255;
  const f = (x: number) => Math.round(amt < 0 ? x * (1 + amt) : x + (255 - x) * amt);
  r = f(r);
  g = f(g);
  b = f(b);
  return `rgb(${r},${g},${b})`;
}

function StampMark({ text, size = 40, show, slam }: { text: string; size?: number; show: boolean; slam: boolean }) {
  if (!show) return null;
  return (
    <div
      className={`mono ${slam ? "stamp-slam" : ""}`}
      style={{
        display: "inline-block",
        fontWeight: 800,
        fontSize: size,
        letterSpacing: "0.08em",
        color: "#c0201f",
        border: `${Math.max(4, size * 0.11)}px double #c0201f`,
        borderRadius: 10,
        padding: `${size * 0.18}px ${size * 0.42}px`,
        background: "rgba(250,244,228,0.93)",
        whiteSpace: "nowrap",
        boxShadow: "0 10px 20px rgba(0,0,0,0.35)",
        maskImage: "radial-gradient(circle at 45% 55%, black 60%, rgba(0,0,0,0.78) 100%)",
      }}
    >
      {text}
    </div>
  );
}

/* ---------------------------------------------------------------- */
function PropInner({ p, phase, k }: { p: Prop; phase: Phase; k: number }) {
  const { lang } = useI18n();
  const T = (x: L) => x[lang];
  const drawn = phase === "past" || (phase === "on" && k > 0.35);
  const slam = phase === "on";

  switch (p.t) {
    case "photo": {
      const iw = p.w - 32;
      return (
        <div style={{ width: p.w, padding: "16px 16px 0", background: "linear-gradient(180deg,#fdfcf7,#f1ece0)", boxShadow: SH, borderRadius: 3, position: "relative" }}>
          {p.tape && (
            <div style={{ position: "absolute", top: -20, left: "50%", width: 130, height: 40, transform: "translateX(-50%) rotate(-4deg)", background: "rgba(236,224,186,0.78)", boxShadow: "0 2px 5px rgba(0,0,0,0.18)" }} />
          )}
          <div style={{ width: iw, height: iw * 1.1, overflow: "hidden", background: "#222" }}>
            {p.img ? <img src={asset(p.img)} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} /> : <Silhouette />}
          </div>
          <div className="hand" style={{ fontSize: Math.max(28, p.w * 0.092), color: "#2a2620", textAlign: "center", padding: "14px 4px 20px", lineHeight: 1.15 }}>
            {T(p.cap)}
          </div>
        </div>
      );
    }
    case "coin":
      return (
        <div style={{ width: p.d, height: p.d, position: "relative" }}>
          <img src={asset(p.img)} alt="" style={{ width: "100%", height: "100%", filter: "drop-shadow(0 22px 26px rgba(0,0,0,0.55))" }} />
          <span className="coinshine" />
          {p.tag && (
            <div style={{ position: "absolute", left: p.d * 0.58, top: p.d * 0.74, transform: "rotate(7deg)" }}>
              <Tag text={T(p.tag)} red={p.red} size={Math.max(24, p.d * 0.105)} />
            </div>
          )}
        </div>
      );
    case "token": {
      const fs = (200 / Math.max(3.2, p.label.length)) * 1.12;
      const ink = p.dark ? "#1b1405" : "#fbf6e6";
      return (
        <div style={{ width: p.d, height: p.d, position: "relative" }}>
          <svg viewBox="0 0 200 200" width={p.d} height={p.d} style={{ filter: "drop-shadow(0 20px 24px rgba(0,0,0,0.55))", overflow: "visible" }}>
            <circle cx="100" cy="100" r="98" fill={p.c} />
            {Array.from({ length: 8 }).map((_, i) => (
              <rect key={i} x="92" y="2" width="16" height="26" rx="2" fill={ink} opacity={0.9} transform={`rotate(${i * 45} 100 100)`} />
            ))}
            <circle cx="100" cy="100" r="68" fill={shade(p.c, -0.18)} />
            <circle cx="100" cy="100" r="68" fill="none" stroke={ink} strokeWidth="3" strokeDasharray="7 6" opacity={0.8} />
            <text x="100" y="100" dy="0.36em" textAnchor="middle" fontSize={fs} fontWeight={800} fill={ink} fontFamily="JetBrains Mono, monospace">
              {p.label}
            </text>
            <ellipse cx="78" cy="52" rx="44" ry="14" fill="#fff" opacity={0.13} transform="rotate(-24 78 52)" />
          </svg>
          {p.tag && (
            <div style={{ position: "absolute", left: p.d * 0.56, top: p.d * 0.76, transform: "rotate(6deg)" }}>
              <Tag text={T(p.tag)} red={p.red} size={Math.max(24, p.d * 0.12)} />
            </div>
          )}
        </div>
      );
    }
    case "chips": {
      const maxN = Math.max(1, ...p.stacks.map((s) => s.n));
      const H = 60 + maxN * 12;
      const W = p.stacks.length * 132;
      return (
        <div style={{ width: W }}>
          <svg width={W} height={H} style={{ overflow: "visible", filter: "drop-shadow(0 18px 16px rgba(0,0,0,0.45))" }}>
            {p.stacks.map((s, si) =>
              Array.from({ length: s.n }).map((_, i) => <Chip key={`${si}-${i}`} c={s.c} cx={66 + si * 132} cy={H - 34 - i * 12} rx={58} ry={21} />),
            )}
          </svg>
          {p.label && (
            <div className="mono" style={{ marginTop: 10, textAlign: "center", fontSize: 28, fontWeight: 800, color: p.red ? "#ffb3a8" : "#f1d27a", textShadow: "0 2px 8px rgba(0,0,0,0.6)", whiteSpace: "nowrap" }}>
              {T(p.label)}
            </div>
          )}
        </div>
      );
    }
    case "receipt": {
      const N = 18;
      const zig = Array.from({ length: N + 1 })
        .map((_, i) => `${100 - (i / N) * 100}% ${i % 2 ? "100%" : "calc(100% - 14px)"}`)
        .join(", ");
      return (
        <div style={{ filter: "drop-shadow(0 22px 22px rgba(0,0,0,0.5))" }}>
        <div
          className="mono"
          style={{
            width: p.w,
            padding: "26px 24px 40px",
            background: "linear-gradient(180deg,#fffdf6,#f3eedf)",
            color: "#2a2620",
            clipPath: `polygon(0 0, 100% 0, ${zig})`,
          }}
        >
          <div style={{ textAlign: "center", fontSize: 23, fontWeight: 800, letterSpacing: "0.06em", lineHeight: 1.2 }}>{T(p.head)}</div>
          <div style={{ borderTop: "3px dashed rgba(42,38,32,0.35)", margin: "14px 0 10px" }} />
          {p.rows.map((r, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", gap: 12, fontSize: 23, lineHeight: 1.25, padding: "6px 0" }}>
              <span style={{ opacity: 0.75 }}>{T(r.k)}</span>
              <span style={{ fontWeight: 800, color: r.red ? RED : "#2a2620", textAlign: "right" }}>{T(r.v)}</span>
            </div>
          ))}
          {p.total && (
            <>
              <div style={{ borderTop: "3px dashed rgba(42,38,32,0.35)", margin: "10px 0 8px" }} />
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12, fontSize: 27, fontWeight: 800 }}>
                <span>{T(p.total.k)}</span>
                <span style={{ color: RED }}>{T(p.total.v)}</span>
              </div>
            </>
          )}
        </div>
        </div>
      );
    }
    case "clip": {
      const jag = (side: "l" | "r") =>
        Array.from({ length: 11 })
          .map((_, i) => {
            const y = i * 10;
            // left edge goes top→bottom, right edge bottom→top
            const off = [0.6, 1.4, 0.3, 1.1, 0.5, 1.6, 0.2, 1.2, 0.7, 1.3, 0.4][i];
            return side === "l" ? `${off}% ${y}%` : `${100 - off}% ${100 - y}%`;
          })
          .join(", ");
      return (
        <div style={{ filter: "drop-shadow(0 22px 22px rgba(0,0,0,0.5))" }}>
        <div
          style={{
            width: p.w,
            padding: "24px 34px 30px",
            background: "linear-gradient(170deg,#f2ead7,#e3d8bd)",
            color: "#1d1a14",
            clipPath: `polygon(${jag("l")}, ${jag("r")})`,
          }}
        >
          <div className="mono" style={{ fontSize: 18, fontWeight: 800, letterSpacing: "0.1em", color: RED, borderBottom: "2px solid #1d1a14", paddingBottom: 8 }}>
            {T(p.kicker)}
          </div>
          <div className="serif" style={{ fontSize: 40, fontWeight: 900, lineHeight: 1.08, marginTop: 14 }}>
            {T(p.head)}
          </div>
          <div style={{ marginTop: 16, display: "grid", gap: 9 }}>
            {[96, 88, 93, 60].map((w, i) => (
              <div key={i} style={{ height: 9, width: `${w}%`, background: "rgba(29,26,20,0.22)", borderRadius: 2 }} />
            ))}
          </div>
        </div>
        </div>
      );
    }
    case "phone":
      return (
        <div style={{ width: 310, padding: 13, borderRadius: 48, background: "linear-gradient(160deg,#2b2b2e,#0d0d0f)", boxShadow: SH }}>
          <div style={{ borderRadius: 36, background: "#fbfbf8", padding: "22px 22px 26px", minHeight: 500, position: "relative" }}>
            <div style={{ width: 90, height: 22, borderRadius: 20, background: "#0d0d0f", margin: "-8px auto 18px" }} />
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div className="mono" style={{ width: 54, height: 54, borderRadius: 99, background: "linear-gradient(160deg,#d9bf74,#9c7f2a)", color: "#241b10", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 18 }}>
                {p.initials}
              </div>
              <div>
                <div style={{ fontSize: 22, fontWeight: 800, color: "#111" }}>{p.who}</div>
                <div style={{ fontSize: 17, color: "#6b6b6b" }}>{T(p.time)}</div>
              </div>
            </div>
            <div style={{ fontSize: 30, fontWeight: 700, color: "#111", lineHeight: 1.22, marginTop: 22 }}>{T(p.text)}</div>
            <div style={{ position: "absolute", left: 22, right: 22, bottom: 20, fontSize: 15, color: "#8a8a8a", fontStyle: "italic" }}>{T(p.note)}</div>
          </div>
        </div>
      );
    case "invite":
      return (
        <div
          style={{
            width: p.w,
            padding: 14,
            background: "linear-gradient(160deg,#fbf6e6,#efe3bf)",
            boxShadow: SH,
            borderRadius: 8,
          }}
        >
          <div style={{ border: "4px double #b8912f", borderRadius: 4, padding: "26px 26px 30px", textAlign: "center", position: "relative" }}>
            <div className="mono" style={{ fontSize: 18, fontWeight: 800, letterSpacing: "0.12em", color: "#8a6a1c" }}>
              {T(p.head)}
            </div>
            <div className="serif" style={{ fontSize: 48, fontWeight: 900, lineHeight: 1.05, color: "#241b10", margin: "16px 0 12px" }}>
              {T(p.big)}
            </div>
            <div style={{ fontSize: 23, color: "#4a3d2a", lineHeight: 1.25 }}>{T(p.sub)}</div>
            <div style={{ position: "absolute", left: 10, top: 6, fontSize: 24, color: "#b8912f" }}>♠</div>
            <div style={{ position: "absolute", right: 10, bottom: 4, fontSize: 24, color: "#b8912f" }}>♥</div>
          </div>
        </div>
      );
    case "chart": {
      const h = p.h ?? 300;
      const pad = { l: 30, r: 40, t: 58, b: 50 };
      const W = p.w - pad.l - pad.r;
      const Hh = h - pad.t - pad.b;
      const sq = p.pts.map((x) => Math.sqrt(Math.max(0, x)));
      const mn = Math.min(...sq);
      const mx = Math.max(...sq);
      const xy = sq.map((s, i) => [pad.l + (i / (sq.length - 1)) * W, pad.t + (1 - (s - mn) / (mx - mn || 1)) * Hh]);
      const d = xy.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
      const col = p.red ? "#c0281f" : "#1f7a4c";
      const drawK = phase === "future" ? 1 : phase === "on" ? clamp(k * 2.2) : 1;
      const last = xy[xy.length - 1];
      return (
        <div style={{ width: p.w, height: h, background: "linear-gradient(180deg,#fbf8ee,#efe8d6)", boxShadow: SH, borderRadius: 4, position: "relative" }}>
          <svg width={p.w} height={h} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            {[0, 1, 2, 3].map((i) => (
              <line key={i} x1={pad.l} x2={p.w - pad.r} y1={pad.t + (i / 3) * Hh} y2={pad.t + (i / 3) * Hh} stroke="#cfc4a8" strokeDasharray="6 8" strokeWidth={2} />
            ))}
            <path d={`${d} L${last[0]},${pad.t + Hh} L${pad.l},${pad.t + Hh} Z`} fill={col} opacity={0.09} />
            <path d={d} fill="none" stroke={col} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - drawK} />
            {drawK >= 1 && <ellipse cx={last[0]} cy={last[1]} rx={30} ry={22} fill="none" stroke="#c0201f" strokeWidth={4} transform={`rotate(-12 ${last[0]} ${last[1]})`} />}
          </svg>
          {p.title && (
            <div className="mono" style={{ position: "absolute", left: pad.l, top: 16, fontSize: 18, fontWeight: 800, letterSpacing: "0.06em", color: "#6f5f3a" }}>
              {T(p.title)}
            </div>
          )}
          <div className="mono" style={{ position: "absolute", left: pad.l, bottom: 12, fontSize: 20, fontWeight: 700, color: "#4a3d2a" }}>
            {T(p.from)}
          </div>
          <div className="mono" style={{ position: "absolute", right: 14, bottom: 10, fontSize: 24, fontWeight: 800, color: "#fff", background: col, padding: "4px 12px", borderRadius: 6 }}>
            {T(p.to)}
          </div>
        </div>
      );
    }
    case "doc":
      return (
        <div style={{ width: p.w, padding: `34px 30px ${p.stamp ? 92 : 30}px`, background: "linear-gradient(180deg,#fffef9,#f3efe2)", boxShadow: SH, borderRadius: 3, position: "relative", color: "#22201b" }}>
          <svg width="40" height="90" viewBox="0 0 40 90" style={{ position: "absolute", left: 26, top: -36 }} aria-hidden>
            <path d="M12 86 V14 a10 10 0 0 1 20 0 V70 a6 6 0 0 1 -12 0 V22" fill="none" stroke="#9aa2a8" strokeWidth="5" strokeLinecap="round" />
          </svg>
          <div className="mono" style={{ fontSize: 20, fontWeight: 800, letterSpacing: "0.05em", lineHeight: 1.25, borderBottom: "3px solid #22201b", paddingBottom: 10 }}>
            {T(p.head)}
          </div>
          <div style={{ marginTop: 14, display: "grid", gap: 8 }}>
            {p.lines.map((l, i) => (
              <div key={i} style={{ fontSize: 25, lineHeight: 1.25 }}>
                — {T(l)}
              </div>
            ))}
          </div>
          {p.hl && (
            <div style={{ marginTop: 16, fontSize: 26, fontWeight: 800, lineHeight: 1.25 }}>
              <span style={{ background: "linear-gradient(180deg, transparent 38%, rgba(255,214,64,0.85) 38%, rgba(255,214,64,0.85) 92%, transparent 92%)", boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}>
                {T(p.hl)}
              </span>
            </div>
          )}
          <div style={{ marginTop: 18, display: "grid", gap: 8 }}>
            {[90, 70].map((w, i) => (
              <div key={i} style={{ height: 7, width: `${w}%`, background: "rgba(34,32,27,0.13)", borderRadius: 2 }} />
            ))}
          </div>
          {p.stamp && (
            <div style={{ position: "absolute", right: 22, bottom: 16, transform: "rotate(-8deg)" }}>
              <StampMark text={T(p.stamp)} size={34} show={drawn} slam={slam} />
            </div>
          )}
        </div>
      );
    case "tent": {
      const big = T(p.big);
      const w = p.w ?? 280;
      const fs = Math.min(76, (w - 40) / (big.length * 0.62));
      const ks = phase === "on" ? clamp(k * 2.4) : 1;
      return (
        <div style={{ width: w, boxShadow: SH, borderRadius: 8, overflow: "hidden" }}>
          <div style={{ height: 16, background: p.red ? "#4a0c14" : "#cdbf98" }} />
          <div
            style={{
              padding: "16px 18px 22px",
              textAlign: "center",
              background: p.red ? "linear-gradient(180deg,#9a2230,#5f0f1a)" : "linear-gradient(180deg,#fbf6e6,#e8dcba)",
              color: p.red ? "#fff0e8" : "#241b10",
            }}
          >
            <div className="mono" style={{ fontSize: fs, fontWeight: 800, lineHeight: 1, whiteSpace: "nowrap" }}>
              {scramble(big, ks)}
            </div>
            <div style={{ fontSize: 22, lineHeight: 1.2, marginTop: 10, opacity: 0.92 }}>{T(p.sub)}</div>
          </div>
        </div>
      );
    }
    case "note":
      return (
        <div
          className="hand"
          style={{
            width: p.w ?? 320,
            padding: "26px 24px 30px",
            background: "linear-gradient(170deg,#fbe98c,#f1d763)",
            color: "#3b3216",
            fontSize: 30,
            lineHeight: 1.2,
            boxShadow: "0 22px 22px -12px rgba(0,0,0,0.55), 0 2px 4px rgba(0,0,0,0.2)",
            borderBottomRightRadius: 26,
          }}
        >
          {T(p.text)}
        </div>
      );
    case "bills":
      return (
        <div style={{ width: 330 }}>
          <svg width="330" height="190" viewBox="0 0 330 190" style={{ overflow: "visible", filter: "drop-shadow(0 18px 18px rgba(0,0,0,0.5))" }}>
            {[0, 1, 2, 3].map((i) => (
              <g key={i} transform={`translate(${10 + i * 4} ${48 - i * 12})`}>
                <rect width="300" height="128" rx="6" fill="#cfe2c2" stroke="#6f8f62" strokeWidth="3" />
                <rect x="10" y="10" width="280" height="108" rx="4" fill="none" stroke="#8aa97b" strokeWidth="2" />
                <ellipse cx="150" cy="64" rx="38" ry="44" fill="#b8d2a9" stroke="#6f8f62" strokeWidth="2" />
                <text x="150" y="80" textAnchor="middle" fontSize="46" fontWeight="800" fill="#4d6b42" fontFamily="Playfair Display, serif">
                  $
                </text>
              </g>
            ))}
            <rect x="122" y="0" width="64" height="176" fill="#f4ecd4" stroke="#c9b98c" strokeWidth="2" opacity={0.95} />
          </svg>
          <div className="mono" style={{ textAlign: "center", marginTop: 8, fontSize: 26, fontWeight: 800, color: "#f1d27a", textShadow: "0 2px 8px rgba(0,0,0,0.6)" }}>
            {T(p.label)}
          </div>
        </div>
      );
    case "stamp":
      return <StampMark text={T(p.text)} size={p.size ?? 42} show={drawn} slam={slam} />;
    case "gauge": {
      const kk = phase === "future" ? 0 : phase === "on" ? clamp(k * 1.8) : 1;
      const ang = -80 + 142 * kk;
      const R = p.w / 2;
      const val = (1 - 0.06 * kk).toFixed(2).replace(".", lang === "vi" ? "," : ".");
      return (
        <div style={{ width: p.w, padding: "24px 20px 20px", background: "linear-gradient(180deg,#1d1a14,#0f0d09)", borderRadius: 18, border: "4px solid #9c7f2a", boxShadow: SH }}>
          <div style={{ position: "relative", width: p.w - 48, height: (p.w - 48) / 2 + 10, margin: "0 auto" }}>
            <div
              style={{
                position: "absolute",
                inset: 0,
                bottom: 10,
                borderRadius: `${R}px ${R}px 0 0`,
                background: "conic-gradient(from 270deg at 50% 100%, #2f9e63 0deg, #2f9e63 60deg, #e8b931 95deg, #e0322c 140deg, #8e1f20 180deg, transparent 180deg)",
              }}
            />
            <div style={{ position: "absolute", left: "22%", right: "22%", bottom: 10, height: "56%", borderRadius: "999px 999px 0 0", background: "#14110c" }} />
            <div className="mono" style={{ position: "absolute", left: 4, bottom: 18, fontSize: 22, fontWeight: 800, color: "#9fe0ba" }}>
              {p.from}
            </div>
            <div className="mono" style={{ position: "absolute", right: 4, bottom: 18, fontSize: 22, fontWeight: 800, color: "#ff9f93" }}>
              {p.to}
            </div>
            <div style={{ position: "absolute", left: "50%", bottom: 10, width: 6, height: "78%", background: "#f7efdc", transformOrigin: "50% 100%", transform: `translateX(-50%) rotate(${ang}deg)`, borderRadius: 6, boxShadow: "0 0 12px rgba(0,0,0,0.6)" }} />
            <div style={{ position: "absolute", left: "50%", bottom: -6, width: 34, height: 34, marginLeft: -17, borderRadius: 99, background: "#d4af37" }} />
          </div>
          <div className="mono" style={{ textAlign: "center", fontSize: 54, fontWeight: 800, color: "#ff9f93", marginTop: 16 }}>
            {val} $
          </div>
          <div className="mono" style={{ textAlign: "center", fontSize: 20, fontWeight: 700, color: "#e9dcb4", marginTop: 4 }}>
            {T(p.label)}
          </div>
        </div>
      );
    }
    case "tv":
      return (
        <div style={{ width: p.w, padding: 24, paddingRight: 96, borderRadius: 30, background: "linear-gradient(160deg,#7a4e2b,#4a2c15)", boxShadow: SH, position: "relative" }}>
          <div
            style={{
              borderRadius: 34,
              aspectRatio: "4 / 3",
              background: "repeating-linear-gradient(0deg, rgba(255,255,255,0.05) 0 2px, transparent 2px 5px), radial-gradient(120% 100% at 50% 40%, #31507a, #0c1526 80%)",
              border: "8px solid #1a1410",
              padding: 24,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              color: "#fff",
            }}
          >
            <div className="mono" style={{ fontSize: 19, fontWeight: 800, letterSpacing: "0.06em" }}>
              <span style={{ color: "#ff4b3e" }}>●</span> {T(p.title)}
            </div>
            <div className="serif" style={{ fontSize: 46, fontStyle: "italic", fontWeight: 700, lineHeight: 1.1, textShadow: "0 0 18px rgba(140,190,255,0.8)" }}>
              {T(p.line)}
            </div>
            <div style={{ height: 6 }} />
          </div>
          {[70, 170].map((t) => (
            <div key={t} style={{ position: "absolute", right: 28, top: t, width: 46, height: 46, borderRadius: 99, background: "radial-gradient(circle at 35% 30%, #e7d6a8, #8a7448)", boxShadow: "0 4px 8px rgba(0,0,0,0.5)" }} />
          ))}
        </div>
      );
    case "scales": {
      const W = p.w;
      const Pan = ({ label, sub, gold }: { label: string; sub: string; gold: boolean }) => (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: W * 0.36,
              minHeight: 110,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "0 0 140px 140px",
              background: gold ? "linear-gradient(180deg,#f6dc8a,#b98a1e)" : "linear-gradient(180deg,#e8766c,#8e1f20)",
              boxShadow: "inset 0 -12px 22px rgba(0,0,0,0.3), 0 22px 40px rgba(0,0,0,0.5)",
            }}
          >
            <span className="mono" style={{ fontSize: 50, fontWeight: 800, color: gold ? "#241b10" : "#fff", whiteSpace: "nowrap" }}>
              {label}
            </span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#f1e6c8", textShadow: "0 2px 6px rgba(0,0,0,0.6)" }}>{sub}</div>
        </div>
      );
      return (
        <div style={{ width: W, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ width: 22, height: 40, background: "#9c7f2a", borderRadius: 6 }} />
          <div style={{ width: W, height: 18, borderRadius: 99, background: "linear-gradient(90deg,#8a6a1c,#e6c457,#8a6a1c)", boxShadow: "0 10px 24px rgba(0,0,0,0.45)" }} />
          <div style={{ width: W * 0.92, display: "flex", justifyContent: "space-between" }}>
            <div style={{ width: 4, height: 70, background: "#9c7f2a", marginLeft: W * 0.14 }} />
            <div style={{ width: 4, height: 70, background: "#9c7f2a", marginRight: W * 0.14 }} />
          </div>
          <div style={{ width: W, display: "flex", justifyContent: "space-between" }}>
            <Pan label={T(p.left)} sub={T(p.subL)} gold />
            <Pan label={T(p.right)} sub={T(p.subR)} gold={false} />
          </div>
          <div style={{ width: 26, height: 90, marginTop: 10, background: "linear-gradient(180deg,#9c7f2a,#5a4512)", borderRadius: 6 }} />
          <div style={{ width: 300, height: 26, background: "#5a4512", borderRadius: 99, boxShadow: "0 14px 26px rgba(0,0,0,0.5)" }} />
        </div>
      );
    }
    case "card": {
      const ok = p.idx === "✓";
      const col = ok ? "#1f7a4c" : p.red ? "#c0201f" : "#1a1a1a";
      return (
        <div
          style={{
            width: p.w,
            height: p.w * 1.4,
            borderRadius: 20,
            background: "linear-gradient(170deg,#ffffff,#f1ece0)",
            boxShadow: SH,
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 26px",
            textAlign: "center",
            color: "#1d1b16",
          }}
        >
          <div className="mono" style={{ position: "absolute", left: 18, top: 14, fontSize: 38, fontWeight: 800, color: col, lineHeight: 1 }}>
            {p.idx}
          </div>
          <div className="mono" style={{ position: "absolute", right: 18, bottom: 14, fontSize: 38, fontWeight: 800, color: col, lineHeight: 1, transform: "rotate(180deg)" }}>
            {p.idx}
          </div>
          <div className="serif" style={{ fontSize: 38, fontWeight: 900, lineHeight: 1.08 }}>
            {T(p.head)}
          </div>
          <div style={{ fontSize: 23, lineHeight: 1.3, marginTop: 14, color: "#3d382c" }}>{T(p.body)}</div>
        </div>
      );
    }
    case "arrow":
      return null; // drawn by ArrowLayer
  }
}

export const PropView = memo(function PropView({ p, phase, k }: { p: Prop; phase: Phase; k: number }) {
  if (p.t === "arrow") return null;
  return (
    <div style={{ position: "absolute", left: p.x, top: p.y, transform: `rotate(${p.r ?? 0}deg)`, transformOrigin: "50% 50%" }}>
      <PropInner p={p} phase={phase} k={k} />
    </div>
  );
});

/** Arrows for one cluster: gold (or red) marker lines with a label pill at the middle. */
export function ArrowLayer({ props, phase, k }: { props: Prop[]; phase: Phase; k: number }) {
  const { lang } = useI18n();
  const arrows = props.filter((p): p is Extract<Prop, { t: "arrow" }> => p.t === "arrow");
  if (!arrows.length || phase === "future") return null;
  const draw = phase === "on" ? clamp(k * 2.4 - 0.2) : 1;
  return (
    <>
      <svg width={1000} height={640} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
        {arrows.map((a, i) => {
          const mx = (a.x + a.x2) / 2;
          const my = (a.y + a.y2) / 2;
          const dx = a.x2 - a.x;
          const dy = a.y2 - a.y;
          const len = Math.hypot(dx, dy) || 1;
          const b = a.bend ?? 0;
          const cx = mx + (-dy / len) * b;
          const cy = my + (dx / len) * b;
          const col = a.red ? "#ff6b5e" : "#f1d27a";
          const ang = Math.atan2(a.y2 - cy, a.x2 - cx);
          const hx = (s: number, o: number) => a.x2 - Math.cos(ang + o) * s;
          const hy = (s: number, o: number) => a.y2 - Math.sin(ang + o) * s;
          return (
            <g key={i} style={{ filter: "drop-shadow(0 3px 4px rgba(0,0,0,0.6))" }}>
              <path d={`M${a.x},${a.y} Q${cx},${cy} ${a.x2},${a.y2}`} fill="none" stroke={col} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} />
              {draw >= 0.98 && <path d={`M${hx(30, 0.45)},${hy(30, 0.45)} L${a.x2},${a.y2} L${hx(30, -0.45)},${hy(30, -0.45)}`} fill="none" stroke={col} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />}
            </g>
          );
        })}
      </svg>
      {arrows.map((a, i) => {
        if (!a.label || draw < 0.6) return null;
        const mx = (a.x + a.x2) / 2;
        const my = (a.y + a.y2) / 2;
        const dx = a.x2 - a.x;
        const dy = a.y2 - a.y;
        const len = Math.hypot(dx, dy) || 1;
        const b = (a.bend ?? 0) / 2;
        return (
          <div
            key={`l${i}`}
            style={{
              position: "absolute",
              left: mx + (-dy / len) * b,
              top: my + (dx / len) * b,
              transform: "translate(-50%,-50%)",
              background: "rgba(8,26,19,0.92)",
              border: `2px solid ${a.red ? "#ff6b5e" : "#d4af37"}`,
              color: a.red ? "#ffd0c9" : "#f6e7b8",
              fontSize: 24,
              fontWeight: 700,
              padding: "6px 16px",
              borderRadius: 999,
              whiteSpace: "nowrap",
              boxShadow: "0 8px 16px rgba(0,0,0,0.45)",
            }}
          >
            {a.label[lang]}
          </div>
        );
      })}
    </>
  );
}

/* ---------------------------------------------------------------- */
/* Decorations scattered between clusters                            */
/* ---------------------------------------------------------------- */
export type DecoKind = "dice" | "glass" | "cards" | "cigar" | "chip";
export const Deco = memo(function Deco({ kind, x, y, r }: { kind: DecoKind; x: number; y: number; r: number }) {
  let el: React.ReactNode = null;
  if (kind === "dice")
    el = (
      <svg width="190" height="110" viewBox="0 0 190 110" style={{ overflow: "visible", filter: "drop-shadow(0 14px 12px rgba(0,0,0,0.5))" }}>
        {[
          [0, 10, -8, [[25, 25], [55, 55], [40, 40]]],
          [96, 0, 12, [[22, 22], [58, 22], [22, 58], [58, 58]]],
        ].map(([dx, dy, rot, pips], i) => (
          <g key={i} transform={`translate(${dx} ${dy}) rotate(${rot} 40 40)`}>
            <rect width="80" height="80" rx="14" fill="#c62a2a" />
            <rect width="80" height="80" rx="14" fill="url(#diceSh)" opacity={0.35} />
            {(pips as number[][]).map(([px, py], j) => (
              <circle key={j} cx={px} cy={py} r="7" fill="#fbf3e4" />
            ))}
          </g>
        ))}
        <defs>
          <linearGradient id="diceSh" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff" />
            <stop offset="1" stopColor="#000" />
          </linearGradient>
        </defs>
      </svg>
    );
  if (kind === "glass")
    el = (
      <svg width="170" height="170" viewBox="0 0 170 170" style={{ filter: "drop-shadow(0 16px 14px rgba(0,0,0,0.5))" }}>
        <circle cx="85" cy="85" r="78" fill="rgba(230,240,240,0.16)" stroke="rgba(255,255,255,0.45)" strokeWidth="5" />
        <circle cx="85" cy="85" r="62" fill="rgba(186,112,32,0.78)" />
        <rect x="56" y="60" width="34" height="34" rx="6" fill="rgba(255,255,255,0.55)" transform="rotate(14 73 77)" />
        <rect x="86" y="80" width="30" height="30" rx="6" fill="rgba(255,255,255,0.45)" transform="rotate(-10 101 95)" />
        <ellipse cx="60" cy="48" rx="24" ry="8" fill="#fff" opacity={0.35} transform="rotate(-30 60 48)" />
      </svg>
    );
  if (kind === "cards")
    el = (
      <svg width="240" height="200" viewBox="0 0 240 200" style={{ overflow: "visible", filter: "drop-shadow(0 14px 12px rgba(0,0,0,0.5))" }}>
        {[-16, 0, 16].map((rot, i) => (
          <g key={i} transform={`rotate(${rot} 120 190)`}>
            <rect x="70" y="20" width="110" height="156" rx="12" fill="#f7f3ea" />
            <rect x="80" y="30" width="90" height="136" rx="8" fill="#8e1f2b" />
            <rect x="80" y="30" width="90" height="136" rx="8" fill="none" stroke="#e6c457" strokeWidth="3" strokeDasharray="4 5" />
          </g>
        ))}
      </svg>
    );
  if (kind === "cigar")
    el = (
      <svg width="260" height="70" viewBox="0 0 260 70" style={{ filter: "drop-shadow(0 10px 10px rgba(0,0,0,0.5))" }}>
        <rect x="10" y="20" width="220" height="30" rx="15" fill="#6b3d1e" />
        <rect x="150" y="20" width="30" height="30" fill="#c9a24a" />
        <rect x="200" y="20" width="40" height="30" rx="12" fill="#9b9289" />
        <circle cx="246" cy="35" r="7" fill="#e0592a" opacity={0.8} />
      </svg>
    );
  if (kind === "chip")
    el = (
      <svg width="130" height="80" style={{ overflow: "visible", filter: "drop-shadow(0 12px 10px rgba(0,0,0,0.45))" }}>
        <Chip c={r % 2 ? "#c23b2e" : "#1f4d8f"} cx={65} cy={30} rx={58} ry={21} />
      </svg>
    );
  return <div style={{ position: "absolute", left: x, top: y, transform: `rotate(${r}deg)` }}>{el}</div>;
});
