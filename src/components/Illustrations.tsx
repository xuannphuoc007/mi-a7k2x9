/** Hình minh hoạ vẽ bằng SVG, tự đổi màu theo nền sáng/tối. */

export type Weather = 'sunny' | 'cloudy' | 'rain' | 'storm' | 'fog'

const SUN = '#ff9f4a'
const CLOUD_BACK = 'rgb(var(--fg) / 0.16)'
const CLOUD_EDGE = 'rgb(var(--fg) / 0.22)'

function Sun({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4
        return (
          <line key={i} x1={cx + Math.cos(a) * (r + 7)} y1={cy + Math.sin(a) * (r + 7)}
            x2={cx + Math.cos(a) * (r + 15)} y2={cy + Math.sin(a) * (r + 15)}
            stroke={SUN} strokeWidth={4} strokeLinecap="round" />
        )
      })}
      <circle cx={cx} cy={cy} r={r} fill={SUN} />
    </g>
  )
}

function Cloud({ x, y, s = 1, fill, stroke }: { x: number; y: number; s?: number; fill: string; stroke?: string }) {
  // Một đường bao liền: ba chỏm tròn trên đáy phẳng
  const d = 'M18 40 a16 16 0 0 1 4-31 a23 23 0 0 1 44-3 a17 17 0 0 1 14 34 z'
  return <path d={d} transform={`translate(${x} ${y}) scale(${s})`} fill={fill} stroke={stroke} strokeWidth={stroke ? 1.5 / s : 0} strokeLinejoin="round" />
}

/** Thời tiết thay cho trạng thái thị trường: nắng là ưa rủi ro, mưa là né rủi ro, dông là biến động mạnh. */
export function WeatherScene({ kind, className }: { kind: Weather; className?: string }) {
  const front = 'rgb(var(--bg))'
  const dark = 'rgb(var(--muted))'
  return (
    <svg viewBox="0 0 160 110" className={className} aria-hidden>
      {kind === 'sunny' && (
        <>
          <Sun cx={84} cy={50} r={24} />
          <Cloud x={8} y={62} s={0.6} fill={CLOUD_BACK} />
        </>
      )}
      {kind === 'cloudy' && (
        <>
          <Sun cx={104} cy={38} r={19} />
          <Cloud x={84} y={58} s={0.6} fill={CLOUD_BACK} />
          <Cloud x={22} y={40} s={1.12} fill={front} stroke={CLOUD_EDGE} />
        </>
      )}
      {kind === 'rain' && (
        <>
          <Cloud x={76} y={12} s={0.7} fill={CLOUD_BACK} />
          <Cloud x={26} y={18} s={1.12} fill={front} stroke={CLOUD_EDGE} />
          {[50, 70, 90, 110].map((x, i) => (
            <line key={x} x1={x} y1={76 + (i % 2) * 4} x2={x - 6} y2={94 + (i % 2) * 4} stroke="rgb(var(--accent))" strokeWidth={4} strokeLinecap="round" />
          ))}
        </>
      )}
      {kind === 'storm' && (
        <>
          <Cloud x={78} y={10} s={0.7} fill={CLOUD_BACK} />
          <Cloud x={26} y={16} s={1.12} fill={dark} />
          <path d="M84 62 L66 86 h12 l-7 20 24-28 H82 l8-16z" fill={SUN} />
          {[46, 112].map((x) => (
            <line key={x} x1={x} y1={76} x2={x - 6} y2={94} stroke="rgb(var(--accent))" strokeWidth={4} strokeLinecap="round" />
          ))}
        </>
      )}
      {kind === 'fog' && (
        <>
          <Cloud x={30} y={12} s={1.12} fill={front} stroke={CLOUD_EDGE} />
          {[70, 84, 98].map((y, i) => (
            <line key={y} x1={30 + i * 10} y1={y} x2={130 - i * 14} y2={y} stroke="rgb(var(--fg) / 0.3)" strokeWidth={5} strokeLinecap="round" />
          ))}
        </>
      )}
    </svg>
  )
}

// Ngưỡng của chỉ số sợ hãi – tham lam: rất sợ hãi < 25 ≤ sợ hãi < 45 ≤ trung tính ≤ 55 < tham lam ≤ 75 < rất tham lam
const BANDS: [number, number, string][] = [
  [0, 25, 'rgb(var(--down))'],
  [25, 45, 'rgb(var(--down) / 0.55)'],
  [45, 55, 'rgb(var(--fg) / 0.35)'],
  [55, 75, 'rgb(var(--up) / 0.55)'],
  [75, 100, 'rgb(var(--up))'],
]

/** Đồng hồ nửa vòng 0–100, kim chỉ vào giá trị hiện tại. */
export function MoodGauge({ value, className }: { value: number; className?: string }) {
  const cx = 100, cy = 100, r = 80
  const v = Math.max(0, Math.min(100, value))
  const at = (x: number, rad = r): [number, number] => {
    const a = Math.PI - (x / 100) * Math.PI
    return [cx + rad * Math.cos(a), cy - rad * Math.sin(a)]
  }
  const arc = (from: number, to: number) => {
    const [x1, y1] = at(from + 0.9)
    const [x2, y2] = at(to - 0.9)
    return `M${x1.toFixed(2)} ${y1.toFixed(2)} A${r} ${r} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`
  }
  const [nx, ny] = at(v, r - 24)
  return (
    <svg viewBox="0 0 200 112" className={className} role="img" aria-label={`Chỉ số tâm lý ${Math.round(v)} trên 100`}>
      {BANDS.map(([a, b, color]) => (
        <path key={a} d={arc(a, b)} fill="none" stroke={color} strokeWidth={16} opacity={v >= a && (v < b || b === 100) ? 1 : 0.32} />
      ))}
      <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="rgb(var(--fg))" strokeWidth={4} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={7} fill="rgb(var(--fg))" />
    </svg>
  )
}
