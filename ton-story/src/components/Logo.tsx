import { asset } from "@/lib/asset";

/** The TON mark (supplied by the reviewer), a blue disc on a transparent ground. */
export default function Logo({ size, className = "" }: { size?: number; className?: string }) {
  return <img src={asset("/ton-logo.png")} alt="TON" className={className} style={size ? { width: size, height: size } : undefined} />;
}

/** two delivery ticks, drawn in as k goes 0 → 1 */
export function Ticks({ k = 1, color = "currentColor", w = 22 }: { k?: number; color?: string; w?: number }) {
  return (
    <svg width={w} height={(w * 12) / 22} viewBox="0 0 22 12" aria-hidden>
      <path d="M1 6.5l3.4 3.4L11 2.5" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - Math.min(1, k * 2)} />
      <path d="M8.5 9.9L16.5 1.9" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - Math.max(0, Math.min(1, k * 2 - 1))} />
      <path d="M6.8 8.2" />
    </svg>
  );
}
