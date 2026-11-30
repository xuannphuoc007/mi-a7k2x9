import { LazySeries } from '../charts/lazy'
import type { CrossMarket } from '../types/snapshot'
import { fmtNum } from '../utils/format'
import { Card } from './ui'

const ts = (d: string) => Date.parse(`${d}T12:00:00Z`) / 1000
const p2 = (v: number | null | undefined) => (v == null ? '—' : `${v > 0 ? '+' : ''}${fmtNum(v, 2)}%`)

function Legend({ items }: { items: [string, string][] }) {
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-muted mb-2">
      {items.map(([label, color]) => (
        <span key={label} className="inline-flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-4" style={{ background: color }} />{label}
        </span>
      ))}
    </div>
  )
}

/** Hai biểu đồ chính: giá USD/VND và USDT/VND theo ngày, premium USDT theo phía mua/bán. */
export default function CrossCharts({ data }: { data?: CrossMarket }) {
  const h = data?.premium_history ?? []
  if (h.length < 2) return null
  const pts = (k: 'mid' | 'intl' | 'buy' | 'sell') =>
    h.filter((r) => r[k] != null).map((r) => [ts(r.date), r[k] as number] as [number, number])
  const last = h[h.length - 1]
  const byKey = Object.fromEntries((data?.cross ?? []).map((r) => [r.key, r]))
  const buy = byKey.premium_buy
  const sell = byKey.premium_sell
  return (
    <>
      <Card title="USD/VND và USDT/VND theo ngày"
        subtitle={last.mid && last.intl
          ? `Hôm nay USDT/VND P2P ${fmtNum(last.mid, 0)}, USD/VND quốc tế ${fmtNum(last.intl, 0)}: cao hơn ${fmtNum(last.mid - last.intl, 0)} đồng (${p2((last.mid / last.intl - 1) * 100)}).`
          : 'Giá giữa P2P (trung vị 4 sàn) và USD/VND quốc tế (Investing).'}>
        <Legend items={[['USDT/VND P2P (trung vị 4 sàn)', 'rgb(var(--warn))'], ['USD/VND quốc tế (Investing)', 'rgb(var(--accent))']]} />
        <LazySeries timeAxis height={240} unit="VND" lines={[
          { key: 'mid', label: 'USDT/VND P2P', points: pts('mid'), color: 'rgb(var(--warn))' },
          { key: 'intl', label: 'USD/VND quốc tế', points: pts('intl'), color: 'rgb(var(--accent))' },
        ]} />
      </Card>

      <Card title="USDT cao hơn đô ngân hàng bao nhiêu"
        subtitle={`Mua USDT so với mua đô ở Vietcombank: hôm nay ${p2(buy?.value)} (TB 30 ngày ${p2(buy?.avg30)}). Bán USDT so với bán đô cho Vietcombank: ${p2(sell?.value)} (TB 30 ngày ${p2(sell?.avg30)}).`}>
        <Legend items={[['Phía mua: giá mua USDT so với giá bán đô VCB', 'rgb(var(--accent))'], ['Phía bán: giá bán USDT so với giá mua đô VCB', 'rgb(var(--warn))']]} />
        <LazySeries timeAxis height={220} unit="%" lines={[
          { key: 'buy', label: 'Phía mua', points: pts('buy'), color: 'rgb(var(--accent))' },
          { key: 'sell', label: 'Phía bán', points: pts('sell'), color: 'rgb(var(--warn))' },
        ]} />
      </Card>
    </>
  )
}
