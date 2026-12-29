import { Lock } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { LazySeries } from '../charts/lazy'
import { fmtNum } from '../utils/format'
import { deriveKeys, forgetKeys, loadKeys, LOCKED_URL, open, saveKeys, type Keys, type PriceLog, type Sealed } from '../utils/lockedPrice'
import { Card, Fold } from './ui'

const vnDate = (t: number) => new Date(t * 1000).toLocaleDateString('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' })
const hm = (t: number) => new Intl.DateTimeFormat('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit' }).format(new Date(t * 1000))
const dmy = (d: string) => d.split('-').reverse().join('/')
const f0 = (v: number) => fmtNum(v, 0)
const sign = (v: number, digits: number) => `${v > 0 ? '+' : ''}${fmtNum(v, digits)}`
const tone = (v: number) => (v > 0 ? 'text-up' : v < 0 ? 'text-down' : 'text-muted')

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
  const days = [...new Set(log.p.map(([t]) => vnDate(t)))]
  const lastDay = days[days.length - 1]
  const day = pick && days.includes(pick) ? pick : lastDay
  const pts = log.p.filter(([t]) => vnDate(t) === day)
  const rows: Row[] = pts.map(([t, v], i) => ({ t, v, ch: i ? v - pts[i - 1][1] : null }))
  const first = pts[0][1]
  const last = pts[pts.length - 1][1]
  const vals = pts.map(([, v]) => v)
  const live = day === lastDay
  const gaps = log.g.filter(([a]) => vnDate(a) === day)
  const line: [number, number][] = live && log.at > pts[pts.length - 1][0] ? [...pts, [log.at, last]] : pts
  const recent = rows.filter((r) => r.ch !== null && r.t > log.at - 1800)
  const dev = (last / first - 1) * 100

  return (
    <Card title="USD/VND nội bộ"
      subtitle={live ? `Kiểm tra lần cuối ${hm(log.at)} ngày ${dmy(day)}. Lấy giá mỗi phút, cập nhật lên trang mỗi 30 phút.` : `Ngày ${dmy(day)}.`}
      right={(
        <div className="flex items-center gap-2">
          {days.length > 1 && (
            <select value={day} onChange={(e) => setPick(e.target.value)} aria-label="Chọn ngày giá nội bộ"
              className="num cursor-pointer rounded-full bg-panel2 px-3 py-1.5 text-[14px] font-medium outline-none">
              {[...days].reverse().map((d) => <option key={d} value={d} className="bg-panel text-fg">{dmy(d)}</option>)}
            </select>
          )}
          <button onClick={onLock} className="rounded-full px-3 py-1.5 text-[13.5px] text-muted hover:bg-panel2 hover:text-fg">Khoá lại</button>
        </div>
      )}>
      <div className="space-y-5">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span className="heading num text-[32px] font-extrabold leading-none">{f0(last)}</span>
          <span className={`num text-[14px] font-semibold ${tone(dev)}`}>{sign(last - first, 0)} đ ({sign(dev, 2)}%) so với đầu ngày</span>
          <span className="num text-[13.5px] text-muted">cao–thấp {f0(Math.max(...vals))}–{f0(Math.min(...vals))}, đổi giá {rows.length - 1} lần</span>
        </div>
        {gaps.length > 0 && (
          <p className="text-[13.5px] text-warn">Không lấy được giá lúc {gaps.map(([a, b]) => `${hm(a)}–${hm(b)}`).join(', ')}. Đường đi ngang ở các đoạn này không có nghĩa là giá đứng yên.</p>
        )}
        {line.length > 1 && <LazySeries timeAxis height={260} unit="VND" lines={[{ key: 'mid', label: 'USD/VND', points: line, step: true }]} />}
        {live && (
          <div>
            <h3 className="mb-2 text-[14.5px] font-semibold">Thay đổi trong 30 phút trước lần cập nhật cuối</h3>
            {recent.length ? <Rows rows={recent} /> : <p className="text-[13.5px] text-muted">Giá không đổi.</p>}
          </div>
        )}
        <Fold title={`Tất cả mốc giá trong ngày (${rows.length})`}><Rows rows={rows} /></Fold>
        <p className="text-[13px] text-muted">Nguồn: {log.s}. Chỉ dùng nội bộ.</p>
      </div>
    </Card>
  )
}

export default function LockedPrice() {
  const [file, setFile] = useState<Sealed | null>(null)
  const [log, setLog] = useState<PriceLog | null>(null)
  const [pw, setPw] = useState('')
  const [keep, setKeep] = useState(true)
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const keys = useRef<Keys | null>(null)

  const refresh = useCallback(async () => {
    try {
      const r = await fetch(LOCKED_URL, { cache: 'no-cache' })
      if (!r.ok) return
      const f: Sealed = await r.json()
      setFile(f)
      const k = keys.current ?? (await loadKeys())
      if (!k) return
      const o = k.salt === f.salt ? await open(k, f) : null
      keys.current = o ? k : null
      setLog(o)
    } catch { /* mất mạng: giữ giá đang hiện, lần sau thử lại */ }
  }, [])

  useEffect(() => {
    void refresh()
    const id = setInterval(refresh, 5 * 60_000)
    return () => clearInterval(id)
  }, [refresh])

  // Chưa có dữ liệu nào được đẩy lên thì ẩn hẳn
  if (!file) return null
  if (log?.p.length) {
    return <View log={log} onLock={() => { keys.current = null; setLog(null); void forgetKeys() }} />
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setMsg('')
    try {
      const k = await deriveKeys(pw, file)
      const o = await open(k, file)
      if (!o) setMsg('Sai mật khẩu.')
      else {
        keys.current = k
        setLog(o)
        setPw('')
        if (keep) await saveKeys(k)
      }
    } catch {
      setMsg('Trình duyệt này không mở được dữ liệu.')
    }
    setBusy(false)
  }

  return (
    <Card title="USD/VND nội bộ" subtitle="Chỉ dành cho team. Nhập mật khẩu để xem.">
      <form onSubmit={submit} className="flex flex-wrap items-center gap-3">
        <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} aria-label="Mật khẩu của team" placeholder="Mật khẩu của team" autoComplete="current-password"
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
