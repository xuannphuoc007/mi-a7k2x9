import clsx from 'clsx'
import { AlertTriangle, BellRing, Eye } from 'lucide-react'
import { useMemo } from 'react'
import { WeatherScene } from '../components/Illustrations'
import { Card, EmptyState, Fold, PageHeader } from '../components/ui'
import { useData } from '../hooks/useData'
import { useThresholds } from '../hooks/useThresholds'
import { computeAlerts, DEFAULTS, LABELS, type Thresholds } from '../utils/alerts'

function at(iso?: string | null) {
  if (!iso) return ''
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', hour12: false })
    .formatToParts(new Date(iso)).map((x) => [x.type, x.value]))
  return iso.slice(11, 16) === '00:00' ? `ngày ${p.day}/${p.month}` : `${p.hour}:${p.minute} ${p.day}/${p.month}`
}

export default function Alerts() {
  const { snap, isLatest } = useData()
  const { t, update, reset } = useThresholds()
  const alerts = useMemo(() => (snap ? computeAlerts(snap, t) : []), [snap, t])
  if (!snap) return null
  const keys = Object.keys(DEFAULTS) as (keyof Thresholds)[]

  return (
    <div className="space-y-5 sm:space-y-6">
      <PageHeader icon={BellRing} title="Cảnh báo" desc="Tính theo ngưỡng bên dưới. Ngưỡng lưu trên trình duyệt của bạn, không ảnh hưởng người khác." />
      {!isLatest && <p className="text-[14px] text-warn">Đang xem bản lưu cũ: cảnh báo tính theo ngày đang xem.</p>}

      <Card title={alerts.length ? `${alerts.length} cảnh báo` : 'Không có cảnh báo'}>
        {alerts.length === 0 ? (
          <EmptyState art={<WeatherScene kind="sunny" className="w-[150px]" />} title="Mọi chỉ số đang trong ngưỡng">Hạ ngưỡng bên dưới nếu muốn được báo sớm hơn.</EmptyState>
        ) : (
          <ul className="grid gap-3 md:grid-cols-2">
            {alerts.map((a) => {
              const hard = a.level === 'alert'
              const Icon = hard ? AlertTriangle : Eye
              return (
                <li key={a.key} className={clsx('flex gap-3 rounded-2xl p-4', hard ? 'bg-down/10' : 'bg-warn/10')}>
                  <span className={clsx('flex h-10 w-10 shrink-0 items-center justify-center rounded-xl', hard ? 'bg-down/15 text-down' : 'bg-warn/20 text-warn')} aria-hidden>
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className={clsx('kicker', hard ? 'text-down' : 'text-warn')}>{hard ? 'Vượt ngưỡng' : 'Đáng chú ý'}</div>
                    <div className="mt-1 text-[15px] font-bold leading-snug">{a.title}</div>
                    <div className="mt-1 text-[13px] text-muted">{a.detail}{a.as_of ? ` Số lấy lúc ${at(a.as_of)}.` : ''}</div>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </Card>

      <Card title="Ngưỡng cảnh báo" right={<button type="button" onClick={reset} className="text-[14px] underline text-muted hover:text-fg">Về mặc định</button>}>
        <div className="grid gap-x-3 gap-y-2 sm:grid-cols-2">
          {keys.map((k) => {
            const [label, unit] = LABELS[k]
            const v = t[k]
            return (
              <label key={k} className="stat flex items-center justify-between gap-4 !py-2.5 text-[14.5px]">
                <span>{label}{unit && <span className="text-muted text-[12.5px] block">{unit}</span>}</span>
                {typeof v === 'boolean' ? (
                  <input type="checkbox" checked={v} onChange={(e) => update({ ...t, [k]: e.target.checked })} className="h-4 w-4 accent-current" />
                ) : (
                  <input type="number" step={k === 'liquidity_drop' ? 5 : 0.1} value={v}
                    onChange={(e) => { const n = parseFloat(e.target.value); if (!Number.isNaN(n)) update({ ...t, [k]: n }) }}
                    className="num w-24 rounded-lg bg-panel px-2 py-1.5 text-right font-semibold outline-none focus:ring-2 focus:ring-accent" />
                )}
              </label>
            )
          })}
        </div>
        <Fold title="Ngưỡng mặc định" className="mt-4">
        <p className="text-[12.5px] text-muted">
          Mặc định: USD/VND ±0,3% (biên sếp yêu cầu), P2P ±0,5%/ngày, premium 0–3%, spread 0,5%, thanh khoản giảm 30%, sàn lệch 0,3%, USDT lệch 0,3%, premium lệch 2 độ lệch chuẩn.
          Mục "Liên thị trường" và "Nhận định hôm nay" ở trang Hôm nay dùng mức so với lịch sử của chính chỉ số, độc lập với ngưỡng ở đây.
        </p>
        </Fold>
      </Card>
    </div>
  )
}
