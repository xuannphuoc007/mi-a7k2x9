import clsx from 'clsx'
import { LazySeries } from '../charts/lazy'
import type { MarketView as Data, ViewLevel } from '../types/snapshot'
import { isStale } from '../utils/alerts'
import { fmtNum } from '../utils/format'
import { Card } from './ui'

const LEVEL: Record<ViewLevel, { label: string; cls: string; dot: string }> = {
  ok: { label: 'Bình thường', cls: 'text-up bg-up/10', dot: 'bg-up' },
  watch: { label: 'Đáng chú ý', cls: 'text-warn bg-warn/15', dot: 'bg-warn' },
  alert: { label: 'Bất thường', cls: 'text-down bg-down/10', dot: 'bg-down' },
}
// Giờ Việt Nam dạng "15:05 30/11"
const at = (iso: string) => {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', hour12: false })
    .formatToParts(new Date(iso)).map((x) => [x.type, x.value]))
  return `${parts.hour}:${parts.minute} ${parts.day}/${parts.month}`
}
// Tuổi số liệu tính theo giờ hiện tại của người xem, không theo lúc web cập nhật
const ageNow = (iso: string) => (Date.now() - Date.parse(iso)) / 3_600_000
const atDay = (iso: string) => iso.slice(11, 16) === '00:00' ? `ngày ${iso.slice(8, 10)}/${iso.slice(5, 7)}` : at(iso)
const age = (h: number) => (h < 1 ? 'vừa xong' : h < 48 ? `${Math.round(h)} giờ trước` : `${Math.round(h / 24)} ngày trước`)
const dayTs = (d: string) => Date.parse(`${d}T12:00:00Z`) / 1000

function Badge({ level }: { level: ViewLevel }) {
  const l = LEVEL[level]
  return (
    <span className={clsx('inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[12.5px] font-medium whitespace-nowrap', l.cls)}>
      <span className={clsx('h-1.5 w-1.5 rounded-full', l.dot)} />{l.label}
    </span>
  )
}

export default function MarketView({ data }: { data?: Data }) {
  if (!data || data.rows.length === 0) return null
  const p = data.premium
  const flat = (v: number) => p.series.map(([d]) => [dayTs(d), v] as [number, number])
  const hasBand = p.p10 != null && p.p90 != null
  return (
    <Card title="Nhận định hôm nay: USD/VND · P2P · USDT" right={<Badge level={data.level} />} subtitle={data.headline}>
      <div className="divide-y divide-line">
        {data.rows.map((r) => (
          <div key={r.key} className="grid grid-cols-1 sm:grid-cols-[110px_1fr] gap-x-4 gap-y-1 py-3">
            <div className="flex sm:flex-col items-center sm:items-start gap-2">
              <span className="text-[14px] font-semibold">{r.tag}</span>
              <Badge level={r.level} />
            </div>
            <div>
              <p className="text-[15.5px] leading-relaxed">{r.text}</p>
              {r.as_of && <p className="text-[12.5px] text-muted mt-0.5">Số lấy lúc {atDay(r.as_of)}</p>}
            </div>
          </div>
        ))}
      </div>

      {p.series.length > 1 && (
        <div className="mt-6">
          <div className="label">Chênh lệch P2P so với USD/VND quốc tế (Investing), theo ngày</div>
          <p className="text-[13px] text-muted mb-2">
            (P2P giữa ÷ USD/VND quốc tế − 1).{' '}
            {hasBand
              ? `Hai đường nét đứt là vùng thường gặp ${fmtNum(p.p10!, 2)}% – ${fmtNum(p.p90!, 2)}% (80% số ngày trong ${p.n} ngày đã lưu nằm trong vùng này).`
              : `Mới có ${p.n} ngày lịch sử, chưa vẽ vùng thường gặp.`}
          </p>
          <LazySeries timeAxis height={200} unit="%" lines={[
            { key: 'prem', label: 'Chênh lệch', points: p.series.map(([d, v]) => [dayTs(d), v] as [number, number]) },
            ...(hasBand ? [
              { key: 'p90', label: 'Cận trên vùng thường gặp', points: flat(p.p90!), dashed: true, color: 'rgb(var(--warn))' },
              { key: 'p10', label: 'Cận dưới vùng thường gặp', points: flat(p.p10!), dashed: true, color: 'rgb(var(--warn))' },
            ] : []),
          ]} />
        </div>
      )}

      <div className="mt-6">
        <div className="label mb-2">Độ mới của số liệu</div>
        <div className="flex flex-wrap gap-2">
          {data.fresh.map((f) => {
            const h = f.as_of ? ageNow(f.as_of) : null
            const stale = !f.as_of ? true : f.max_h != null ? isStale(f.as_of, f.max_h).stale : f.stale
            return (
            <span key={f.key} title={stale ? 'Số này cũ hơn bình thường, đọc với lưu ý' : undefined}
              className={clsx('rounded border px-2 py-1 text-[12.5px]', stale ? 'border-warn text-warn' : 'border-line text-muted')}>
              <span className="text-fg">{f.label}</span>{' · '}
              {f.as_of ? `${atDay(f.as_of)}${h != null ? ` (${age(h)})` : ''}` : 'chưa có'}
              {stale && ' · trễ'}
            </span>
            )
          })}
        </div>
      </div>

      <p className="text-[12.5px] text-muted mt-4">{data.note}</p>
    </Card>
  )
}
