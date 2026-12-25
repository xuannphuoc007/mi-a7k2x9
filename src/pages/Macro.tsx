import { Briefcase, CalendarDays, DollarSign, Globe, Landmark, Percent, ShoppingCart, TrendingUp, Users, type LucideIcon } from 'lucide-react'
import { LazySeries } from '../charts/lazy'
import GlobalTable from '../components/GlobalTable'
import { MetricCard, MetricGrid } from '../components/MetricCard'
import { Card, PageHeader, Stat } from '../components/ui'
import { useData } from '../hooks/useData'
import { fmtNum } from '../utils/format'
import { lastDays } from '../utils/series'

// Vĩ mô Việt Nam nhập tay (config/manual_inputs.json); chỉ hiện khi đã có số
const VN_EXTRA: [string, string][] = [
  ['sbv_refinance_rate', 'Lãi suất tái cấp vốn'], ['sbv_rediscount_rate', 'Lãi suất tái chiết khấu'],
  ['vn_cpi_yoy', 'CPI so với cùng kỳ'], ['vn_credit_growth_ytd', 'Tăng trưởng tín dụng từ đầu năm'],
  ['vn_trade_balance', 'Cán cân thương mại'], ['vn_fx_reserves', 'Dự trữ ngoại hối'],
]

// Biểu tượng theo chủ đề của từng tín hiệu
const SIGNAL_ICON: [RegExp, LucideIcon][] = [
  [/fed/i, Landmark], [/lợi suất/i, TrendingUp], [/usd|đô/i, DollarSign], [/lạm phát|cpi|pce/i, ShoppingCart], [/việc làm|thất nghiệp/i, Users],
]
const signalIcon = (topic: string) => SIGNAL_ICON.find(([re]) => re.test(topic))?.[1] ?? Globe

function daysUntil(d: string) {
  const ms = new Date(`${d}T00:00:00+07:00`).getTime() - Date.now()
  return Math.ceil(ms / 86400000)
}

