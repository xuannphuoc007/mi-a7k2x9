import { useEffect, useState } from 'react'
import { LazySeries } from '../charts/lazy'
import { fmtNum } from '../utils/format'
import { Card, Fold } from './ui'

const vnDate = (t: number) => new Date(t * 1000).toLocaleDateString('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' })
const hm = (t: number) => new Intl.DateTimeFormat('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit' }).format(new Date(t * 1000))
const dmy = (d: string) => d.split('-').reverse().join('/')
const f0 = (v: number) => fmtNum(v, 0)
const sign = (v: number, digits: number) => `${v > 0 ? '+' : ''}${fmtNum(v, digits)}`
const tone = (v: number) => (v > 0 ? 'text-up' : v < 0 ? 'text-down' : 'text-muted')

/** at: lần kiểm tra giá cuối; p: các mốc giá đổi; g: khoảng không lấy được giá (giây epoch). */
interface PriceLog { at: number; p: [number, number][]; g: [number, number][] }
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

function View({ log }: { log: PriceLog }) {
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
    <Card title="USD/VND từ LSEG"
      subtitle={live ? `Kiểm tra lần cuối ${hm(log.at)} ngày ${dmy(day)}. Lấy giá mỗi phút, cập nhật lên trang mỗi 30 phút.` : `Ngày ${dmy(day)}.`}
      right={days.length > 1 ? (
            <select value={day} onChange={(e) => setPick(e.target.value)} aria-label="Chọn ngày giá LSEG"
              className="num cursor-pointer rounded-full bg-panel2 px-3 py-1.5 text-[14px] font-medium outline-none">
              {[...days].reverse().map((d) => <option key={d} value={d} className="bg-panel text-fg">{dmy(d)}</option>)}
            </select>
      ) : undefined}>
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
        <p className="text-[13px] text-muted">Nguồn: LSEG, giá Mid tham khảo (bản thử nghiệm).</p>
      </div>
    </Card>
  )
}

/** Nhánh riêng do máy trong công ty đẩy lên mỗi 30 phút, không cần build lại web. */
const URL = 'https://raw.githubusercontent.com/xuannphuoc007/mi-a7k2x9/gia-usdvnd/gia.json'

export default function LsegPrice() {
  const [log, setLog] = useState<PriceLog | null>(null)
  useEffect(() => {
    const load = async () => {
      try {
        const r = await fetch(URL, { cache: 'no-cache' })
        if (r.ok) setLog(await r.json())
      } catch { /* mất mạng: giữ giá đang hiện, lần sau thử lại */ }
    }
    void load()
    const id = setInterval(load, 5 * 60_000)
    return () => clearInterval(id)
  }, [])
  // Chưa có dữ liệu nào được đẩy lên thì ẩn hẳn
  return log?.p?.length ? <View log={log} /> : null
}
