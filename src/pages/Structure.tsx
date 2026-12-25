import clsx from 'clsx'
import { Network } from 'lucide-react'
import { useState } from 'react'
import { LazyCorr } from '../charts/lazy'
import CrossCharts from '../components/CrossCharts'
import RegimeBanner from '../components/RegimeBanner'
import { Card, Fold, Note, PageHeader, Segmented } from '../components/ui'
import { useData } from '../hooks/useData'
import { fmtNum } from '../utils/format'

const PAIRS: [string, string, string][] = [
  ['USD_BROAD', 'BTC', 'Đồng USD và BTC'], ['US10Y', 'BTC', 'Lợi suất Mỹ 10 năm và BTC'], ['BTC', 'ETH', 'BTC và ETH'],
  ['BTC', 'SOL', 'BTC và SOL'], ['ETH', 'SOL', 'ETH và SOL'], ['USDVND', 'USDTVND', 'USD/VND và USDT/VND'],
  ['BTC_FUNDING', 'BTC', 'Funding BTC và giá BTC'], ['BTC_OI', 'BTC', 'Hợp đồng mở BTC và giá BTC'], ['STABLE', 'BTC', 'Lượng stablecoin và BTC'],
]

const RULE: Record<string, string> = {
  '|USDT peg deviation| (%)': 'USDT lệch khỏi 1 USD (%)',
  '|P2P premium| (%)': 'USDT cao hơn ngân hàng (%)',
  'Stablecoin supply 7D (%)': 'Lượng stablecoin, 7 ngày (%)',
  'BTC realized vol 7D annualized (%)': 'Độ biến động BTC, 7 ngày (%)',
  '|BTC 24h| (%)': 'BTC trong 24 giờ (%)',
  'BTC so với SMA20 (%)': 'BTC so với trung bình 20 ngày (%)',
  'BTC 7D (%)': 'BTC trong 7 ngày (%)',
  'Fear & Greed': 'Chỉ số sợ hãi và tham lam',
  'US10Y 7D (bp)': 'Lợi suất Mỹ 10 năm, 7 ngày (bp)',
  'BTC funding (%/8h)': 'Funding BTC (%/8 giờ)',
}

const GROUP: Record<string, string> = { 'Liquidity Stress': 'Căng thanh khoản', 'High Volatility': 'Biến động mạnh', Score: 'Điểm xu hướng' }

