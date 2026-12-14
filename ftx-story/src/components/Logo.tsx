import { asset } from "@/lib/asset";

/** FTX logo (supplied by the editor). mark = just the F-shaped mark, for small spaces. */
export default function Logo({ className = "", style, mark = false }: { className?: string; style?: React.CSSProperties; mark?: boolean }) {
  return (
    <span className={`inline-flex items-center ${className}`} style={style} aria-label="FTX">
      <img src={asset(mark ? "/ftx-mark.png" : "/ftx-logo.png")} alt="FTX" className="h-full w-auto" />
    </span>
  );
}
