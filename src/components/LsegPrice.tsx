import { Lock } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { LazyCandle } from '../charts/lazy'
import type { Candle } from '../types/snapshot'
import { fmtNum } from '../utils/format'
import { deriveKeys, fetchSealed, forgetKeys, loadKeys, mergeLogs, open, saveKeys, type Keys, type PriceLog, type Sealed } from '../utils/lockedPrice'
import { Card, Fold, Segmented } from './ui'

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

type Row = { t: number; v: number; ch: number | null }

function Rows({ rows }: { rows: Row[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="table-news">
        <thead><tr><th>Giờ</th><th>USD/VND</th><th>Thay đổi</th></tr></thead>
        <tbody>
          {[...rows].reverse().map((r) => (
            <tr key={r.t}>
              <td className="num">{hm(r.t)}</td>
              <td>{f0(r.v)}</td>
              <td className={r.ch === null ? 'text-muted' : tone(r.ch)}>{r.ch === null ? 'đầu ngày' : sign(r.ch, 0)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function View({ log, onLock }: { log: PriceLog; onLock: () => void }) {
  const [pick, setPick] = useState<string | null>(null)
  const [frame, setFrame] = useState<Frame>('30')
  const candles = useMemo(() => toCandles(log, frame), [log, frame])
  const days = [...new Set(log.p.map(([t]) => vnDate(t)))]
  const lastDay = days[days.length - 1]
  const day = pick && days.includes(pick) ? pick : lastDay
  const pts = log.p.filter(([t]) => vnDate(t) === day)
  const rows: Row[] = pts.map(([t, v], i) => ({ t, v, ch: i ? v - pts[i - 1][1] : null }))
  const first = pts[0]?.[1] ?? 0
  const last = pts[pts.length - 1]?.[1] ?? 0
  const vals = pts.map(([, v]) => v)
  const live = day === lastDay
  const gaps = log.g.filter(([a]) => vnDate(a) === day)
  const recent = rows.filter((r) => r.ch !== null && r.t > log.at - 1800)
  const dev = (last / first - 1) * 100

  return (
    <Card title="USD/VND từ LSEG"
      subtitle={`Kiểm tra lần cuối ${hm(log.at)} ngày ${dmy(vnDate(log.at))}. Trong giờ làm việc, giá cập nhật mỗi phút.`}
      right={(
        <div className="flex flex-wrap items-center gap-2">
          <Segmented value={frame} options={FRAMES} onChange={setFrame} />
          <button onClick={onLock} className="rounded-full px-2.5 py-1 text-[13.5px] text-muted hover:bg-panel2 hover:text-fg">Khoá lại</button>
        </div>
      )}>
      <div className="space-y-5">
        <div>
          <LazyCandle candles={candles} height={320} daily={frame === 'day'} fx={frame !== 'day'} keepView />
          <p className="mt-2 text-[13px] text-muted">Dữ liệu từ {vnDate(candles[0].time).split('-').reverse().join('/')}. Kéo sang trái để xem cũ hơn, lăn chuột để phóng to, thu nhỏ.</p>
        </div>
        {pts.length > 0 && <>
        {days.length > 1 && (
          <select value={day} onChange={(e) => setPick(e.target.value)} aria-label="Chọn ngày giá LSEG"
            className="num cursor-pointer rounded-full bg-panel2 px-3 py-1.5 text-[14px] font-medium outline-none">
            {[...days].reverse().map((d) => <option key={d} value={d} className="bg-panel text-fg">{dmy(d)}</option>)}
          </select>
        )}
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span className="heading num text-[32px] font-extrabold leading-none">{f0(last)}</span>
          <span className={`num text-[14px] font-semibold ${tone(dev)}`}>{sign(last - first, 0)} đ ({sign(dev, 2)}%) so với đầu ngày</span>
          <span className="num text-[13.5px] text-muted">cao–thấp {f0(Math.max(...vals))}–{f0(Math.min(...vals))}, đổi giá {rows.length - 1} lần</span>
        </div>
        {gaps.length > 0 && (
          <p className="text-[13.5px] text-warn">Không lấy được giá lúc {gaps.map(([a, b]) => `${hm(a)}–${hm(b)}`).join(', ')}. Giá trong các đoạn này có thể đã đổi mà không ghi lại được.</p>
        )}
        {live && (
          <div>
            <h3 className="mb-2 text-[14.5px] font-semibold">Thay đổi trong 30 phút trước lần cập nhật cuối</h3>
            {recent.length ? <Rows rows={recent} /> : <p className="text-[13.5px] text-muted">Giá không đổi.</p>}
          </div>
        )}
        <Fold title={`Tất cả mốc giá trong ngày (${rows.length})`}><Rows rows={rows} /></Fold>
        </>}
        <p className="text-[13px] text-muted">Nguồn: LSEG, giá Mid tham khảo (bản thử nghiệm).</p>
      </div>
    </Card>
  )
}

export default function LsegPrice() {
  const [sealed, setSealed] = useState<Sealed | null>(null)
  const [log, setLog] = useState<PriceLog | null>(null)
  const [pw, setPw] = useState('')
  const [keep, setKeep] = useState(true)
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const keys = useRef<Keys | null>(null)
  const past = useRef<{ day: string; log: PriceLog | null } | null>(null)

  /** Giải mã bản mới nhất; false nếu khoá không khớp. */
  const show = useCallback(async (k: Keys, f: Sealed) => {
    const today = k.salt === f.salt ? await open(k, f) : null
    if (!today) return false
    const day = vnDate(today.at)
    // Lịch sử chỉ đổi khi sang ngày mới
    if (past.current?.day !== day) {
      const old = await fetchSealed('gia.json')
      past.current = { day, log: old && old.salt === k.salt ? await open(k, old) : null }
    }
    const next = mergeLogs(past.current.log, today)
    keys.current = k
    setLog((cur) => (cur?.at === next.at && cur.b.length === next.b.length ? cur : next))
    return true
  }, [])

  const refresh = useCallback(async () => {
    try {
      const f = await fetchSealed('nay.json')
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

  // Chưa có dữ liệu nào được đẩy lên thì ẩn hẳn
  if (!sealed) return null
  if (log?.b.length) {
    return <View log={log} onLock={() => { keys.current = null; past.current = null; setLog(null); void forgetKeys() }} />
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
    <Card title="USD/VND từ LSEG" subtitle="Nhập mật khẩu để xem giá.">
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
