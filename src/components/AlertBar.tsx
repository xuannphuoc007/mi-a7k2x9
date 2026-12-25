import clsx from 'clsx'
import { AlertTriangle } from 'lucide-react'
import { useMemo } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useData } from '../hooks/useData'
import { useThresholds } from '../hooks/useThresholds'
import { computeAlerts } from '../utils/alerts'

/** Một dòng cảnh báo ngắn ở đầu mọi trang; chi tiết và chỉnh ngưỡng ở trang Cảnh báo. */
export default function AlertBar() {
  const { snap, isLatest } = useData()
  const { t } = useThresholds()
  const loc = useLocation()
  const alerts = useMemo(() => (snap ? computeAlerts(snap, t) : []), [snap, t])
  if (!snap || !isLatest || !alerts.length || loc.pathname === '/canh-bao') return null
  const hard = alerts.filter((a) => a.level === 'alert').length
  return (
    <Link to={{ pathname: '/canh-bao', search: loc.search }}
      className={clsx('no-print mb-5 flex items-start gap-2.5 rounded-2xl px-4 py-2.5 text-[14px]',
        hard ? 'bg-down/10 hover:bg-down/15' : 'bg-warn/10 hover:bg-warn/15')}>
      <AlertTriangle className={clsx('h-4 w-4 mt-0.5 shrink-0', hard ? 'text-down' : 'text-warn')} />
      <span>
        <b>{alerts.length} cảnh báo</b>
        <span className="text-muted"> · </span>{alerts[0].title}
        {alerts.length > 1 && <span className="text-muted">{` và ${alerts.length - 1} mục khác`}</span>}
        <span className="underline ml-2 text-muted">Xem và chỉnh ngưỡng</span>
      </span>
    </Link>
  )
}
