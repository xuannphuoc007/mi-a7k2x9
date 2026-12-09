/** Sui droplet mark, redrawn as a simple outline drop with an inner wave, after the brand identity. viewBox 0 0 100 130 */
export const DROP_OUTLINE = "M50 9 C50 9 86 58 86 85 A36 36 0 0 1 14 85 C14 58 50 9 50 9 Z";
export const DROP_WAVE = "M51 30 C41 44 34 54 37 64 C41 78 64 84 69 104";

export function Mark({ size = 40, color = "#4da2ff", stroke = 9, className = "" }: { size?: number; color?: string; stroke?: number; className?: string }) {
  return (
    <svg width={(size * 100) / 130} height={size} viewBox="0 0 100 130" className={className} aria-hidden>
      <path d={DROP_OUTLINE} fill="none" stroke={color} strokeWidth={stroke} strokeLinejoin="round" />
      <path d={DROP_WAVE} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" />
    </svg>
  );
}

/** round blue coin with the white mark, like the SUI icon on exchanges */
export default function Logo({ size = 32, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden>
      <circle cx={50} cy={50} r={50} fill="#4da2ff" />
      <g transform="translate(26 16) scale(0.48)">
        <path d={DROP_OUTLINE} fill="none" stroke="#fff" strokeWidth={11} strokeLinejoin="round" />
        <path d={DROP_WAVE} fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" />
      </g>
    </svg>
  );
}
