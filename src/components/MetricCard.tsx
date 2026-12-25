import clsx from 'clsx'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import type { Metric } from '../types/snapshot'
import { fmtValue, unitLabel } from '../utils/format'
import { ChangeChip, Stat } from './ui'

/** Một con số kèm thay đổi, có thể thêm biểu tượng và đường xu hướng. Chỉ số không có dữ liệu thì không hiển thị gì. */
export function MetricCard({ m, label, compact: cmp, digits, className, big, icon, spark }: {
  m: Metric | undefined; label?: string; compact?: boolean; digits?: number; className?: string; big?: boolean
  icon?: LucideIcon; spark?: number[]
}) {
  if (!m || m.value === null) return null
  const cu = m.change_unit ?? '%'
  const hasChange = m.change_24h != null || m.change_7d != null || m.change_30d != null
  return (
    <Stat label={label ?? m.label} value={fmtValue(m, { compact: cmp, digits })} unit={unitLabel(m)} big={big} icon={icon} spark={spark}
      className={className} title={`Nguồn: ${m.source}${m.note ? `\n${m.note}` : ''}`}>
      {hasChange && (
        <div className="mt-2 flex flex-wrap gap-1">
          <ChangeChip v={m.change_24h} unit={cu} label="24h" />
          <ChangeChip v={m.change_7d} unit={cu} label="7N" />
          <ChangeChip v={m.change_30d} unit={cu} label="30N" />
        </div>
      )}
      {m.quality === 'stale' && <div className="text-[12px] text-warn mt-1.5">Số liệu cũ, nguồn chưa cập nhật</div>}
    </Stat>
  )
}

export function MetricGrid({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={clsx('grid gap-3 grid-cols-2 lg:grid-cols-4', className)}>{children}</div>
}
