import clsx from 'clsx'
import { Info } from 'lucide-react'
import type { CmChange, CmRow, CrossMarket } from '../types/snapshot'
import { fmtNum } from '../utils/format'
import { Card } from './ui'

// Giờ Việt Nam dạng "15:05 30/11"; số công bố theo ngày (00:00) chỉ ghi ngày
function at(iso: string | null): string {
  if (!iso) return ''
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', hour12: false })
    .formatToParts(new Date(iso)).map((x) => [x.type, x.value]))
  return iso.slice(11, 16) === '00:00' ? `${p.day}/${p.month}` : `${p.hour}:${p.minute} ${p.day}/${p.month}`
}
const tone = (v: number | null | undefined) => (v == null || Math.abs(v) < 0.005 ? 'text-muted' : v > 0 ? 'text-up' : 'text-down')
const sgn = (v: number, d = 2) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${fmtNum(Math.abs(v), d)}`

function Ch({ c }: { c?: CmChange | null }) {
  if (!c) return <span className="text-muted/60">—</span>
  return (
    <span className={clsx('num', tone(c.pct))} title={`${sgn(c.abs, 0)} đồng so với ${c.since ? c.since.split('-').reverse().join('/') : ''}`}>
      {sgn(c.pct)}%
    </span>
  )
}

function Tip({ text }: { text: string | null | undefined }) {
  if (!text) return null
  return (
    <span className="inline-flex align-middle ml-1 text-muted cursor-help" title={text} aria-label={text}>
      <Info size={13} />
    </span>
  )
}

const TH = 'text-left font-normal text-muted text-[12.5px] pb-1.5'
const THR = 'text-right font-normal text-muted text-[12.5px] pb-1.5'

function PriceTable({ rows }: { rows: CmRow[] }) {
  const has30 = rows.filter((r) => r.ch['30d']).length * 2 >= rows.length  // chỉ hiện khi đa số dòng đã có đủ 30 ngày lịch sử
  return (
    <table className="w-full text-[14px]">
      <thead>
        <tr><th className={TH}>Giá</th><th className={THR}>VND</th><th className={THR}>1N</th><th className={THR}>7N</th>{has30 && <th className={THR}>30N</th>}</tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.key} className="border-t border-line">
            <td className="py-1.5 pr-2">
              <div className="leading-tight">{r.label}<Tip text={[r.hint, r.source && `Nguồn: ${r.source}`].filter(Boolean).join(' · ')} /></div>
              <div className="text-[11.5px] text-muted">{at(r.as_of)}</div>
            </td>
            <td className="num text-right font-semibold whitespace-nowrap">{fmtNum(r.value, 0)}</td>
            <td className="text-right pl-2"><Ch c={r.ch['1d']} /></td>
            <td className="text-right pl-2"><Ch c={r.ch['7d']} /></td>
            {has30 && <td className="text-right pl-2"><Ch c={r.ch['30d']} /></td>}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function crossValue(r: CmRow): string {
  if (r.unit === '%') return r.key.startsWith('vol_') ? `${fmtNum(r.value, 2)}%` : `${sgn(r.value)}%`
  if (r.unit === 'USDT') return `${fmtNum(r.value / 1e6, 2)} triệu USDT`
  return `${sgn(r.value, 0)} đ`.replace(/^\+/, '')
}

// Trang Hôm nay chỉ hiện các dòng chính; đủ chi tiết ở trang Tỷ giá và Liên thị trường
const USD_KEYS = ['usdvnd_market', 'sbv_central_rate', 'usdvnd_interbank', 'usdvnd_vcb_buy_transfer', 'usdvnd_vcb_sell', 'usdvnd_free_sell']
const CROSS_KEYS = ['premium_buy', 'premium_sell', 'premium_ref', 'spread', 'liquidity']

export default function MarketCards({ data }: { data?: CrossMarket }) {
  if (!data) return null
  const usdRows = USD_KEYS.map((k) => data.usdvnd.find((r) => r.key === k)).filter((r): r is CmRow => !!r)
  const crossRows = CROSS_KEYS.map((k) => data.cross.find((r) => r.key === k)).filter((r): r is CmRow => !!r)
  const u = data.usdt
  const size = u.size_vnd ? `${fmtNum(u.size_vnd / 1e6, 0)} triệu đồng` : ''
  return (
    <Card title="Thị trường hôm nay" subtitle="Thay đổi so với 1 và 7 ngày trước. Rê chuột vào ⓘ để xem nguồn và công thức.">
      <div className="grid gap-x-10 gap-y-8 xl:grid-cols-3">
        <section>
          <h3 className="text-[15px] font-semibold mb-2">USD/VND</h3>
          <PriceTable rows={usdRows} />
        </section>

        <section>
          <h3 className="text-[15px] font-semibold mb-2">USDT/VND P2P <span className="font-normal text-muted text-[13px]">· lệnh {size}</span></h3>
          {(u.best_buy || u.best_sell) && (
            <div className="grid grid-cols-2 gap-3 mb-3">
              {u.best_buy && (
                <div className="border border-line rounded px-3 py-2">
                  <div className="text-[12px] text-muted">Mua USDT rẻ nhất</div>
                  <div className="num text-[19px] font-semibold">{fmtNum(u.best_buy.price, 0)}</div>
                  <div className="text-[12px] text-muted">{u.best_buy.exchange}</div>
                </div>
              )}
              {u.best_sell && (
                <div className="border border-line rounded px-3 py-2">
                  <div className="text-[12px] text-muted">Bán USDT được giá nhất</div>
                  <div className="num text-[19px] font-semibold">{fmtNum(u.best_sell.price, 0)}</div>
                  <div className="text-[12px] text-muted">{u.best_sell.exchange}</div>
                </div>
              )}
            </div>
          )}
          <table className="w-full text-[14px]">
            <thead>
              <tr>
                <th className={TH}>Sàn</th>
                <th className={THR} title="Giá người dùng trả khi MUA USDT (ask)">Mua</th>
                <th className={THR} title="Giá người dùng nhận khi BÁN USDT (bid)">Bán</th>
                <th className={THR} title="Ask − Bid">Spread</th>
                <th className={THR} title="Giá giữa của sàn so với trung vị 4 sàn">Lệch</th>
                <th className={THR}>1N</th>
              </tr>
            </thead>
            <tbody>
              {u.exchanges.map((e) => (
                <tr key={e.id} className="border-t border-line">
                  <td className="py-1.5">{e.name}<div className="text-[11.5px] text-muted">{at(e.as_of)}</div></td>
                  <td className={clsx('num text-right', u.best_buy?.exchange === e.name && 'font-semibold text-up')}>{fmtNum(e.ask, 0)}</td>
                  <td className={clsx('num text-right', u.best_sell?.exchange === e.name && 'font-semibold text-up')}>{fmtNum(e.bid, 0)}</td>
                  <td className="num text-right text-muted" title={e.spread_pct != null ? `${fmtNum(e.spread_pct, 2)}% giá giữa` : undefined}>{fmtNum(e.spread, 0)}</td>
                  <td className={clsx('num text-right', e.dev_pct != null && Math.abs(e.dev_pct) > 0.3 ? 'text-warn font-semibold' : 'text-muted')}>{e.dev_pct != null ? `${sgn(e.dev_pct)}%` : '—'}</td>
                  <td className="text-right pl-2"><Ch c={e.ch['1d']} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section>
          <h3 className="text-[15px] font-semibold mb-2">Liên thị trường</h3>
          <dl>
            {crossRows.map((r) => (
              <div key={r.key} className="border-t border-line py-1.5">
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-[14px] leading-tight">{r.label}<Tip text={r.formula ? `Công thức: ${r.formula}` : null} /></dt>
                  <dd className={clsx('num font-semibold whitespace-nowrap text-[14.5px]', r.key.startsWith('premium') || r.key === 'imbalance' ? tone(r.value) : undefined)}>{crossValue(r)}</dd>
                </div>
                {(r.hint || r.z != null) && (
                  <div className="text-[12px] text-muted mt-0.5">
                    {r.hint}
                    {r.z != null && Math.abs(r.z) >= 2 && <span className="text-warn"> · lệch {fmtNum(Math.abs(r.z), 1)} độ lệch chuẩn so với TB 30 ngày</span>}
                  </div>
                )}
              </div>
            ))}
          </dl>
        </section>
      </div>
    </Card>
  )
}
