import clsx from 'clsx'
import {
  ArrowLeftRight, CalendarDays, ChevronDown, Fuel, Gavel, Gem, Globe, Landmark, LineChart, Newspaper, Percent, Scale,
  ShieldAlert, Ship, ShoppingCart, Table2, type LucideIcon,
} from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Sparkline } from '../charts/Sparkline'
import FxLadder from '../components/FxLadder'
import { LibraryBanner } from '../components/LibraryPromo'
import { MoodGauge } from '../components/Illustrations'
import MarketCards from '../components/MarketCards'
import MarketView from '../components/MarketView'
import QuickCards from '../components/QuickCards'
import RegimeBanner from '../components/RegimeBanner'
import { SymbolBadge } from '../components/Ticker'
import { Card, Change } from '../components/ui'
import WidgetPromo from '../components/WidgetPromo'
import { useData } from '../hooks/useData'
import type { NewsItem, Snapshot } from '../types/snapshot'
import { compact, fmtChange, fmtNum, fmtTime, toneOf } from '../utils/format'

const COINS = [
  ['btc', 'BTC', 'Bitcoin'], ['eth', 'ETH', 'Ethereum'], ['sol', 'SOL', 'Solana'],
  ['xrp', 'XRP', 'Ripple'], ['bnb', 'BNB', 'BNB Chain'],
] as const

function priceText(v: number): string {
  return fmtNum(v, v >= 1000 ? 0 : v >= 10 ? 2 : 4)
}

/** Mỗi đồng một thẻ: giá, mức đổi 24 giờ và đường giá 30 ngày (chỉ có ở bản mới nhất). */
function CoinCards({ snap }: { snap: Snapshot }) {
  const m = snap.metrics
  const rows = COINS.filter(([k]) => m[`${k}_price`]?.value != null)
  if (!rows.length) return null
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {rows.map(([k, sym, name]) => {
        const p = m[`${k}_price`]
        const ch = p.change_24h ?? null
        const t = toneOf(ch)
        const closes = (snap.candles?.[sym]?.['1d'] ?? []).slice(-30).map((c) => c.close)
        return (
          <div key={k} className="rounded-2xl bg-bg p-3.5">
            <div className="flex items-center gap-2">
              <SymbolBadge k={k} className="!h-7 !w-7 !text-[14px]" />
              <div className="min-w-0 leading-tight">
                <div className="font-bold">{sym}</div>
                <div className="truncate text-[12px] text-muted">{name}</div>
              </div>
            </div>
            <div className="heading num mt-3 text-[24px] font-extrabold leading-none">{priceText(p.value!)}</div>
            <span className={clsx('num mt-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[12.5px] font-bold',
              t === 'up' && 'bg-up/10 text-up', t === 'down' && 'bg-down/10 text-down', t === 'flat' && 'bg-fg/10 text-muted')}>
              {t !== 'flat' && <span className="text-[9px]" aria-hidden>{t === 'up' ? '▲' : '▼'}</span>}{fmtChange(ch)}
            </span>
            {closes.length > 1 && <Sparkline data={closes} className="mt-3 h-10 w-full" />}
            <div className="mt-2 text-[12px] text-muted">7 ngày <Change v={p.change_7d} className="font-semibold" /></div>
          </div>
        )
      })}
    </div>
  )
}

function feelLabel(v: number): [string, string] {
  if (v < 25) return ['Rất sợ hãi', 'text-down']
  if (v < 45) return ['Sợ hãi', 'text-down']
  if (v <= 55) return ['Trung tính', 'text-fg']
  if (v <= 75) return ['Tham lam', 'text-up']
  return ['Rất tham lam', 'text-up']
}

function Sentiment({ v }: { v: number }) {
  const [label, tone] = feelLabel(v)
  return (
    <div className="flex h-full flex-col">
      <div className="kicker text-muted">Tâm lý nhà đầu tư crypto</div>
      <div className="relative mx-auto mt-3 w-full max-w-[270px]">
        <MoodGauge value={v} className="w-full" />
        <div className="absolute inset-x-0 bottom-0 flex justify-between text-[11.5px] text-muted translate-y-[115%]">
          <span>Sợ hãi</span><span>Tham lam</span>
        </div>
      </div>
      <div className="mt-6 text-center">
        <span className="heading num text-[40px] font-extrabold leading-none">{fmtNum(v, 0)}</span>
        <span className="text-[14px] font-semibold text-muted">/100</span>
        <div className={clsx('heading text-[20px] font-bold leading-tight', tone)}>{label}</div>
      </div>
    </div>
  )
}

