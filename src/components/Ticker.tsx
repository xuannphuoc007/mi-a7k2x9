import clsx from 'clsx'
import { Droplet, Landmark, Percent, Star } from 'lucide-react'
import { useMemo, type CSSProperties, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useData } from '../hooks/useData'
import type { Snapshot } from '../types/snapshot'
import { fmtNum, fmtTime } from '../utils/format'

interface Item {
  key: string
  sym: string
  value: string
  /** Thay đổi so với phiên trước; null khi nguồn không có. */
  ch: number | null
  unit: '%' | 'bp'
  to: string
}

const CRYPTO = ['btc', 'eth', 'sol', 'xrp', 'bnb'] as const

// [khoá metric, nhãn, số chữ số thập phân, hậu tố, đơn vị thay đổi]
const MACRO: [string, string, number, string, '%' | 'bp'][] = [
  ['xauusd', 'VÀNG', 2, '', '%'],
  ['brent', 'BRENT', 2, '', '%'],
  ['wti', 'WTI', 2, '', '%'],
  ['dxy', 'DXY', 2, '', '%'],
  ['eurusd', 'EUR/USD', 4, '', '%'],
  ['usdjpy', 'USD/JPY', 2, '', '%'],
  ['dgs10', 'US10Y', 2, '%', 'bp'],
]

const VND: [string, string][] = [
  ['usdvnd_market', 'USD/VND'],
  ['usdtvnd_p2p_mid', 'USDT/VND'],
  ['usdvnd_vcb_sell', 'VCB BÁN'],
  ['usdvnd_free_sell', 'CHỢ ĐEN'],
]

// Huy hiệu tròn trước mỗi mã: [màu nền, màu chữ, ký hiệu]
const GLYPH = 'h-3 w-3'
const BADGE: Record<string, [string, string, ReactNode]> = {
  usdvnd_market: ['#da251d', '#ffde00', <Star className={GLYPH} fill="currentColor" strokeWidth={0} />],
  usdtvnd_p2p_mid: ['#26a17b', '#fff', '₮'],
  usdvnd_vcb_sell: ['#00703c', '#fff', <Landmark className={GLYPH} strokeWidth={2.5} />],
  usdvnd_free_sell: ['#3f4654', '#fff', '$'],
  btc: ['#f7931a', '#fff', '₿'],
  eth: ['#627eea', '#fff', 'Ξ'],
  sol: ['#7c3aed', '#fff', 'S'],
  xrp: ['#23292f', '#fff', '✕'],
  bnb: ['#f0b90b', '#1e2026', '◆'],
  xauusd: ['#d4a017', '#fff', 'Au'],
  brent: ['#1f2937', '#fff', <Droplet className={GLYPH} fill="currentColor" strokeWidth={0} />],
  wti: ['#7c2d12', '#fff', <Droplet className={GLYPH} fill="currentColor" strokeWidth={0} />],
  dxy: ['#1e4fa3', '#fff', '$'],
  eurusd: ['#003399', '#ffcc00', '€'],
  usdjpy: ['#bc002d', '#fff', '¥'],
  gbpusd: ['#012169', '#fff', '£'],
  usdcnh: ['#de2910', '#ffde00', '元'],
  usdsgd: ['#ef3340', '#fff', 'S'],
  dgs10: ['#475569', '#fff', <Percent className={GLYPH} strokeWidth={3} />],
}

export function SymbolBadge({ k, className }: { k: string; className?: string }) {
  const b = BADGE[k]
  if (!b) return null
  return (
    <span aria-hidden className={clsx('inline-flex h-5 w-5 shrink-0 items-center justify-center self-center rounded-full text-[11px] font-bold leading-none ring-1 ring-fg/25', className)}
      style={{ background: b[0], color: b[1] }}>
      {b[2]}
    </span>
  )
}

