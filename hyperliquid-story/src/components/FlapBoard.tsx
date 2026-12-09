/** Split-flap scoreboard (SVG). Characters shuffle, then settle left to right as `e` goes 0 → 1. */
const POOL = "0123456789$%XKMBT";

export type Row = [string, string];

export default function FlapBoard({
  rows,
  e,
  x = 0,
  y = 0,
  w = 600,
  cell = 40,
  rowH = 74,
  title,
  hi = -1,
}: {
  rows: Row[];
  e: number;
  x?: number;
  y?: number;
  w?: number;
  cell?: number;
  rowH?: number;
  title?: string;
  hi?: number; // highlighted row
}) {
  const pad = 22;
  const top = title ? 52 : 18;
  const h = top + rows.length * rowH + 12;
  const ch = cell * 1.32;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} rx={22} fill="#072723" />
      <rect x={6} y={6} width={w - 12} height={h - 12} rx={17} fill="none" stroke="#97fce4" strokeOpacity={0.18} />
      {title && (
        <text x={pad} y={38} fontSize={22} fontWeight={800} letterSpacing={1.6} fill="#97fce4">
          {title}
        </text>
      )}
      {rows.map(([label, value], r) => {
        const ry = top + r * rowH;
        const chars = value.split("");
        const x0 = w - pad - chars.length * (cell + 4) + 4;
        return (
          <g key={r}>
            {r > 0 && <line x1={pad} x2={w - pad} y1={ry - 4} y2={ry - 4} stroke="#97fce4" strokeOpacity={0.12} />}
            {hi === r && <rect x={8} y={ry - 2} width={w - 16} height={rowH - 6} rx={12} fill="#97fce4" fillOpacity={0.1} />}
            <text x={pad} y={ry + rowH / 2 + 4} fontSize={24} fontWeight={700} letterSpacing={0.6} fill="#d4fdf2">
              {label}
            </text>
            {chars.map((c, k) => {
              const settle = Math.min(0.92, 0.18 + r * 0.1 + k * 0.035);
              const done = e >= settle || c === " ";
              const shown = done ? c : POOL[(Math.floor(e * 60) + k * 7 + r * 3) % POOL.length];
              const cx = x0 + k * (cell + 4);
              const cy = ry + (rowH - 6 - ch) / 2;
              return (
                <g key={k}>
                  {c !== " " && <rect x={cx} y={cy} width={cell} height={ch} rx={5} fill="#0f4a40" />}
                  <text x={cx + cell / 2} y={cy + ch * 0.74} textAnchor="middle" fontSize={cell * 0.86} fontWeight={800} fill={done ? "#97fce4" : "#5fd9bd"}>
                    {shown}
                  </text>
                  {c !== " " && <line x1={cx} x2={cx + cell} y1={cy + ch / 2} y2={cy + ch / 2} stroke="#072723" strokeWidth={2} />}
                </g>
              );
            })}
          </g>
        );
      })}
    </g>
  );
}

export const boardHeight = (rows: number, title = false, rowH = 74) => (title ? 52 : 18) + rows * rowH + 12;
