import clsx from 'clsx'
import { ArrowDownToLine, ArrowUpFromLine, Coins, MoveHorizontal } from 'lucide-react'
import { useMemo, useState } from 'react'
import { LazySeries } from '../charts/lazy'
import type { P2PIntraday as Data, P2PTick } from '../types/snapshot'
import { fmtNum } from '../utils/format'
import BandGauge from './BandGauge'
import { Card, EmptyState, Fold, Stat } from './ui'

const vnDate = (t: number) => new Date(t * 1000).toLocaleDateString('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' })
const hm = (t: number) => new Intl.DateTimeFormat('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit' }).format(new Date(t * 1000))
const dmy = (d: string) => d.split('-').reverse().join('/')
const f0 = (v: number | null | undefined) => fmtNum(v, 0)
const pct = (v: number) => `${v >= 0 ? '+' : ''}${fmtNum(v, 2)}%`
const mid = (k: P2PTick) => (k.buy && k.sell ? (k.buy + k.sell) / 2 : k.buy ?? k.sell ?? null)

function Side({ title, hint, best, med, n, prev, icon }: { title: string; hint: string; best: number | null; med: number | null; n: number; prev: number | null; icon: typeof Coins }) {
  const ch = best && prev ? best - prev : null
  return (
    <Stat icon={icon} big label={title} value={f0(best)} unit="đ"
      sub={<>{hint} · trung vị top {n}: <span className="num">{f0(med)}</span></>}>
      {ch !== null && ch !== 0 && (
        <span className={clsx('num mt-2 inline-flex rounded-full px-2 py-0.5 text-[12px] font-bold', ch > 0 ? 'bg-up/10 text-up' : 'bg-down/10 text-down')}>
          {ch > 0 ? '+' : ''}{f0(ch)} so với lần trước
        </span>
      )}
    </Stat>
  )
}

