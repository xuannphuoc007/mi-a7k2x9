import clsx from 'clsx'
import { AlertTriangle, ChevronDown, Database, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Sparkline } from '../charts/Sparkline'
import { fmtChange, toneOf } from '../utils/format'

export function Card({ title, subtitle, right, children, className }: {
  title?: ReactNode; subtitle?: ReactNode; right?: ReactNode; children: ReactNode; className?: string
}) {
  return (
    <section className={clsx('panel', className)}>
      {(title || right) && (
        <header className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2 mb-4">
          <div className="min-w-0">
            {title && <h2 className="card-title heading text-[21px] font-bold leading-tight">{title}</h2>}
            {subtitle && <p className="text-[13.5px] text-muted mt-1 max-w-3xl">{subtitle}</p>}
          </div>
          {right && <div className="shrink-0">{right}</div>}
        </header>
      )}
      {children}
    </section>
  )
}

export function Change({ v, unit = '%', className, label }: { v: number | null | undefined; unit?: string; className?: string; label?: string }) {
  const t = toneOf(v)
  return (
    <span className={clsx('num', t === 'up' && 'text-up', t === 'down' && 'text-down', t === 'flat' && 'text-muted', className)}>
      {label && <span className="text-muted mr-1">{label}</span>}
      {fmtChange(v, unit)}
    </span>
  )
}

/** Nhãn thay đổi dạng viên thuốc có mũi tên: nhìn màu và hướng là hiểu. */
export function ChangeChip({ v, unit = '%', label, className }: { v: number | null | undefined; unit?: string; label?: string; className?: string }) {
  if (v == null) return null
  const t = toneOf(v)
  return (
    <span className={clsx('num inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[12px] font-bold',
      t === 'up' && 'bg-up/10 text-up', t === 'down' && 'bg-down/10 text-down', t === 'flat' && 'bg-fg/10 text-muted', className)}>
      {t !== 'flat' && <span className="text-[8.5px]" aria-hidden>{t === 'up' ? '▲' : '▼'}</span>}
      {label && <span className="font-semibold opacity-80">{label}</span>}{fmtChange(v, unit)}
    </span>
  )
}

export function Segmented<T extends string>({ value, options, onChange }: {
  value: T; options: { value: T; label: ReactNode }[]; onChange: (v: T) => void
}) {
  return (
    <div className="inline-flex flex-wrap gap-1 no-print text-[13.5px]" role="group">
      {options.map((o) => (
        <button key={o.value} onClick={() => onChange(o.value)} aria-pressed={value === o.value}
          className={clsx('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 num', value === o.value ? 'bg-fg text-bg font-semibold' : 'text-muted hover:text-fg hover:bg-panel2')}>
          {o.label}
        </button>
      ))}
    </div>
  )
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={clsx('skeleton', className)} />
}

export function EmptyState({ title, children, icon = 'data', art }: { title: string; children?: ReactNode; icon?: 'data' | 'warn'; art?: ReactNode }) {
  const I = icon === 'warn' ? AlertTriangle : Database
  return (
    <div className="flex flex-col items-center justify-center text-center py-10 px-4 gap-2">
      {art ?? <I className="h-5 w-5 text-muted" />}
      <p className="font-medium">{title}</p>
      {children && <div className="text-[14px] text-muted max-w-md">{children}</div>}
    </div>
  )
}

export function Note({ children }: { children: ReactNode }) {
  return <p className="text-[13.5px] text-muted max-w-3xl">{children}</p>
}

/** Đầu trang: biểu tượng lớn, tên trang, một câu mô tả ngắn. */
export function PageHeader({ title, desc, right, icon: Icon }: { title: string; desc?: ReactNode; right?: ReactNode; icon?: LucideIcon }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 mb-6">
      <div className="flex min-w-0 items-center gap-4">
        {Icon && (
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent sm:h-[68px] sm:w-[68px]" aria-hidden>
            <Icon className="h-7 w-7 sm:h-8 sm:w-8" />
          </span>
        )}
        <div className="min-w-0">
          <h1 className="heading text-[32px] sm:text-[40px] font-extrabold leading-[1.05]">{title}</h1>
          {desc && <p className="text-[14.5px] text-muted mt-1 max-w-2xl">{desc}</p>}
        </div>
      </div>
      {right}
    </div>
  )
}

/** Ô số liệu: nhãn có biểu tượng, số lớn, dòng phụ ngắn và đường xu hướng nếu có. */
export function Stat({ label, value, unit, sub, tone, icon: Icon, spark, title, big, className, children }: {
  label: ReactNode; value: ReactNode; unit?: ReactNode; sub?: ReactNode; tone?: string; icon?: LucideIcon
  spark?: number[]; title?: string; big?: boolean; className?: string; children?: ReactNode
}) {
  return (
    <div className={clsx('stat', className)} title={title}>
      <div className="flex items-center gap-1.5 text-[12.5px] font-medium leading-snug text-muted">
        {Icon && <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden />}<span>{label}</span>
      </div>
      <div className={clsx('heading num mt-2 font-extrabold leading-none', big ? 'text-[32px]' : 'text-[23px]', tone)}>
        {value}{unit && <span className="ml-1 text-[13px] font-semibold tracking-normal text-muted">{unit}</span>}
      </div>
      {sub && <div className="mt-1.5 text-[12.5px] leading-snug text-muted">{sub}</div>}
      {children}
      {spark && spark.length > 1 && <Sparkline data={spark} className="mt-2.5 h-8 w-full" />}
    </div>
  )
}

/** Phần chữ dài hoặc bảng dày: gập lại, ai cần thì mở. */
export function Fold({ title, children, open, className, badge }: { title: ReactNode; children: ReactNode; open?: boolean; className?: string; badge?: ReactNode }) {
  return (
    <details className={clsx('group', className)} open={open}>
      <summary className="flex cursor-pointer list-none items-center gap-1.5 text-[13.5px] font-semibold text-muted hover:text-fg [&::-webkit-details-marker]:hidden">
        <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />{title}{badge}
      </summary>
      <div className="mt-3">{children}</div>
    </details>
  )
}
