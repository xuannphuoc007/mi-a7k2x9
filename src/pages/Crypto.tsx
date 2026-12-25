import { Activity, BarChart3, Bitcoin, Coins, Gauge, Layers, PieChart, Scale, Timer, Waves } from 'lucide-react'
import { useState } from 'react'
import { LazyCandle, LazySeries } from '../charts/lazy'
import { MetricCard, MetricGrid } from '../components/MetricCard'
import { SymbolBadge } from '../components/Ticker'
import { Card, PageHeader, Segmented, Stat } from '../components/ui'
import { useData } from '../hooks/useData'
import type { Snapshot } from '../types/snapshot'
import { fmtNum, fmtPct } from '../utils/format'
import { closes, lastDays, RANGES, seriesVals } from '../utils/series'

const SYMS = ['BTC', 'ETH', 'SOL', 'XRP', 'BNB'] as const
type Sym = (typeof SYMS)[number]
type Range = (typeof RANGES)[number]['value']

/** Chuỗi không có dữ liệu thì không hiển thị khung trống. */
function SeriesCard({ latest, k, title, range, type = 'area', zero }: {
  latest: Snapshot | null; k: string; title: string; range: number; type?: 'area' | 'bar'; zero?: boolean
}) {
  const s = latest?.series?.[k]
  const pts = lastDays(s?.points, Math.max(range, 7))
  if (!s || pts.length < 2) return null
  return (
    <div className="stat">
      <h3 className="font-semibold mb-2">{title}</h3>
      <LazySeries lines={[{ key: k, label: s.label, points: pts }]} unit={s.unit} type={type} zero={zero} />
    </div>
  )
}

/** Thanh chia phần: BTC, ETH và phần còn lại trong tổng vốn hoá. */
function ShareBar({ parts }: { parts: { label: string; pct: number; color: string }[] }) {
  return (
    <div>
      <div className="flex h-4 overflow-hidden rounded-full" role="img" aria-label={parts.map((p) => `${p.label} ${fmtNum(p.pct, 1)}%`).join(', ')}>
        {parts.map((p) => <div key={p.label} style={{ width: `${p.pct}%`, background: p.color }} />)}
      </div>
      <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[13px]">
        {parts.map((p) => (
          <span key={p.label} className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: p.color }} />{p.label} <b className="num">{fmtNum(p.pct, 1)}%</b>
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Crypto() {
  const { snap, latest } = useData()
  const [sym, setSym] = useState<Sym>('BTC')
  const [range, setRange] = useState<Range>('30')
  if (!snap) return null
  const m = snap.metrics
  const k = sym.toLowerCase()
  const cs = latest?.candles?.[sym]
  const days = Number(range)
  const candles = days === 1 ? (cs?.['1h'] ?? []).slice(-24) : (cs?.['1d'] ?? []).slice(-days)
  const vol = snap.tables.volatility?.[sym]
  const btcDom = m.btc_dominance?.value
  const ethDom = m.eth_dominance?.value

  return (
    <div className="space-y-5 sm:space-y-6">
      <PageHeader icon={Bitcoin} title="Crypto" right={
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Segmented value={sym} onChange={setSym}
            options={SYMS.map((s) => ({ value: s, label: <><SymbolBadge k={s.toLowerCase()} className="!h-[18px] !w-[18px] !text-[10px]" />{s}</> }))} />
          <Segmented value={range} onChange={setRange} options={RANGES.map((r) => ({ value: r.value, label: r.label }))} />
        </div>} />

      <MetricGrid>
        <MetricCard m={m[`${k}_price`]} label={`Giá ${sym}`} big icon={Coins} spark={closes(latest, sym, 30)} />
        <MetricCard m={m[`${k}_mcap`]} label="Vốn hoá" icon={Layers} />
        <MetricCard m={m[`${k}_volume_24h`]} label="Khối lượng 24h" icon={BarChart3} />
        {vol?.vol_30d != null && (
          <Stat icon={Activity} label="Độ biến động theo năm" value={fmtPct(vol.vol_30d, 1, false)}
            title="Độ lệch chuẩn lợi suất ngày, quy đổi theo năm. Nguồn: Binance."
            sub={vol.vol_7d != null ? <>7 ngày gần đây: <span className="num">{fmtPct(vol.vol_7d, 1, false)}</span></> : undefined}>
            {/* Thanh 0–150%: càng đầy càng dao động mạnh */}
            <div className="mt-2.5 h-1.5 rounded-full bg-fg/10" aria-hidden>
              <div className="h-full rounded-full bg-accent" style={{ width: `${Math.min(100, (vol.vol_30d / 150) * 100)}%` }} />
            </div>
          </Stat>
        )}
      </MetricGrid>

      {candles.length > 1 && (
        <Card title={`${sym}/USDT, nến ${days === 1 ? '1 giờ' : '1 ngày'}`} subtitle="Nguồn: Binance Spot.">
          <LazyCandle candles={candles} height={380} />
        </Card>
      )}

      <Card title={`Phái sinh ${sym}`} subtitle="Số liệu của riêng sàn OKX, không đại diện toàn thị trường.">
        <MetricGrid className="mb-3">
          <MetricCard m={m[`${k}_oi`]} label="Hợp đồng mở (OI)" icon={Layers} spark={seriesVals(latest, `${k}_oi`, 60)} />
          <MetricCard m={m[`${k}_funding`]} label="Funding mỗi 8 giờ" digits={4} icon={Timer} spark={seriesVals(latest, `${k}_funding`, 60)} />
          <MetricCard m={m[`${k}_ls_ratio`]} label="Tỷ lệ tài khoản Long/Short" digits={2} icon={Scale} spark={seriesVals(latest, `${k}_ls_ratio`, 60)} />
          <MetricCard m={m[`${k}_basis`]} label="Chênh giá hợp đồng so với spot" digits={4} icon={Gauge} />
        </MetricGrid>
        <div className="grid gap-3 lg:grid-cols-2">
          <SeriesCard latest={latest} k={`${k}_oi`} title="Hợp đồng mở" range={days} />
          <SeriesCard latest={latest} k={`${k}_funding`} title="Funding" range={days} zero />
          <SeriesCard latest={latest} k={`${k}_volume_delta`} title="Mua chủ động trừ bán chủ động" range={days} type="bar" />
          <SeriesCard latest={latest} k={`${k}_ls_ratio`} title="Tỷ lệ tài khoản Long/Short" range={days} />
        </div>
      </Card>

      <Card title="Toàn thị trường">
        {btcDom != null && (
          <div className="mb-4">
            <ShareBar parts={[
              { label: 'BTC', pct: btcDom, color: '#f7931a' },
              ...(ethDom != null ? [{ label: 'ETH', pct: ethDom, color: '#627eea' }] : []),
              { label: 'Còn lại', pct: Math.max(0, 100 - btcDom - (ethDom ?? 0)), color: 'rgb(var(--fg) / 0.22)' },
            ]} />
          </div>
        )}
        <MetricGrid>
          <MetricCard m={m.total_mcap} label="Tổng vốn hoá" icon={PieChart} />
          <MetricCard m={m.total_volume_24h} label="Tổng khối lượng 24h" icon={BarChart3} />
          <MetricCard m={m.btc_dominance} label="Tỷ trọng BTC" icon={Bitcoin} />
          <MetricCard m={m.eth_btc} label="ETH/BTC" digits={5} icon={Waves} />
        </MetricGrid>
      </Card>
    </div>
  )
}