export default function P2PIntraday({ data }: { data?: Data }) {
  const [pick, setPick] = useState<string | null>(null)
  const byDay = useMemo(() => {
    const m = new Map<string, P2PTick[]>()
    for (const k of data?.ticks ?? []) {
      if (mid(k) === null) continue
      const d = vnDate(k.t)
      m.set(d, [...(m.get(d) ?? []), k])
    }
    return m
  }, [data])
  const dates = [...byDay.keys()].sort()

  const header = (
    <div className="flex flex-wrap items-end justify-between gap-3 pt-6">
      <div className="flex items-center gap-4">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent" aria-hidden><Coins className="h-7 w-7" /></span>
        <div>
          <h2 className="heading text-[28px] sm:text-[32px] font-extrabold leading-tight">USDT/VND P2P Binance</h2>
          <p className="text-[14.5px] text-muted mt-1 max-w-2xl">Giá chào mua/bán USDT, lấy mỗi lần web cập nhật.</p>
        </div>
      </div>
      {dates.length > 1 && (
        <select value={pick ?? dates[dates.length - 1]} onChange={(e) => setPick(e.target.value)} aria-label="Chọn ngày P2P"
          className="num cursor-pointer rounded-full bg-panel px-3 py-1.5 text-[14px] font-medium outline-none">
          {[...dates].reverse().map((d) => <option key={d} value={d} className="bg-panel text-fg">{dmy(d)}</option>)}
        </select>
      )}
    </div>
  )

  if (!data || dates.length === 0) {
    return (
      <div className="space-y-5 sm:space-y-6">
        {header}
        <EmptyState title="Chưa có dữ liệu">Điểm giá đầu tiên sẽ có sau lần cập nhật kế tiếp.</EmptyState>
      </div>
    )
  }

  const day = pick && byDay.has(pick) ? pick : dates[dates.length - 1]
  const ticks = byDay.get(day)!
  const first = ticks[0]
  const last = ticks[ticks.length - 1]
  const prev = ticks.length > 1 ? ticks[ticks.length - 2] : null
  const ref = mid(first)!
  const devs = ticks.map((k) => (mid(k)! / ref - 1) * 100)
  const dev = devs[devs.length - 1]
  const band = data.band_pct
  const outTicks = ticks.filter((_, i) => Math.abs(devs[i]) > band)
  const spread = last.buy && last.sell ? last.buy - last.sell : null
  const lineOf = (key: 'buy' | 'sell') => ticks.filter((k) => k[key]).map((k) => [k.t, k[key]!] as [number, number])
  const flat = (v: number) => ticks.map((k) => [k.t, v] as [number, number])

  return (
    <div className="space-y-5 sm:space-y-6">
      {header}

      <div className="grid gap-3 grid-cols-1 sm:grid-cols-3">
        <Side icon={ArrowDownToLine} title="Mua USDT (giá bán thấp nhất)" hint={`${dmy(day).slice(0, 5)} ${hm(last.t)}`} best={last.buy} med={last.buy_med} n={last.n_buy} prev={prev?.buy ?? null} />
        <Side icon={ArrowUpFromLine} title="Bán USDT (giá mua cao nhất)" hint={`${dmy(day).slice(0, 5)} ${hm(last.t)}`} best={last.sell} med={last.sell_med} n={last.n_sell} prev={prev?.sell ?? null} />
        <Stat icon={MoveHorizontal} big label="Chênh mua – bán" value={spread === null ? '—' : f0(spread)} unit={spread === null ? undefined : 'đ'}
          sub={<>{spread !== null && last.sell ? `${fmtNum((spread / last.sell) * 100, 2)}% · ` : ''}giá giữa {f0(mid(last))}</>} />
      </div>

      <Card title={`Biên ±${fmtNum(band, 1)}% trong ngày`}
        subtitle={`Mốc là giá giữa lúc ${hm(first.t)} (${f0(ref)}). Thanh đậm là khoảng đã đi qua, chấm là giá hiện tại.`}>
        <BandGauge dev={dev} low={Math.min(...devs)} high={Math.max(...devs)} band={band} refLabel={`đầu ngày (${hm(first.t)})`} />
        <p className="text-[13.5px] text-muted mt-3">
          {ticks.length} lần lấy giá trong ngày, {outTicks.length ? <span className="text-warn">{outTicks.length} lần ngoài biên ({outTicks.map((k) => hm(k.t)).join(', ')})</span> : 'không lần nào ngoài biên'}.
        </p>
      </Card>

      {ticks.length > 1 && (
        <Card title="Diễn biến trong ngày" subtitle={`Đường nét đứt là ±${fmtNum(band, 1)}% quanh mốc đầu ngày.`}>
          <LazySeries timeAxis height={240} unit="VND" lines={[
            { key: 'buy', label: 'Mua USDT', points: lineOf('buy'), color: 'rgb(var(--down))', step: true },
            { key: 'sell', label: 'Bán USDT', points: lineOf('sell'), color: 'rgb(var(--up))', step: true },
            { key: 'hi', label: `+${fmtNum(band, 1)}%`, points: flat(ref * (1 + band / 100)), dashed: true, color: 'rgb(var(--warn))' },
            { key: 'lo', label: `−${fmtNum(band, 1)}%`, points: flat(ref * (1 - band / 100)), dashed: true, color: 'rgb(var(--warn))' },
          ]} />
        </Card>
      )}

      <Card title="Các lần lấy giá">
        <Fold title={`Xem bảng ${ticks.length} lần lấy giá, mới nhất ở trên`}>
        <div className="overflow-x-auto">
          <table className="table-news">
            <thead><tr><th>Giờ</th><th>Mua USDT</th><th>Trung vị mua</th><th>Bán USDT</th><th>Trung vị bán</th><th>Chênh</th><th>So với đầu ngày</th></tr></thead>
            <tbody>
              {[...ticks].reverse().map((k) => {
                const d = (mid(k)! / ref - 1) * 100
                return (
                  <tr key={k.t}>
                    <td className="num">{hm(k.t)}</td>
                    <td>{f0(k.buy)}</td><td className="text-muted">{f0(k.buy_med)}</td>
                    <td>{f0(k.sell)}</td><td className="text-muted">{f0(k.sell_med)}</td>
                    <td>{k.buy && k.sell ? f0(k.buy - k.sell) : '—'}</td>
                    <td className={clsx(Math.abs(d) > band ? 'text-down font-semibold' : d > 0 ? 'text-up' : d < 0 ? 'text-down' : undefined)}>{pct(d)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        </Fold>
      </Card>

      <p className="text-[13px] text-muted">
        Nguồn: {data.source}. Bộ lọc: lệnh {fmtNum(data.amount_vnd / 1e6, 0)} triệu đồng, tỷ lệ hoàn thành ≥ {fmtNum(data.min_completion_rate * 100, 0)}%,
        ≥ {data.min_month_orders} lệnh/tháng, đủ USDT cho cả lệnh; lấy {data.top_n} giá tốt nhất. Giá chào trên P2P, không phải giá khớp.
      </p>
    </div>
  )
}
