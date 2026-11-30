import clsx from 'clsx'
import { Sparkline } from '../charts/Sparkline'
import type { Metric, Snapshot } from '../types/snapshot'
import { fmtNum } from '../utils/format'
import { Card } from './ui'

const ROWS: [string, string, number][] = [
  ['dxy', 'DXY', 2], ['eurusd', 'EUR/USD', 4], ['usdjpy', 'USD/JPY', 2], ['gbpusd', 'GBP/USD', 4],
  ['usdcnh', 'USD/CNH', 4], ['usdsgd', 'USD/SGD', 4], ['xauusd', 'Vàng (USD/oz)', 1], ['brent', 'Dầu Brent (USD/thùng)', 2], ['wti', 'Dầu WTI (USD/thùng)', 2],
]
const tone = (v?: number | null) => (v == null || Math.abs(v) < 0.005 ? 'text-muted' : v > 0 ? 'text-up' : 'text-down')
const pct = (v?: number | null) => (v == null ? '—' : `${v > 0 ? '+' : v < 0 ? '−' : ''}${fmtNum(Math.abs(v), 2)}%`)
function at(iso?: string | null) {
  if (!iso) return ''
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', hour12: false })
    .formatToParts(new Date(iso)).map((x) => [x.type, x.value]))
  return `${p.hour}:${p.minute} ${p.day}/${p.month}`
}

/** Bảng thị trường thế giới: giá, thay đổi 1 ngày / 7 ngày, xu hướng 30 phiên. */
export default function GlobalTable({ snap, series }: { snap: Snapshot; series: Snapshot['series'] }) {
  const rows = ROWS.map(([k, label, d]) => ({ k, label, d, m: snap.metrics[k] as Metric | undefined }))
    .filter((r) => r.m?.value != null)
  if (!rows.length) return null
  return (
    <Card title="Thị trường thế giới" subtitle="Giá tham chiếu để theo dõi xu hướng (TradingView, Yahoo Finance), không phải giá giao dịch. Đường nhỏ là 30 phiên gần nhất.">
      <div className="overflow-x-auto">
        <table className="w-full text-[14.5px]">
          <thead>
            <tr className="text-muted text-[12.5px]">
              <th className="text-left font-normal pb-1.5">Thị trường</th><th className="text-right font-normal pb-1.5">Giá</th>
              <th className="text-right font-normal pb-1.5">1N</th><th className="text-right font-normal pb-1.5">7N</th>
              <th className="font-normal pb-1.5 hidden sm:table-cell">30 phiên</th><th className="text-right font-normal pb-1.5 hidden md:table-cell">Cập nhật</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ k, label, d, m }) => {
              const pts = (series?.[k]?.points ?? []).slice(-30).map((p) => p[1])
              return (
                <tr key={k} className="border-t border-line" title={[m!.note, `Nguồn: ${m!.source}`].filter(Boolean).join(' · ')}>
                  <td className="py-2 pr-3">{label}</td>
                  <td className="num text-right font-semibold">{fmtNum(m!.value, d)}</td>
                  <td className={clsx('num text-right pl-3', tone(m!.change_24h))}>{pct(m!.change_24h)}</td>
                  <td className={clsx('num text-right pl-3', tone(m!.change_7d))}>{pct(m!.change_7d)}</td>
                  <td className="pl-4 hidden sm:table-cell w-[120px]">{pts.length > 1 && <Sparkline data={pts} className="h-6 w-[110px]" />}</td>
                  <td className="num text-right text-muted text-[12.5px] pl-3 hidden md:table-cell">{at(m!.timestamp)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