const TOPIC_ICON: Record<string, LucideIcon> = {
  fed: Percent, inflation: ShoppingCart, sbv: Landmark, trade: Ship, geo: Globe, politics: Scale, energy: Fuel, gold: Gem,
  markets: LineChart, crypto_policy: Gavel, crypto_risk: ShieldAlert, crypto_flow: ArrowLeftRight,
}
const TONE = { positive: ['Tin tích cực', 'bg-up/10 text-up'], negative: ['Tin tiêu cực', 'bg-down/10 text-down'] } as const
const CHIP = 'inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[12px] font-semibold'

/** Một tin: biểu tượng chủ đề, tiêu đề, vài nhãn ngắn thay cho đoạn giải thích. */
function Story({ n }: { n: NewsItem }) {
  const Icon = TOPIC_ICON[n.topic] ?? Newspaper
  const tone = n.tone && n.tone.label !== 'neutral' ? TONE[n.tone.label] : null
  return (
    <article className="flex gap-3 rounded-2xl bg-bg p-3.5" title={n.effects_basis ?? n.why}>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent" aria-hidden><Icon className="h-5 w-5" /></span>
      <div className="min-w-0">
        <div className="kicker text-accent">{n.topic_label}</div>
        <h3 className="heading mt-1 line-clamp-3 text-[16.5px] font-bold leading-snug">
          <a href={n.link} target="_blank" rel="noreferrer" className="hover:underline">{n.title}</a>
        </h3>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {(n.effects ?? []).map((e) => (
            <span key={e.market} className={clsx(CHIP, 'bg-fg/[0.08]')} title="Hướng tác động theo nội dung tin">
              <span className="text-[9px]" aria-hidden>{e.dir === 'up' ? '▲' : '▼'}</span>{e.market} {e.dir === 'up' ? 'tăng' : 'giảm'}
            </span>
          ))}
          {(n.reaction ?? []).map((r) => (
            <span key={r.label} className={clsx(CHIP, 'bg-fg/[0.08]')} title="Biến động thực tế trong 24 giờ">
              {r.label} <Change v={r.value} unit={r.unit} />
            </span>
          ))}
          {tone && <span className={clsx(CHIP, tone[1])}>{tone[0]}</span>}
        </div>
        <div className="mt-2 text-[12px] text-muted">{n.sources.join(', ')} · <span className="num">{fmtTime(n.published)}</span></div>
      </div>
    </article>
  )
}

const OPEN_KEY = 'mi-detail-open'