export default function Macro() {
  const { snap, latest } = useData()
  if (!snap) return null
  const m = snap.metrics
  const s = latest?.series ?? {}
  const sp = (k: string, n = 60) => (s[k]?.points ?? []).slice(-n).map((x) => x[1])
  const fomc = snap.tables.fomc
  const tu = m.dfedtaru?.value
  const tl = m.dfedtarl?.value
  const yields = ['dgs2', 'dgs10'].filter((k) => s[k]).map((k) => ({ key: k, label: s[k].label, points: lastDays(s[k].points, 365) }))
  const core = ['cpilfesl', 'pcepilfe'].filter((k) => s[k]).map((k) => ({ key: k, label: s[k].label, points: s[k].points }))
  const notes = snap.tables.sbv_policy_notes ?? []
  const signals = snap.tables.macro_signals ?? []

  return (
    <div className="space-y-5 sm:space-y-6">
      <PageHeader icon={Globe} title="Vĩ mô" desc="Thị trường thế giới, kinh tế Mỹ và Việt Nam." />

      {signals.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {signals.map((x, i) => {
            const Icon = signalIcon(x.topic)
            return (
              <div key={i} className="stat flex gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent" aria-hidden><Icon className="h-5 w-5" /></span>
                <div className="min-w-0">
                  <div className="kicker text-accent">{x.topic}</div>
                  <p className="mt-1 text-[14px] leading-snug">{x.text}</p>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <GlobalTable snap={snap} series={s} />

      <Card title="Lãi suất & đồng USD">
        <MetricGrid>
          {tl != null && tu != null && (
            <Stat icon={Landmark} label="Lãi suất mục tiêu của Fed" value={`${fmtNum(tl, 2)}–${fmtNum(tu, 2)}`} unit="%" spark={sp('dfedtaru', 260)} />
          )}
          {fomc?.next && (
            <Stat icon={CalendarDays} label="Họp FOMC kế tiếp" value={`${fomc.next.end.slice(8)}/${fomc.next.end.slice(5, 7)}`}
              sub={`còn ${Math.max(daysUntil(fomc.next.end), 0)} ngày${fomc.next.tentative ? ', dự kiến' : ''}`}>
              {/* Thanh đếm ngược trong 45 ngày: càng đầy càng gần ngày họp */}
              <div className="mt-2.5 h-1.5 rounded-full bg-fg/10" aria-hidden>
                <div className="h-full rounded-full bg-accent" style={{ width: `${Math.max(4, Math.min(100, (1 - Math.max(daysUntil(fomc.next.end), 0) / 45) * 100))}%` }} />
              </div>
            </Stat>
          )}
          <MetricCard m={m.dgs2} label="Lợi suất Mỹ 2 năm" icon={TrendingUp} spark={sp('dgs2')} />
          <MetricCard m={m.dgs10} label="Lợi suất Mỹ 10 năm" icon={TrendingUp} spark={sp('dgs10')} />
          <MetricCard m={m.t10y2y} label="Chênh 10 năm so với 2 năm" icon={Percent} spark={sp('t10y2y')} />
          <MetricCard m={m.dxy} label="DXY (ICE)" icon={DollarSign} spark={sp('dxy')} />
          <MetricCard m={m.dtwexbgs} label="Chỉ số USD rộng (FRED)" icon={DollarSign} spark={sp('dtwexbgs')} />
          <MetricCard m={m.sofr} label="SOFR, lãi suất qua đêm USD" icon={Percent} spark={sp('sofr')} />
          <MetricCard m={m.dtb4wk} label="Tín phiếu Mỹ 4 tuần" icon={Percent} spark={sp('dtb4wk')} />
        </MetricGrid>
      </Card>

      <Card title="Lạm phát & việc làm Mỹ">
        <MetricGrid>
          <MetricCard m={m.cpiaucsl} label="CPI" icon={ShoppingCart} spark={sp('cpiaucsl')} />
          <MetricCard m={m.cpilfesl} label="CPI lõi" icon={ShoppingCart} spark={sp('cpilfesl')} />
          <MetricCard m={m.pcepi} label="PCE" icon={ShoppingCart} spark={sp('pcepi')} />
          <MetricCard m={m.pcepilfe} label="PCE lõi" icon={ShoppingCart} spark={sp('pcepilfe')} />
          <MetricCard m={m.payems} label="Việc làm phi nông nghiệp" icon={Briefcase} spark={sp('payems')} />
          <MetricCard m={m.unrate} label="Tỷ lệ thất nghiệp" icon={Users} spark={sp('unrate')} />
        </MetricGrid>
      </Card>

      <div className="grid gap-4 sm:gap-5 lg:grid-cols-2">
        {yields.length > 0 && <Card title="Lợi suất trái phiếu Mỹ"><LazySeries lines={yields} unit="%" /></Card>}
        {s.t10y2y && (
          <Card title="Chênh lệch 10 năm so với 2 năm" subtitle="Dưới 0 là đường cong đảo ngược.">
            <LazySeries lines={[{ key: 'spread', label: s.t10y2y.label, points: lastDays(s.t10y2y.points, 365) }]} unit="%" zero />
          </Card>
        )}
        {s.dxy && <Card title="DXY"><LazySeries lines={[{ key: 'dxy', label: 'DXY', points: lastDays(s.dxy.points, 365) }]} unit="" /></Card>}
        {s.sofr && <Card title="SOFR"><LazySeries lines={[{ key: 'sofr', label: s.sofr.label, points: lastDays(s.sofr.points, 365) }]} unit="%" /></Card>}
        {core.length > 0 && <Card title="Lạm phát lõi so với cùng kỳ"><LazySeries lines={core} unit="%" /></Card>}
      </div>

      {(m.sbv_central_rate?.value != null || m.interbank_overnight_rate?.value != null || notes.length > 0 || VN_EXTRA.some(([k]) => m[k]?.value != null)) && (
        <Card title="Việt Nam">
          <MetricGrid>
            <MetricCard m={m.sbv_central_rate} label="Tỷ giá trung tâm NHNN" icon={Landmark} />
            <MetricCard m={m.interbank_overnight_rate} label="Lãi suất liên ngân hàng qua đêm VND" icon={Percent} />
            <MetricCard m={m.interbank_usd_overnight_rate} label="Lãi suất liên ngân hàng qua đêm USD" icon={Percent} />
            {VN_EXTRA.filter(([k]) => m[k]?.value != null).map(([k, label]) => <MetricCard key={k} m={m[k]} label={label} />)}
          </MetricGrid>
          {notes.length > 0 && (
            <ul className="mt-4 text-[15px]">
              {notes.map((n, i) => (
                <li key={i} className="py-2 border-t border-line flex gap-3">
                  <span className="num text-muted shrink-0">{n.date}</span>
                  <span>{n.text} {n.link && <a className="underline" href={n.link} target="_blank" rel="noreferrer">nguồn</a>}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      )}
    </div>
  )
}
