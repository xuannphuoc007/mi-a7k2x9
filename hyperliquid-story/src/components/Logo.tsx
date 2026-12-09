/** Hyperliquid mark, redrawn as a simple blob "H" after the brand identity. */
export const LOGO_PATH =
  "M20 2C6 2 0 19 0 40c0 21 8 34 20 34 12 0 16-17 30-17s18 17 30 17c12 0 20-13 20-34C100 19 94 2 80 2 68 2 64 15 50 15S32 2 20 2Z";

export default function Logo({ size = 24, color = "#0b3d35", className = "" }: { size?: number; color?: string; className?: string }) {
  return (
    <svg width={size} height={(size * 76) / 100} viewBox="0 0 100 76" className={className} aria-hidden>
      <path d={LOGO_PATH} fill={color} />
    </svg>
  );
}