function buildItems(snap: Snapshot): Item[] {
  const m = snap.metrics
  const cm = snap.tables.cross_market
  const out: Item[] = []

  for (const [key, sym] of VND) {
    const row = cm?.usdvnd.find((r) => r.key === key) ?? cm?.usdt.summary.find((r) => r.key === key)
    const value = row?.value ?? m[key]?.value
    if (value == null) continue
    let ch = row?.ch['1d']?.pct ?? null
    // Bản lưu cũ chưa có bảng liên thị trường: quy thay đổi tính bằng đồng ra phần trăm
    const d = m[key]?.change_24h
    if (ch === null && d != null && m[key]?.change_unit === 'đ' && value - d !== 0) ch = (d / (value - d)) * 100
    out.push({ key, sym, value: fmtNum(value, 0), ch, unit: '%', to: '/ty-gia' })
  }

  for (const k of CRYPTO) {
    const p = m[`${k}_price`]
    if (p?.value == null) continue
    const v = p.value
    out.push({
      key: k, sym: k.toUpperCase(), value: fmtNum(v, v >= 1000 ? 0 : v >= 10 ? 2 : 4),
      ch: p.change_24h ?? null, unit: '%', to: '/crypto',
    })
  }

  for (const [key, sym, digits, suffix, unit] of MACRO) {
    const x = m[key]
    if (x?.value == null) continue
    out.push({ key, sym, value: `${fmtNum(x.value, digits)}${suffix}`, ch: x.change_24h ?? null, unit, to: '/macro' })
  }
  return out
}

function changeText(ch: number, unit: '%' | 'bp'): string {
  const sign = ch > 0 ? '+' : ch < 0 ? '−' : ''
  return unit === 'bp' ? `${sign}${fmtNum(Math.abs(ch), 0)} bp` : `${sign}${fmtNum(Math.abs(ch), 2)}%`
}

function Cell({ it, search, hidden }: { it: Item; search: string; hidden?: boolean }) {
  const flat = it.ch === null || Math.abs(it.ch) < (it.unit === 'bp' ? 0.5 : 0.005)
  return (
    <Link to={{ pathname: it.to, search }} tabIndex={hidden ? -1 : undefined}
      className="flex shrink-0 items-baseline gap-2 whitespace-nowrap border-l border-line px-4 py-2.5 text-[13px] hover:bg-panel2">
      <SymbolBadge k={it.key} />
      <span className="font-bold tracking-wide">{it.sym}</span>
      <span className="num font-medium">{it.value}</span>
      {it.ch !== null && (
        <span className={clsx('num font-semibold', flat ? 'text-muted' : it.ch > 0 ? 'text-up' : 'text-down')}>
          {!flat && <span className="mr-1 text-[9px]" aria-hidden>{it.ch > 0 ? '▲' : '▼'}</span>}{changeText(it.ch, it.unit)}
        </span>
      )}
    </Link>
  )
}

/** Dải giá chạy ngang dưới thanh điều hướng. Số lấy từ bản dữ liệu đang xem, không phải giá thời gian thực. */
export default function Ticker() {
  const { snap } = useData()
  const loc = useLocation()
  const items = useMemo(() => (snap ? buildItems(snap) : []), [snap])
  if (!items.length) return null

  // Mỗi nửa phải dài hơn bề ngang màn hình thì vòng lặp mới liền mạch
  const half: Item[] = []
  while (half.length < 24) half.push(...items)

  return (
    <div className="on-ink flex items-stretch dark:border-y dark:border-line" role="region" aria-label="Bảng giá chạy ngang">
      {/* Nhãn cố định bên trái: giờ lấy số, để không ai tưởng là giá thời gian thực */}
      <div className="kicker z-10 flex shrink-0 items-center gap-1.5 bg-[#2b4bff] px-3 text-white sm:px-4" title="Giờ lấy số liệu">
        Giá <span>{fmtTime(snap?.generated_at, false)}</span>
      </div>
      <div className="ticker min-w-0 flex-1" style={{ '--ticker-dur': `${half.length * 3.4}s` } as CSSProperties}>
        <div className="ticker-track">
          <div className="flex">
            {half.map((it, i) => <Cell key={`${it.key}-${i}`} it={it} search={loc.search} hidden={i >= items.length} />)}
          </div>
          <div className="flex" aria-hidden>
            {half.map((it, i) => <Cell key={`${it.key}-${i}`} it={it} search={loc.search} hidden />)}
          </div>
        </div>
      </div>
    </div>
  )
}
