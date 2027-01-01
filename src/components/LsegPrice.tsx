import { Clock, Flag, Lock, Repeat2, TrendingUp } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { LazyCandle, LazySeries } from '../charts/lazy'
import type { Candle } from '../types/snapshot'
import { fmtNum } from '../utils/format'
import { deriveKeys, fetchPast, fetchToday, forgetKeys, loadKeys, mergeLogs, open, saveKeys, type Keys, type PriceLog, type Quote, type Sealed } from '../utils/lockedPrice'
import BandGauge from './BandGauge'
import { Card, EmptyState, Fold, Segmented, Stat } from './ui'

const vnDate = (t: number) => new Date(t * 1000).toLocaleDateString('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' })
const hm = (t: number) => new Intl.DateTimeFormat('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit' }).format(new Date(t * 1000))
const dmy = (d: string) => d.split('-').reverse().join('/')
const f0 = (v: number) => fmtNum(v, 0)
const sign = (v: number, digits: number) => `${v > 0 ? '+' : ''}${fmtNum(v, digits)}`
const tone = (v: number) => (v > 0 ? 'text-up' : v < 0 ? 'text-down' : 'text-muted')

type Frame = '30' | '60' | 'day'
const FRAMES: { value: Frame; label: string }[] = [{ value: '30', label: '30 phút' }, { value: '60', label: '1 giờ' }, { value: 'day', label: '1 ngày' }]

function toCandles(log: PriceLog, frame: Frame): Candle[] {
  const out: Candle[] = []
  for (const [t, open, high, low, close] of log.b) {
    const time = frame === 'day' ? Math.floor((t + 7 * 3600) / 86400) * 86400 : t - (t % (Number(frame) * 60))
    const c = out[out.length - 1]
    if (c?.time === time) {
      c.high = Math.max(c.high, high)
      c.low = Math.min(c.low, low)
      c.close = close
    } else out.push({ time, open, high, low, close, volume: 0 })
  }
  return out
}

/** Bid, Ask của một ngày: ưu tiên giá LSEG, không có thì lấy giá Convert. */
function quotesOf(log: PriceLog, day: string) {
  const of = (l: Quote[] = []) => l.filter(([t]) => vnDate(t) === day)
  const q = of(log.q)
  return q.length ? { quotes: q, convert: false } : { quotes: of(log.c), convert: true }
}

type Row = { t: number; v: number; ch: number | null; bid?: number; ask?: number }

