"use client";
/**
 * The strip that never leaves the screen: both lanes drawn small, with a marker
 * showing where you are. Without it the reader loses the sense of a race, because
 * the camera is zoomed into one marker at a time.
 */
import { useI18n } from "@/lib/i18n";
import { ui } from "@/data/story";

const W = 1000;
const H = 96;

const path = (lane: "attack" | "defense") => {
  const n = 10;
  const p: string[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = 215 + t * (W - 420);
    const y = lane === "attack" ? 18 + Math.pow(t, 0.72) * 28 : 84 - Math.pow(t, 1.9) * 20;
    p.push(`${Math.round(x)} ${Math.round(y)}`);
  }
  return `M${p.join(" L")}`;
};
const A = path("attack");
const D = path("defense");

const at = (lane: "attack" | "defense", t: number) => ({
  x: 215 + t * (W - 420),
  y: lane === "attack" ? 18 + Math.pow(t, 0.72) * 28 : 84 - Math.pow(t, 1.9) * 20,
});

export default function Gauge({
  prog,
  lane,
  label,
  left,
  top,
  width,
  mobile,
}: {
  prog: number;
  lane: "attack" | "defense" | "both";
  label: string;
  left: number;
  top: number;
  width: number;
  mobile: boolean;
}) {
  const { lang } = useI18n();
  const u = ui[lang];
  const pa = at("attack", prog);
  const pd = at("defense", prog);
  const h = (width / W) * H;

  return (
    <div className="pointer-events-none absolute z-[65]" style={{ left, top, width, height: h }}>
      <svg width="100%" viewBox={`0 0 ${W} ${H}`} aria-hidden>
        <rect x={0} y={0} width={W} height={H} rx={14} fill="rgba(8,13,18,0.72)" stroke="rgba(243,238,228,0.1)" strokeWidth={2} />
        <text x={22} y={30} fontSize={19} fontFamily="Be Vietnam Pro, sans-serif" fontWeight={600} fill="#ff6b5e" letterSpacing="0.06em">
          {u.attack}
        </text>
        <text x={22} y={88} fontSize={19} fontFamily="Be Vietnam Pro, sans-serif" fontWeight={600} fill="#4fd598" letterSpacing="0.06em">
          {u.defense}
        </text>
        <line x1={200} y1={51} x2={W - 190} y2={51} stroke="#2a3a49" strokeWidth={2} />
        <path d={A} fill="none" stroke="#e0322c" strokeWidth={5} opacity={0.3} strokeLinecap="round" />
        <path d={A} fill="none" stroke="#ff6b5e" strokeWidth={5} strokeLinecap="round" pathLength={1000} strokeDasharray={1000} strokeDashoffset={1000 * (1 - prog)} />
        <path d={D} fill="none" stroke="#1f8a5b" strokeWidth={5} opacity={0.3} strokeLinecap="round" />
        <path d={D} fill="none" stroke="#4fd598" strokeWidth={5} strokeLinecap="round" pathLength={1000} strokeDasharray={1000} strokeDashoffset={1000 * (1 - prog)} />
        <circle cx={pa.x} cy={pa.y} r={lane === "attack" || lane === "both" ? 11 : 6} fill="#ff6b5e" stroke="#0a0f14" strokeWidth={3} />
        <circle cx={pd.x} cy={pd.y} r={lane === "defense" || lane === "both" ? 11 : 6} fill="#4fd598" stroke="#0a0f14" strokeWidth={3} />
        <line x1={pa.x} y1={pa.y} x2={pd.x} y2={pd.y} stroke="#f3eee4" strokeWidth={2} strokeDasharray="6 7" opacity={0.45} />
        {!mobile && (
          <text x={W - 150} y={58} fontSize={20} textAnchor="start" fontFamily="Be Vietnam Pro, sans-serif" fontWeight={600} fill="#c9d2da">
            {label.length > 14 ? label.slice(0, 14) : label}
          </text>
        )}
      </svg>
    </div>
  );
}
