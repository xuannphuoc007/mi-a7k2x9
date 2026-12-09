import { asset } from "@/lib/asset";

/** The official NEAR mark (supplied by the reviewer), black or white on a transparent ground. */
export default function Logo({ size, white = false, className = "" }: { size?: number; white?: boolean; className?: string }) {
  return <img src={asset(white ? "/near-logo-white.png" : "/near-logo.png")} alt="NEAR" className={className} style={size ? { width: size, height: size } : undefined} />;
}

/** a round postmark ring with text on top and bottom, used for chapter marks and stamps */
export function Postmark({ size = 64, color = "#1a1a1a", top = "", bottom = "", children }: { size?: number; color?: string; top?: string; bottom?: string; children?: React.ReactNode }) {
  const id = `pm-${top}-${bottom}`.replace(/[^a-z0-9-]/gi, "");
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden>
      <defs>
        <path id={`${id}-t`} d="M14 50 A36 36 0 0 1 86 50" />
        <path id={`${id}-b`} d="M14 50 A36 36 0 0 0 86 50" />
      </defs>
      <circle cx={50} cy={50} r={46} fill="none" stroke={color} strokeWidth={4} />
      <circle cx={50} cy={50} r={38} fill="none" stroke={color} strokeWidth={1.5} />
      {top && (
        <text fontSize={11} fontWeight={700} fill={color} letterSpacing={1.5}>
          <textPath href={`#${id}-t`} startOffset="50%" textAnchor="middle">{top}</textPath>
        </text>
      )}
      {bottom && (
        <text fontSize={11} fontWeight={700} fill={color} letterSpacing={1.5} dy={9}>
          <textPath href={`#${id}-b`} startOffset="50%" textAnchor="middle">{bottom}</textPath>
        </text>
      )}
      {children}
    </svg>
  );
}
