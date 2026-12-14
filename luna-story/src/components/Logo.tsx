import { asset } from "@/lib/asset";

/** LUNA and UST logos (supplied by the editor), overlapping like the two ends of the seesaw. */
export default function Logo({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <span className={`inline-flex items-center ${className}`} style={style} aria-label="LUNA · UST">
      <img src={asset("/luna.png")} alt="LUNA" className="h-full w-auto rounded-full" />
      <img src={asset("/ust.png")} alt="UST" className="-ml-[22%] h-full w-auto" />
    </span>
  );
}
