import { asset } from "@/lib/asset";

/** The Mt. Gox wordmark (supplied by the editor), on a transparent ground. */
export default function Logo({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return <img src={asset("/mtgox-logo.png")} alt="Mt. Gox" className={className} style={style} />;
}
