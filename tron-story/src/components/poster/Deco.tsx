"use client";
/**
 * Big, flat graphics for the posters. Each one is a single bold shape group,
 * drawn in a 400 × 400 box with two colours: `c` (main) and `k` (contrast).
 * No thin lines, no small labels.
 */
import type { Deco as DecoKind } from "@/data/coins/tron/posters";

export default function Deco({ kind, c, k }: { kind: DecoKind; c: string; k: string }) {
  const svg = (children: React.ReactNode) => (
    <svg viewBox="0 0 400 400" className="h-full w-full overflow-visible" aria-hidden>
      {children}
    </svg>
  );
  switch (kind) {
    case "trx":
      return svg(
        <g className="deco-spin-slow">
          <circle cx={200} cy={200} r={190} fill={c} />
          <g fill="none" stroke={k} strokeWidth={22} strokeLinejoin="round" strokeLinecap="round">
            <path d="M95 100 L320 150 L190 320 Z" />
            <path d="M95 100 L230 205 L320 150 M230 205 L190 320" />
          </g>
        </g>
      );
    case "usdt":
      return svg(
        <g>
          <circle cx={200} cy={200} r={190} fill={c} />
          <rect x={95} y={95} width={210} height={52} rx={10} fill={k} />
          <rect x={172} y={95} width={56} height={215} rx={10} fill={k} />
          <ellipse cx={200} cy={190} rx={130} ry={34} fill="none" stroke={k} strokeWidth={20} />
        </g>
      );
    case "pages":
      return svg(
        <g>
          {[0, 1, 2, 3].map((i) => (
            <g key={i} className="deco-page" style={{ animationDelay: `${i * 0.75}s` }}>
              <rect x={60 + i * 26} y={40 + i * 26} width={250} height={310} rx={18} fill={i === 3 ? k : c} opacity={i === 3 ? 1 : 0.35 + i * 0.15} />
            </g>
          ))}
          {[0, 1, 2, 3, 4].map((r) => (
            <rect key={r} x={160} y={150 + r * 40} width={r % 2 ? 120 : 170} height={16} rx={8} fill={c} />
          ))}
        </g>
      );
    case "clock":
      return svg(
        <g>
          <circle cx={200} cy={200} r={180} fill={c} />
          <circle cx={200} cy={200} r={150} fill={k} />
          <path d="M200 200 L200 70 A130 130 0 0 1 312 135 Z" fill={c} className="deco-sweep" />
          <circle cx={200} cy={200} r={22} fill={c} />
        </g>
      );
    case "dollar":
      return svg(
        <g>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={60} y={330 - i * 52} width={280} height={40} rx={20} fill={i % 2 ? k : c} className="deco-rise" style={{ animationDelay: `${i * 0.08}s` }} />
          ))}
        </g>
      );
    case "quarters":
      return svg(
        <g>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={20 + (i % 2) * 190} y={20 + Math.floor(i / 2) * 190} width={170} height={170} rx={24} fill={i < 3 ? c : "none"} stroke={c} strokeWidth={i < 3 ? 0 : 14} strokeDasharray={i < 3 ? undefined : "20 16"} className="deco-pop" style={{ animationDelay: `${i * 0.12}s` }} />
          ))}
        </g>
      );
    case "exchange":
      return svg(
        <g>
          {[0, 1, 2].map((i) => (
            <rect key={i} x={40} y={50 + i * 110} width={320} height={86} rx={43} fill={i === 0 ? c : "none"} stroke={c} strokeWidth={10} opacity={i === 0 ? 1 : 0.35} />
          ))}
          <circle cx={312} cy={93} r={26} fill={k} />
          <path d="M298 93 l10 10 l18 -20" stroke={c} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case "letterT":
      return svg(
        <g>
          <path d="M40 40 H360 V130 H245 V370 H155 V130 H40 Z" fill="none" stroke={c} strokeWidth={14} strokeLinejoin="round" className="deco-draw" />
        </g>
      );
    case "check":
      return svg(
        <g>
          <circle cx={200} cy={200} r={180} fill={c} />
          <path d="M110 205 L175 270 L295 140" stroke={k} strokeWidth={40} fill="none" strokeLinecap="round" strokeLinejoin="round" className="deco-draw" />
        </g>
      );
    case "empty":
      return svg(
        <g>
          <rect x={30} y={90} width={340} height={240} rx={36} fill={c} />
          <rect x={250} y={170} width={140} height={80} rx={40} fill={k} />
          <circle cx={290} cy={210} r={16} fill={c} />
        </g>
      );
    case "flame":
      return svg(
        <g className="deco-flicker">
          <path d="M200 20 C 290 110, 350 190, 330 270 C 310 360, 90 360, 70 270 C 55 190, 120 150, 140 80 C 170 140, 200 140, 200 20 Z" fill={c} />
          <path d="M200 170 C 240 215, 262 250, 254 285 C 246 325, 154 325, 146 285 C 140 250, 170 225, 200 170 Z" fill={k} />
        </g>
      );
    case "lock":
      return svg(
        <g>
          <path d="M110 180 V120 A90 90 0 0 1 290 120 V180" fill="none" stroke={c} strokeWidth={42} className="deco-shackle" />
          <rect x={50} y={170} width={300} height={210} rx={40} fill={c} />
          <circle cx={200} cy={260} r={30} fill={k} />
          <rect x={186} y={270} width={28} height={60} rx={14} fill={k} />
        </g>
      );
    case "ring":
      return svg(
        <g>
          {Array.from({ length: 27 }, (_, i) => {
            const a = ((-90 + (i * 360) / 27) * Math.PI) / 180;
            return <circle key={i} cx={200 + 170 * Math.cos(a)} cy={200 + 170 * Math.sin(a)} r={17} fill={c} className="deco-turn" style={{ animationDelay: `${(i * 0.4).toFixed(1)}s` }} />;
          })}
        </g>
      );
    case "ballot":
      return svg(
        <g>
          <rect x={130} y={40} width={140} height={180} rx={16} fill={k} stroke={c} strokeWidth={12} className="deco-drop" />
          <rect x={40} y={180} width={320} height={190} rx={30} fill={c} />
          <rect x={120} y={196} width={160} height={22} rx={11} fill={k} />
        </g>
      );
    case "down":
      return svg(
        <g className="deco-drop">
          <rect x={140} y={20} width={120} height={220} rx={20} fill={c} />
          <path d="M40 220 H360 L200 390 Z" fill={c} />
        </g>
      );
    case "rocket":
      return svg(
        <g>
          <path d="M60 340 L200 60 L340 340 Z" fill={c} className="deco-rise" />
          <path d="M200 60 L260 180 L140 180 Z" fill={k} />
        </g>
      );
    case "gavel":
      return svg(
        <g>
          <rect x={60} y={320} width={280} height={50} rx={14} fill={c} />
          <g className="deco-gavel">
            <rect x={70} y={70} width={220} height={90} rx={20} fill={c} transform="rotate(-30 180 115)" />
            <rect x={190} y={150} width={40} height={180} rx={20} fill={c} transform="rotate(-30 180 115)" />
          </g>
        </g>
      );
    case "crowd":
      return svg(
        <g>
          {Array.from({ length: 24 }, (_, i) => (
            <circle key={i} cx={36 + (i % 8) * 47} cy={270 + Math.floor(i / 8) * 46} r={16} fill={c} opacity={0.3} />
          ))}
          {[110, 200, 290].map((x) => (
            <g key={x}>
              <circle cx={x} cy={90} r={36} fill={c} />
              <path d={`M${x - 52} 210 C ${x - 52} 130, ${x + 52} 130, ${x + 52} 210 Z`} fill={c} />
            </g>
          ))}
        </g>
      );
    case "snow":
      return svg(
        <g className="deco-spin-slow">
          {[0, 60, 120].map((r) => (
            <g key={r} transform={`rotate(${r} 200 200)`}>
              <rect x={184} y={20} width={32} height={360} rx={16} fill={c} />
              <path d="M150 70 L200 110 L250 70 M150 330 L200 290 L250 330" stroke={c} strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          ))}
        </g>
      );
    case "bar98":
      return svg(
        <g>
          {Array.from({ length: 100 }, (_, i) => (
            <circle key={i} cx={30 + (i % 10) * 38} cy={30 + Math.floor(i / 10) * 38} r={15} fill={i < 98 ? c : "#f0a020"} className="deco-pop" style={{ animationDelay: `${(i * 0.012).toFixed(3)}s` }} />
          ))}
        </g>
      );
    case "mint":
      return svg(
        <g>
          <circle cx={130} cy={150} r={110} fill={c} />
          <path d="M130 90 V210 M70 150 H190" stroke={k} strokeWidth={30} strokeLinecap="round" />
          <circle cx={280} cy={290} r={90} fill="none" stroke={c} strokeWidth={22} />
          <path d="M235 290 H325" stroke={c} strokeWidth={26} strokeLinecap="round" />
        </g>
      );
    case "chart":
      return svg(
        <polyline points="20,360 90,330 150,220 190,60 240,230 290,200 340,250 390,240" fill="none" stroke={c} strokeWidth={30} strokeLinejoin="round" strokeLinecap="round" className="deco-draw" />
      );
    case "split":
      return svg(
        <g>
          <path d="M200 20 A180 180 0 0 1 200 380 Z" fill={c} />
          <path d="M200 20 A180 180 0 0 0 200 380 Z" fill={k} />
        </g>
      );
  }
}
