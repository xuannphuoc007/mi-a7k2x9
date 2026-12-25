import clsx from 'clsx'
import { AlertTriangle, CheckCircle2, ChevronDown, Eye, type LucideIcon } from 'lucide-react'
import { LazySeries } from '../charts/lazy'
import type { MarketView as Data, ViewLevel } from '../types/snapshot'
import { isStale } from '../utils/alerts'
import { fmtNum } from '../utils/format'
import { Card } from './ui'

const LEVEL: Record<ViewLevel, { label: string; cls: string; dot: string; tile: string; icon: LucideIcon }> = {
  ok: { label: 'Bình thường', cls: 'text-up bg-up/10', dot: 'bg-up', tile: 'bg-up/10', icon: CheckCircle2 },
  watch: { label: 'Đáng chú ý', cls: 'text-warn bg-warn/15', dot: 'bg-warn', tile: 'bg-warn/10', icon: Eye },
  alert: { label: 'Bất thường', cls: 'text-down bg-down/10', dot: 'bg-down', tile: 'bg-down/10', icon: AlertTriangle },
}
// Câu đầu của lời nhận định là ý chính; phần còn lại nằm trong mục giải thích đầy đủ.
// Dấu chấm ngăn hàng nghìn (25.892) không có khoảng trắng phía sau nên không bị cắt nhầm.
const gist = (text: string) => text.split(/(?<=\.)\s+(?=\p{Lu})/u)[0].replace(/\.$/, '')
const SUMMARY = 'flex cursor-pointer list-none items-center gap-1.5 text-[13.5px] font-semibold text-muted hover:text-fg [&::-webkit-details-marker]:hidden'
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
  const anyStale = data.fresh.some((f) => !f.as_of || (f.max_h != null ? isStale(f.as_of, f.max_h).stale : f.stale))
  return (
    <Card title="Nhận định hôm nay" right={<Badge level={data.level} />} subtitle={data.headline}>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {data.rows.map((r) => {
          const l = LEVEL[r.level]
          return (
            <div key={r.key} className={clsx('rounded-2xl p-3.5', l.tile)} title={r.text}>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[14px] font-bold">{r.tag}</span>
                <l.icon className={clsx('h-5 w-5 shrink-0', l.cls.split(' ')[0])} aria-hidden />
              </div>
              <div className={clsx('kicker mt-1', l.cls.split(' ')[0])}>{l.label}</div>
              <p className="mt-2 line-clamp-4 text-[13.5px] leading-snug">{gist(r.text)}.</p>
            </div>
          )
        })}
      </div>

      <details className="group mt-3">
        <summary className={SUMMARY}>
          <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />Xem nhận định đầy đủ
        </summary>
        <div className="mt-2 divide-y divide-line">
          {data.rows.map((r) => (
            <div key={r.key} className="grid grid-cols-1 gap-x-4 gap-y-1 py-3 sm:grid-cols-[110px_1fr]">
              <span className="text-[14px] font-semibold">{r.tag}</span>
              <div>
                <p className="text-[15px] leading-relaxed">{r.text}</p>
                {r.as_of && <p className="mt-0.5 text-[12.5px] text-muted">Số lấy lúc {atDay(r.as_of)}</p>}
              </div>
            </div>
          ))}
        </div>
      </details>

      {p.series.length > 1 && (
        <div className="mt-6">
          <div className="text-[14px] font-semibold">Chênh lệch USDT so với USD/VND quốc tế, theo ngày (%)</div>
          <p className="text-[13px] text-muted mb-2"
            title="(Giá giữa P2P ÷ USD/VND quốc tế − 1). Vùng thường gặp chứa 80% số ngày đã lưu.">
            {hasBand
              ? `Vùng giữa hai đường nét đứt (${fmtNum(p.p10!, 2)}% – ${fmtNum(p.p90!, 2)}%) là mức thường gặp.`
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

      <details className="group mt-5" open={anyStale}>
        <summary className={SUMMARY}>
          <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />Độ mới của số liệu
          {anyStale && <span className="rounded-full bg-warn/15 px-2 py-0.5 text-[12px] text-warn">có số trễ</span>}
        </summary>
        <div className="mt-2 flex flex-wrap gap-2">
          {data.fresh.map((f) => {
            const h = f.as_of ? ageNow(f.as_of) : null
            const stale = !f.as_of ? true : f.max_h != null ? isStale(f.as_of, f.max_h).stale : f.stale
            return (
            <span key={f.key} title={stale ? 'Số này cũ hơn bình thường, đọc với lưu ý' : undefined}
              className={clsx('rounded-full border px-2.5 py-1 text-[12.5px]', stale ? 'border-warn text-warn' : 'border-line text-muted')}>
              <span className="text-fg">{f.label}</span>{' · '}
              {f.as_of ? `${atDay(f.as_of)}${h != null ? ` (${age(h)})` : ''}` : 'chưa có'}
              {stale && ' · trễ'}
            </span>
            )
          })}
        </div>
        <p className="text-[12.5px] text-muted mt-3">{data.note}</p>
      </details>
    </Card>
  )
}
