import clsx from 'clsx'
import { useMemo } from 'react'
import { Card, EmptyState, PageHeader } from '../components/ui'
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
    <div className="space-y-9">
      <PageHeader title="Cảnh báo" desc="Tính từ số liệu mới nhất trên web theo ngưỡng bên dưới. Ngưỡng lưu trên trình duyệt của bạn, mỗi người xem tự chỉnh, không ảnh hưởng người khác." />
      {!isLatest && <p className="text-[14px] text-warn">Đang xem bản lưu cũ: cảnh báo tính theo ngày đang xem.</p>}

      <Card title={alerts.length ? `${alerts.length} cảnh báo` : 'Không có cảnh báo'}>
        {alerts.length === 0 ? (
          <EmptyState title="Mọi chỉ số đang trong ngưỡng">Hạ ngưỡng bên dưới nếu muốn được báo sớm hơn.</EmptyState>
        ) : (
          <ul>
            {alerts.map((a) => (
              <li key={a.key} className="border-t border-line py-2.5 grid grid-cols-[100px_1fr] gap-3">
                <span className={clsx('self-start rounded-full px-2 py-0.5 text-[12.5px] font-medium text-center whitespace-nowrap', a.level === 'alert' ? 'text-down bg-down/10' : 'text-warn bg-warn/15')}>
                  {a.level === 'alert' ? 'Vượt ngưỡng' : 'Đáng chú ý'}
                </span>
                <div>
                  <div className="text-[15px] font-medium">{a.title}</div>
                  <div className="text-[13.5px] text-muted">{a.detail}{a.as_of ? ` Số lấy lúc ${at(a.as_of)}.` : ''}</div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card title="Ngưỡng cảnh báo" right={<button type="button" onClick={reset} className="text-[14px] underline text-muted hover:text-fg">Về mặc định</button>}>
        <div className="grid gap-x-10 sm:grid-cols-2">
          {keys.map((k) => {
            const [label, unit] = LABELS[k]
            const v = t[k]
            return (
              <label key={k} className="flex items-center justify-between gap-4 border-t border-line py-2.5 text-[14.5px]">
                <span>{label}{unit && <span className="text-muted text-[12.5px] block">{unit}</span>}</span>
                {typeof v === 'boolean' ? (
                  <input type="checkbox" checked={v} onChange={(e) => update({ ...t, [k]: e.target.checked })} className="h-4 w-4 accent-current" />
                ) : (
                  <input type="number" step={k === 'liquidity_drop' ? 5 : 0.1} value={v}
                    onChange={(e) => { const n = parseFloat(e.target.value); if (!Number.isNaN(n)) update({ ...t, [k]: n }) }}
                    className="num w-24 text-right bg-transparent border-b border-fg/40 focus:border-fg outline-none py-1" />
                )}
              </label>
            )
          })}
        </div>
        <p className="text-[12.5px] text-muted mt-3">
          Mặc định: USD/VND ±0,3% (biên sếp yêu cầu), P2P ±0,5%/ngày, premium 0–3%, spread 0,5%, thanh khoản giảm 30%, sàn lệch 0,3%, USDT lệch 0,3%, premium lệch 2 độ lệch chuẩn.
          Mục "Liên thị trường" và "Nhận định hôm nay" ở trang Hôm nay dùng mức so với lịch sử của chính chỉ số, độc lập với ngưỡng ở đây.
        </p>
      </Card>
    </div>
  )
}
