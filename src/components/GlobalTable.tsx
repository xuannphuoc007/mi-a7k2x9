import type { Metric, Snapshot } from '../types/snapshot'
import { fmtNum } from '../utils/format'
import { SymbolBadge } from './Ticker'
import { Card, ChangeChip, Stat } from './ui'

const ROWS: [string, string, string, number][] = [
  ['dxy', 'DXY', 'điểm', 2], ['eurusd', 'EUR/USD', '', 4], ['usdjpy', 'USD/JPY', '', 2], ['gbpusd', 'GBP/USD', '', 4],
  ['usdcnh', 'USD/CNH', '', 4], ['usdsgd', 'USD/SGD', '', 4], ['xauusd', 'Vàng', 'USD/oz', 1], ['brent', 'Dầu Brent', 'USD/thùng', 2], ['wti', 'Dầu WTI', 'USD/thùng', 2],
]
function at(iso?: string | null) {
  if (!iso) return ''
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', hour12: false })
    .formatToParts(new Date(iso)).map((x) => [x.type, x.value]))
  return `${p.hour}:${p.minute} ${p.day}/${p.month}`
}

/** Thị trường thế giới: mỗi thị trường một ô có giá, thay đổi 1 ngày / 7 ngày và đường 30 phiên. */
export default function GlobalTable({ snap, series }: { snap: Snapshot; series: Snapshot['series'] }) {
  const rows = ROWS.map(([k, label, unit, d]) => ({ k, label, unit, d, m: snap.metrics[k] as Metric | undefined }))
    .filter((r) => r.m?.value != null)
  if (!rows.length) return null
  return (
    <Card title="Thị trường thế giới" subtitle="Giá tham chiếu để xem xu hướng, không phải giá giao dịch. Đường nhỏ là 30 phiên gần nhất.">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {rows.map(({ k, label, unit, d, m }) => (
          <Stat key={k} value={fmtNum(m!.value, d)} unit={unit || undefined}
            label={<span className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-fg"><SymbolBadge k={k} />{label}</span>}
            spark={(series?.[k]?.points ?? []).slice(-30).map((p) => p[1])}
            title={[m!.note, `Nguồn: ${m!.source}`, at(m!.timestamp) && `Cập nhật ${at(m!.timestamp)}`].filter(Boolean).join(' · ')}>
            <div className="mt-2 flex flex-wrap gap-1">
              <ChangeChip v={m!.change_24h} label="1N" />
              <ChangeChip v={m!.change_7d} label="7N" />
            </div>
          </Stat>
        ))}
      </div>
    </Card>
  )
}