function Rows({ rows }: { rows: Row[] }) {
  const quoted = rows.some((r) => r.bid !== undefined)
  return (
    <div className="overflow-x-auto">
      <table className="table-news">
        <thead><tr><th>Giờ</th>{quoted && <><th>Bid</th><th>Ask</th></>}<th>{quoted ? 'Mid' : 'USD/VND'}</th><th>Thay đổi</th></tr></thead>
        <tbody>
          {[...rows].reverse().map((r) => (
            <tr key={r.t}>
              <td className="num">{hm(r.t)}</td>
              {quoted && <><td>{r.bid === undefined ? '–' : f0(r.bid)}</td><td>{r.ask === undefined ? '–' : f0(r.ask)}</td></>}
              <td>{f0(r.v)}</td>
              <td className={r.ch === null ? 'text-muted' : tone(r.ch)}>{r.ch === null ? 'đầu ngày' : sign(r.ch, 0)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const pct = (v: number) => `${sign(v, 2)}%`
const RANGES = [{ value: '30', label: '1 tháng' }, { value: '90', label: '3 tháng' }, { value: '180', label: '6 tháng' }, { value: '365', label: '1 năm' }]

function View({ log, band, onLock }: { log: PriceLog; band: number; onLock: () => void }) {
  const [pick, setPick] = useState<string | null>(null)
  const [frame, setFrame] = useState<Frame>('30')
  const [range, setRange] = useState('30')
  const candles = useMemo(() => toCandles(log, frame), [log, frame])
  const daily = useMemo(() => toCandles(log, 'day'), [log])

  // Theo ngày
  const dateOf = (c: Candle) => new Date(c.time * 1000).toISOString().slice(0, 10)
  const o2c = (c: Candle) => (c.close / c.open - 1) * 100
  const bar = daily[daily.length - 1]
  const prev = daily.length > 1 ? daily[daily.length - 2] : null
  const forming = dateOf(bar) === vnDate(Date.now() / 1000)
  const vsPrev = prev ? (bar.close / prev.close - 1) * 100 : null
  const bars = daily.filter((c) => c.time > bar.time - Number(range) * 86400)
  const out = bars.filter((c) => Math.abs(o2c(c)) > band)
  const noon = (c: Candle) => c.time + 12 * 3600
  const details = Object.fromEntries(bars.map((c) => [noon(c), [
    { label: 'Giá mở', value: f0(c.open) }, { label: 'Giá đóng', value: f0(c.close) },
    { label: 'Cao nhất', value: f0(c.high) }, { label: 'Thấp nhất', value: f0(c.low) },
  ]]))

  // Trong một ngày
  const days = [...new Set(log.p.map(([t]) => vnDate(t)))]
  const lastDay = days[days.length - 1]
  const day = pick && days.includes(pick) ? pick : lastDay
  const pts = log.p.filter(([t]) => vnDate(t) === day)
  const { quotes, convert } = quotesOf(log, day)
  const src = convert ? 'Convert' : 'LSEG'
  const quoteAt = (t: number) => quotes.filter(([x]) => x <= t).pop()
  const rows: Row[] = pts.map(([t, v], i) => ({ t, v, ch: i ? v - pts[i - 1][1] : null, bid: quoteAt(t)?.[1], ask: quoteAt(t)?.[2] }))
  const open0 = pts[0]?.[1] ?? 0
  const last = pts[pts.length - 1]?.[1] ?? 0
  // Cao, thấp lấy từ nến của ngày đó, vì giá có thể chạm đỉnh, đáy giữa hai mốc
  const dayBar = daily.find((c) => dateOf(c) === day)
  const vals = [...pts.map(([, v]) => v), ...(dayBar ? [dayBar.high, dayBar.low] : [])]
  const dev = (v: number) => (v / open0 - 1) * 100
  const live = day === lastDay
  const gaps = log.g.filter(([a]) => vnDate(a) === day)
  const line: [number, number][] = pts.length && live && log.at > pts[pts.length - 1][0] ? [...pts, [log.at, last]] : pts
  const lastQuote = quotes[quotes.length - 1]
  const quoteLine = (i: 1 | 2): [number, number][] => {
    const q = quotes.map((x) => [x[0], x[i]] as [number, number])
    return live && lastQuote && log.at > lastQuote[0] ? [...q, [log.at, lastQuote[i]]] : q
  }
  // Giá mua, bán ở ô trên cùng luôn là của lần cập nhật mới nhất, không theo ngày đang chọn
  const now = quotesOf(log, vnDate(log.at))
  const nowQuote = now.quotes[now.quotes.length - 1]
  const nowTag = now.convert ? ' Convert' : ''
  const flat = (v: number) => line.map(([t]) => [t, v] as [number, number])
  const recent = rows.filter((r) => r.ch !== null && r.t > log.at - 1800)

  return (
    <div className="space-y-5 sm:space-y-6">
      <div className="grid gap-3 grid-cols-2 lg:grid-cols-4">
        <Stat icon={Clock} big label={nowQuote ? 'Giá Mid mới nhất' : 'Giá mới nhất'} value={f0(bar.close)} sub={`${hm(log.at)} ngày ${dmy(vnDate(log.at))}`} spark={daily.slice(-30).map((c) => c.close)}>
          {nowQuote && (
            <dl className="num mt-2 flex flex-wrap gap-x-3 gap-y-0.5 text-[13.5px]">
              {([[`Bid${nowTag}`, nowQuote[1]], [`Ask${nowTag}`, nowQuote[2]], ['Chênh', nowQuote[2] - nowQuote[1]]] as const).map(([k, v]) => (
                <div key={k} className="flex gap-1"><dt className="text-muted">{k}</dt><dd className="font-semibold">{f0(v)}</dd></div>
              ))}
            </dl>
          )}
        </Stat>
        <Stat icon={Repeat2} big label="So với đóng cửa hôm trước" value={vsPrev === null ? '–' : pct(vsPrev)} tone={vsPrev ? tone(vsPrev) : undefined}
          sub={prev ? `${f0(prev.close)} → ${f0(bar.close)}` : undefined} />
        <Stat icon={TrendingUp} big label={forming ? 'Mở → hiện tại' : 'Mở → đóng'} value={pct(o2c(bar))} tone={o2c(bar) ? tone(o2c(bar)) : undefined} sub={`${f0(bar.open)} → ${f0(bar.close)}`} />
        <Stat icon={Flag} big label={`Ngày vượt ±${fmtNum(band, 1)}% (${RANGES.find((r) => r.value === range)?.label})`} value={`${out.length} / ${bars.length}`} tone={out.length ? 'text-warn' : undefined}
          sub={out.length ? out.map((c) => dmy(dateOf(c)).slice(0, 5)).join(', ') : 'Không ngày nào vượt biên'} />
      </div>

      <Card title="Nến USD/VND" subtitle={`Dữ liệu từ ${dmy(vnDate(candles[0].time))}. Kéo sang trái để xem cũ hơn, lăn chuột để phóng to, thu nhỏ.`}
        right={<Segmented value={frame} options={FRAMES} onChange={setFrame} />}>
        <LazyCandle candles={candles} height={340} daily={frame === 'day'} fx={frame !== 'day'} keepView />
      </Card>

      <Card title="Mở → đóng mỗi ngày" subtitle={`Đường nét đứt là ±${fmtNum(band, 1)}%. Rê chuột vào cột để xem giá.`}
        right={<Segmented value={range} options={RANGES} onChange={setRange} />}>
        <LazySeries type="bar" height={220} unit="%" lines={[{ key: 'o2c', label: 'Mở → đóng', points: bars.map((c) => [noon(c), o2c(c)]) }]} refLines={[band, -band]} details={details} />
      </Card>

      {pts.length > 0 && (
        <Card title="Trong ngày"
          subtitle={`${dmy(day)}. Mở ${f0(open0)} · ${live ? 'hiện tại' : 'đóng'} ${f0(last)} (${pct(dev(last))}) · cao–thấp ${f0(Math.max(...vals))}–${f0(Math.min(...vals))} · đổi giá ${rows.length - 1} lần`}
          right={days.length > 1 ? (
            <select value={day} onChange={(e) => setPick(e.target.value)} aria-label="Chọn ngày"
              className="num cursor-pointer rounded-full bg-panel2 px-3 py-1.5 text-[14px] font-medium outline-none">
              {[...days].reverse().map((d) => <option key={d} value={d} className="bg-panel text-fg">{dmy(d)}</option>)}
            </select>
          ) : undefined}>
          <div className="space-y-5">
            <BandGauge dev={dev(last)} low={dev(Math.min(...vals))} high={dev(Math.max(...vals))} band={band} refLabel={`giá mở ${f0(open0)}`} />
            {gaps.length > 0 && (
              <p className="text-[13.5px] text-warn">Không lấy được giá lúc {gaps.map(([a, b]) => `${hm(a)}–${hm(b)}`).join(', ')}. Giá trong các đoạn này có thể đã đổi mà không ghi lại được.</p>
            )}
            {line.length > 1 && (
              <LazySeries timeAxis height={260} unit="VND" lines={[
                { key: 'price', label: quotes.length ? 'Mid (LSEG)' : 'USD/VND (LSEG)', points: line, step: true },
                ...(quotes.length ? [
                  { key: 'bid', label: `Bid (${src})`, points: quoteLine(1), step: true, color: 'rgb(var(--up))' },
                  { key: 'ask', label: `Ask (${src})`, points: quoteLine(2), step: true, color: 'rgb(var(--down))' },
                ] : []),
                { key: 'hi', label: `+${fmtNum(band, 1)}%`, points: flat(open0 * (1 + band / 100)), dashed: true, color: 'rgb(var(--warn))' },
                { key: 'open', label: 'Mở cửa', points: flat(open0), dashed: true, color: 'rgb(var(--muted))' },
                { key: 'lo', label: `−${fmtNum(band, 1)}%`, points: flat(open0 * (1 - band / 100)), dashed: true, color: 'rgb(var(--warn))' },
              ]} />
            )}
            {live && (
              <div>
                <h3 className="mb-2 text-[14.5px] font-semibold">Thay đổi trong 30 phút gần nhất</h3>
                {recent.length ? <Rows rows={recent} /> : <p className="text-[13.5px] text-muted">Giá không đổi.</p>}
              </div>
            )}
            <Fold title={`Tất cả mốc giá trong ngày (${rows.length})`}><Rows rows={rows} /></Fold>
          </div>
        </Card>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-muted">
        <p>Nguồn: LSEG, giá Mid tham khảo (bản thử nghiệm).{(log.c?.length ?? 0) > 0 && ' Bid, Ask ghi Convert là giá USDT/VND đang báo, đã gồm biên độ.'} Trong giờ làm việc, giá cập nhật mỗi phút.</p>
        <button onClick={onLock} className="rounded-full px-2.5 py-1 hover:bg-panel2 hover:text-fg">Khoá lại</button>
      </div>
    </div>
  )
}

export default function LsegPrice({ band }: { band: number }) {
  const [sealed, setSealed] = useState<Sealed | null>(null)
  const [log, setLog] = useState<PriceLog | null>(null)
  const [pw, setPw] = useState('')
  const [keep, setKeep] = useState(true)
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const keys = useRef<Keys | null>(null)
  const past = useRef<{ day: string; at: number; log: PriceLog | null } | null>(null)

  /** Giải mã bản mới nhất; false nếu khoá không khớp. */
  const show = useCallback(async (k: Keys, f: Sealed) => {
    const today = k.salt === f.salt ? await open(k, f) : null
    if (!today) return false
    const day = vnDate(today.at)
    // Lịch sử đổi khi sang ngày mới, hoặc khi nạp thêm giá cũ: 10 phút xem lại một lần
    if (past.current?.day !== day || Date.now() - past.current.at > 600_000) {
      const old = await fetchPast(day)
      past.current = { day, at: Date.now(), log: old && old.salt === k.salt ? await open(k, old) : null }
    }
    const next = mergeLogs(past.current.log, today)
    keys.current = k
    // Bản lưu tạm có thể cũ hơn giá đang hiện: bỏ qua
    setLog((cur) => (cur && (cur.at > next.at || (cur.at === next.at && cur.b.length === next.b.length)) ? cur : next))
    return true
  }, [])

  const refresh = useCallback(async () => {
    try {
      const f = await fetchToday()
      if (!f) return
      setSealed(f)
      const k = keys.current ?? (await loadKeys())
      if (k && !(await show(k, f))) {
        // Đã đổi mật khẩu: hỏi lại
        keys.current = null
        past.current = null
        setLog(null)
      }
    } catch { /* mất mạng: giữ giá đang hiện, phút sau thử lại */ }
  }, [show])

  useEffect(() => {
    void refresh()
    const id = setInterval(() => { if (!document.hidden) void refresh() }, 60_000)
    const back = () => { if (!document.hidden) void refresh() }
    document.addEventListener('visibilitychange', back)
    return () => { clearInterval(id); document.removeEventListener('visibilitychange', back) }
  }, [refresh])

  if (!sealed) return <Card title="Giá LSEG"><EmptyState title="Chưa tải được giá">Trang tự thử lại mỗi phút.</EmptyState></Card>
  if (log?.b.length) {
    return <View log={log} band={band} onLock={() => { keys.current = null; past.current = null; setLog(null); void forgetKeys() }} />
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setMsg('')
    try {
      const k = await deriveKeys(pw, sealed)
      if (await show(k, sealed)) {
        setPw('')
        if (keep) await saveKeys(k)
      } else setMsg('Sai mật khẩu.')
    } catch {
      setMsg('Không mở được, kiểm tra mạng rồi thử lại.')
    }
    setBusy(false)
  }

  return (
    <Card title="Giá USD/VND từ LSEG" subtitle="Nhập mật khẩu để xem giá và biểu đồ.">
      <form onSubmit={submit} className="flex flex-wrap items-center gap-3">
        <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} aria-label="Mật khẩu xem giá LSEG" placeholder="Mật khẩu" autoComplete="current-password"
          className="min-w-0 flex-1 rounded-full border border-line bg-panel2 px-4 py-2 text-[14px] sm:max-w-xs" />
        <button type="submit" disabled={busy || !pw} className="inline-flex items-center gap-1.5 rounded-full bg-fg px-4 py-2 text-[14px] font-semibold text-bg disabled:opacity-50">
          <Lock className="h-3.5 w-3.5" aria-hidden />{busy ? 'Đang mở…' : 'Mở'}
        </button>
        <label className="inline-flex cursor-pointer items-center gap-2 text-[13.5px] text-muted">
          <input type="checkbox" checked={keep} onChange={(e) => setKeep(e.target.checked)} />Nhớ trên máy này
        </label>
        <p role="status" className="w-full text-[13.5px] text-down empty:hidden">{msg}</p>
      </form>
    </Card>
  )
}