export default function Structure() {
  const { snap } = useData()
  const [w, setW] = useState('30')
  if (!snap) return null
  const corr = snap.correlation
  const reg = snap.regime
  const win = corr?.windows[w]
  const get = (a: string, b: string) => {
    if (!corr || !win) return { r: null as number | null, n: 0 }
    const i = corr.assets.indexOf(a)
    const j = corr.assets.indexOf(b)
    if (i < 0 || j < 0) return { r: null, n: 0 }
    return { r: win.matrix[i][j], n: win.n[i][j] }
  }
  const pairs = PAIRS.map(([a, b, l]) => ({ l, ...get(a, b) })).filter((p) => p.r !== null)
  const rules = (reg?.rules ?? []).filter((r) => r.triggered !== null)

  return (
    <div className="space-y-5 sm:space-y-6">
      <PageHeader icon={Network} title="Liên thị trường" desc="Các thị trường đang đi cùng chiều hay ngược chiều nhau."
        right={<Segmented value={w} onChange={setW} options={[{ value: '7', label: '7 ngày' }, { value: '30', label: '30 ngày' }, { value: '90', label: '90 ngày' }]} />} />

      <CrossCharts data={snap.tables.cross_market} />

      {reg && <div className="tile bg-accent/10 p-5 sm:p-6"><RegimeBanner regime={reg} why={snap.tables.digest?.regime_why} /></div>}

      {pairs.length > 0 && (
        <Card title="Các cặp đáng theo dõi" subtitle="Càng gần +1: càng đi cùng chiều. Càng gần −1: càng đi ngược chiều.">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {pairs.map(({ l, r }) => {
              const strong = Math.abs(r!) >= 0.7 ? 'Mạnh' : Math.abs(r!) >= 0.4 ? 'Vừa' : 'Yếu'
              return (
                <div key={l} className="stat">
                  <div className="text-[13.5px] font-bold leading-snug">{l}</div>
                  <div className="mt-2 flex items-baseline justify-between gap-2">
                    <span className={clsx('heading num text-[26px] font-extrabold leading-none', r! < 0 && 'text-down')}>{r! > 0 ? '+' : r! < 0 ? '−' : ''}{Math.abs(r!).toFixed(2).replace('.', ',')}</span>
                    <span className="text-[12.5px] font-semibold text-muted">{strong} · {r! >= 0 ? 'cùng chiều' : 'ngược chiều'}</span>
                  </div>
                  {/* Thanh từ −1 đến +1, vạch giữa là 0 */}
                  <div className="relative mt-3 h-2 rounded-full bg-fg/10" aria-hidden>
                    <span className="absolute left-1/2 top-1/2 h-3.5 w-px -translate-y-1/2 bg-fg/40" />
                    <span className={clsx('absolute top-0 bottom-0 rounded-full', r! > 0 ? 'left-1/2 bg-accent' : 'right-1/2 bg-down')} style={{ width: `${Math.abs(r!) * 50}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
        </Card>
      )}

      {corr && corr.assets.length > 1 && (
        <Card title="Bảng tương quan đầy đủ">
          <LazyCorr corr={corr} window={w} />
        </Card>
      )}

      {rules.length > 0 && (
        <Card title="Vì sao có trạng thái này" subtitle="Quy tắc cố định, không dùng AI. Mỗi nhãn là một quy tắc: đỏ là kéo về phía rủi ro, xanh là ủng hộ xu hướng.">
          <div className="mb-3 flex flex-wrap gap-1.5">
            {rules.map((r) => {
              const hit = r.group === 'Score' ? r.effect : r.triggered ? -1 : 0
              return (
                <span key={r.group + r.name} title={`${fmtNum(r.value)} · ngưỡng ${r.threshold}`}
                  className={clsx('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12.5px] font-semibold',
                    hit > 0 ? 'bg-up/10 text-up' : hit < 0 ? 'bg-down/10 text-down' : 'bg-fg/[0.08] text-muted')}>
                  <span className={clsx('h-1.5 w-1.5 rounded-full', hit > 0 ? 'bg-up' : hit < 0 ? 'bg-down' : 'bg-muted')} />
                  {RULE[r.name] ?? r.name}
                </span>
              )
            })}
          </div>
          <Fold title="Xem bảng giá trị và ngưỡng">
          <div className="overflow-x-auto">
            <table className="table-news">
              <thead><tr><th>Nhóm</th><th className="!text-left">Chỉ báo</th><th>Giá trị</th><th>Ngưỡng</th><th>Kết quả</th></tr></thead>
              <tbody>
                {rules.map((r) => (
                  <tr key={r.group + r.name}>
                    <td className="text-muted">{GROUP[r.group] ?? r.group}</td>
                    <td className="!text-left">{RULE[r.name] ?? r.name}</td>
                    <td>{fmtNum(r.value)}</td>
                    <td className="text-muted text-[13px]">{r.threshold}</td>
                    <td>
                      {r.group === 'Score'
                        ? <span className={clsx(r.effect > 0 ? 'text-up' : r.effect < 0 ? 'text-down' : 'text-muted')}>{r.effect > 0 ? '+1' : r.effect < 0 ? '−1' : '0'}</span>
                        : r.triggered ? <span className="text-down font-semibold">Kích hoạt</span> : <span className="text-muted">Không</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          </Fold>
        </Card>
      )}
      {corr?.notes && <Note>{corr.notes}</Note>}
    </div>
  )
}
