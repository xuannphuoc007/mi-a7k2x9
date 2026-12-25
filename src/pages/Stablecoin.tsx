import clsx from 'clsx'
import { BarChart3, CircleDollarSign, Coins, Database, ShieldAlert, ShieldCheck, ShieldQuestion, type LucideIcon } from 'lucide-react'
import { LazySeries } from '../charts/lazy'
import { MetricCard, MetricGrid } from '../components/MetricCard'
import { Card, PageHeader } from '../components/ui'
import { useData } from '../hooks/useData'
import { compact, fmtNum } from '../utils/format'
import { lastDays, seriesVals } from '../utils/series'

const RISK: Record<string, { label: string; text: string; tile: string; bar: string; icon: LucideIcon; step: number }> = {
  low: { label: 'Thấp', text: 'text-up', tile: 'bg-up/10', bar: 'bg-up', icon: ShieldCheck, step: 1 },
  medium: { label: 'Trung bình', text: 'text-warn', tile: 'bg-warn/10', bar: 'bg-warn', icon: ShieldQuestion, step: 2 },
  high: { label: 'Cao', text: 'text-down', tile: 'bg-down/10', bar: 'bg-down', icon: ShieldAlert, step: 3 },
}

const RISK_LABEL: Record<string, [string, string]> = {
  usdt_vnd_spread: ['Chênh mua–bán USDT/VND', 'Chênh lệch càng lớn, chi phí giao dịch càng cao.'],
  p2p_premium: ['USDT cao hơn ngân hàng', 'Chênh lệch lớn cho thấy nhu cầu USDT trong nước đang căng.'],
  cross_exchange_spread: ['Chênh giá giữa các sàn', 'Chênh lệch lớn cho thấy thanh khoản bị phân mảnh.'],
  usdt_peg: ['USDT lệch khỏi 1 USD', 'Lệch càng xa càng đáng lo.'],
  usdt_inventory_risk: ['Tồn kho USDT', 'So với mức mục tiêu đã nhập.'],
}

export default function Stablecoin() {
  const { snap, latest } = useData()
  if (!snap) return null
  const m = snap.metrics
  const supply = latest?.series?.stablecoin_supply
  const risks = (snap.tables.risk ?? []).filter((r) => r.value !== null && RISK[r.risk])
  const total = m.stablecoin_supply_total?.value
  const usdt = m.usdt_supply?.value
  const usdc = m.usdc_supply?.value
  const parts = total && usdt != null && usdc != null ? [
    { label: 'USDT', v: usdt, color: '#26a17b' },
    { label: 'USDC', v: usdc, color: '#2775ca' },
    { label: 'Khác', v: Math.max(0, total - usdt - usdc), color: 'rgb(var(--fg) / 0.22)' },
  ] : []

  return (
    <div className="space-y-5 sm:space-y-6">
      <PageHeader icon={Coins} title="Stablecoin" desc="Lượng stablecoin tăng nghĩa là có thêm tiền sẵn sàng vào crypto, và ngược lại." />

      {parts.length > 0 && total && (
        <Card title="Cơ cấu nguồn cung stablecoin" subtitle={<>Tổng <b className="num text-fg">{compact(total)} USD</b> đang lưu hành.</>}>
          <div className="flex h-9 overflow-hidden rounded-2xl" role="img" aria-label={parts.map((p) => `${p.label} ${fmtNum((p.v / total) * 100, 1)}%`).join(', ')}>
            {parts.map((p) => (
              <div key={p.label} className="flex items-center justify-center text-[12.5px] font-bold text-white" style={{ width: `${(p.v / total) * 100}%`, background: p.color }}>
                {(p.v / total) > 0.12 && <span className="num">{fmtNum((p.v / total) * 100, 0)}%</span>}
              </div>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1.5 text-[13.5px]">
            {parts.map((p) => (
              <span key={p.label} className="inline-flex items-center gap-2">
                <span className="h-3 w-3 rounded-full" style={{ background: p.color }} />
                <b>{p.label}</b> <span className="num text-muted">{compact(p.v)} USD</span>
              </span>
            ))}
          </div>
        </Card>
      )}

      <MetricGrid className="lg:!grid-cols-3">
        <MetricCard m={m.stablecoin_supply_total} label="Tổng lượng lưu hành" icon={Database} spark={seriesVals(latest, 'stablecoin_supply', 60)} />
        <MetricCard m={m.usdt_supply} label="USDT đang lưu hành" icon={Coins} />
        <MetricCard m={m.usdc_supply} label="USDC đang lưu hành" icon={Coins} />
        <MetricCard m={m.usdt_price} label="Giá USDT" digits={4} icon={CircleDollarSign} />
        <MetricCard m={m.usdt_volume_24h} label="Khối lượng USDT 24h" icon={BarChart3} />
        <MetricCard m={m.usdc_volume_24h} label="Khối lượng USDC 24h" icon={BarChart3} />
      </MetricGrid>

      {supply && supply.points.length > 1 && (
        <Card title="Tổng lượng stablecoin 6 tháng qua" subtitle="Nguồn: DefiLlama">
          <LazySeries lines={[{ key: 's', label: supply.label, points: lastDays(supply.points, 180) }]} unit="USD" />
        </Card>
      )}

      {risks.length > 0 && (
        <Card title="Mức rủi ro hôm nay" subtitle="Ba nấc: thấp, trung bình, cao.">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {risks.map((r) => {
              const [label, why] = RISK_LABEL[r.key] ?? [r.label, r.note]
              const lv = RISK[r.risk]
              return (
                <div key={r.key} className={clsx('rounded-2xl p-4', lv.tile)} title={r.thresholds ? `Ngưỡng: ${r.thresholds.join(' / ')}` : undefined}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="text-[14px] font-bold leading-snug">{label}</div>
                    <lv.icon className={clsx('h-6 w-6 shrink-0', lv.text)} aria-hidden />
                  </div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="heading num text-[28px] font-extrabold leading-none">{fmtNum(r.value, 2)}{r.unit === '%' ? '%' : ''}</span>
                    <span className={clsx('kicker', lv.text)}>{lv.label}</span>
                  </div>
                  {/* Ba nấc: nấc sáng là mức hiện tại */}
                  <div className="mt-3 flex gap-1" aria-hidden>
                    {[1, 2, 3].map((i) => <span key={i} className={clsx('h-2 flex-1 rounded-full', i <= lv.step ? lv.bar : 'bg-fg/10')} />)}
                  </div>
                  <p className="mt-2.5 text-[12.5px] leading-snug text-muted">{why}</p>
                </div>
              )
            })}
          </div>
        </Card>
      )}
    </div>
  )
}