/** Bảng số dày chữ để gọn lại; ai cần thì mở, trình duyệt nhớ lựa chọn. Khi in thì luôn mở. */
function DetailTables({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(() => {
    try { return localStorage.getItem(OPEN_KEY) === '1' } catch { return false }
  })
  const [printing, setPrinting] = useState(false)
  useEffect(() => {
    const on = () => setPrinting(true)
    const off = () => setPrinting(false)
    window.addEventListener('beforeprint', on)
    window.addEventListener('afterprint', off)
    return () => { window.removeEventListener('beforeprint', on); window.removeEventListener('afterprint', off) }
  }, [])
  return (
    <details className="group" open={open || printing} onToggle={(e) => {
      const o = e.currentTarget.open
      if (printing) return
      setOpen(o)
      try { localStorage.setItem(OPEN_KEY, o ? '1' : '0') } catch { /* trình duyệt chặn storage */ }
    }}>
      <summary className="panel no-print flex cursor-pointer list-none items-center justify-between gap-3 !py-4 [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent"><Table2 className="h-5 w-5" /></span>
          <span>
            <span className="heading block text-[18px] font-bold leading-tight">Bảng số chi tiết</span>
            <span className="block text-[13px] text-muted">USD/VND, USDT từng sàn, chênh lệch giữa các thị trường</span>
          </span>
        </span>
        <ChevronDown className="h-5 w-5 shrink-0 text-muted transition-transform group-open:rotate-180" />
      </summary>
      <div className="mt-4 sm:mt-5">{children}</div>
    </details>
  )
}

const VISUAL_TAGS = new Set(['Đô la', 'USDT', 'Crypto', 'Dòng tiền'])

export default function Overview() {
  const { snap, isLatest } = useData()
  const loc = useLocation()
  if (!snap) return null
  const dg = snap.tables.digest
  const news = snap.tables.news ?? []
  const fng = snap.metrics.fear_greed?.value
  const mcap = snap.metrics.total_mcap
  // Bốn dòng tóm tắt chính đã thành thẻ hình; dòng còn lại (lịch họp Fed…) hiện thành nhãn ngắn
  const extras = (dg?.bullets ?? []).filter((b) => !VISUAL_TAGS.has(b.tag))

  return (
    <div className="space-y-5 sm:space-y-6">
      <div className="grid gap-4 sm:gap-5 lg:grid-cols-12">
        <section className="inverse tile relative flex flex-col overflow-hidden p-5 sm:p-8 lg:col-span-8">
          {/* Số ngày in chìm ở góc: mỗi ngày một khác */}
          <div aria-hidden className="heading num pointer-events-none absolute -right-2 -top-6 select-none text-[150px] sm:text-[240px] font-extrabold leading-none opacity-[0.07]">{snap.date.slice(8)}</div>
          <div className="kicker text-muted">Tóm tắt · {snap.date.split('-').reverse().slice(0, 2).join('/')}</div>
          {dg && (dg.hook ? (
            <>
              {/* Tít lớn là câu ngắn của câu chuyện nổi bật nhất; câu đầy đủ có số liệu nằm ngay dưới */}
              <h1 className="heading relative mt-3 text-[40px] sm:text-[62px] xl:text-[76px] font-extrabold leading-[0.98]"><span className="hook-title">{dg.hook}</span></h1>
              <p className="relative mt-3 max-w-3xl text-[16px] sm:text-[19px] font-medium leading-snug opacity-80">{dg.headline}</p>
            </>
          ) : (
            <h1 className="heading relative mt-3 text-[30px] sm:text-[44px] xl:text-[50px] font-extrabold leading-[1.04]">{dg.headline}</h1>
          ))}
          {extras.length > 0 && (
            <div className="relative mt-4 flex flex-wrap gap-2">
              {extras.map((b) => (
                <span key={b.tag} className="inline-flex items-center gap-1.5 rounded-full bg-fg/10 px-3 py-1 text-[13px] font-medium">
                  <CalendarDays className="h-3.5 w-3.5" />{b.text}
                </span>
              ))}
            </div>
          )}
          <div className="relative mt-6 sm:mt-auto sm:pt-8"><QuickCards snap={snap} /></div>
        </section>
        <aside className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1 lg:grid-rows-[auto_1fr]">
          <div className="tile bg-accent/10 p-5"><RegimeBanner regime={snap.regime} why={dg?.regime_why} /></div>
          {fng != null && <div className={clsx('tile p-5', fng < 45 ? 'bg-down/10' : fng > 55 ? 'bg-up/10' : 'bg-panel')}><Sentiment v={fng} /></div>}
        </aside>
      </div>

      <LibraryBanner />

      <WidgetPromo snap={snap} />

      <Card title={isLatest ? 'Giá đô hôm nay' : 'Giá đô ngày này'}
        right={<Link to={{ pathname: '/ty-gia', search: loc.search }} className="text-[14px] underline no-print">Từng ngân hàng, từng sàn</Link>}>
        <FxLadder snap={snap} />
      </Card>

      <Card title="Crypto"
        right={(
          <div className="flex flex-wrap items-baseline justify-end gap-x-4 gap-y-1 text-[14px]">
            {mcap?.value != null && (
              <span className="text-muted">Tổng vốn hoá <b className="num font-semibold text-fg">{compact(mcap.value)} USD</b> <Change v={mcap.change_24h} className="font-semibold" /></span>
            )}
            <Link to={{ pathname: '/crypto', search: loc.search }} className="underline no-print">Biểu đồ chi tiết</Link>
          </div>
        )}>
        <CoinCards snap={snap} />
      </Card>

      <MarketView data={snap.tables.market_view} />

      {news.length > 0 && (
        <Card title="Tin lớn trong ngày">
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {news.map((n) => <Story key={n.link} n={n} />)}
          </div>
          <p className="mt-3 text-[12.5px] text-muted">Số bên cạnh tin là biến động giá 24 giờ của cả thị trường, không có nghĩa tin đó là nguyên nhân.</p>
        </Card>
      )}

      {snap.tables.cross_market && (
        <DetailTables><MarketCards data={snap.tables.cross_market} /></DetailTables>
      )}
    </div>
  )
}
