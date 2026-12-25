import clsx from 'clsx'
import { ArrowLeftRight, Banknote, Coins, Landmark, Store, type LucideIcon } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import FxLadder from '../components/FxLadder'
import { Card, EmptyState, Fold, PageHeader, Segmented, Stat } from '../components/ui'
import { useData } from '../hooks/useData'
import type { FxGap } from '../types/snapshot'
import { fmtNum, fmtPct, fmtTime } from '../utils/format'
import { snapshotRows } from '../utils/snapshot'

function Gap({ label, g, icon }: { label: string; g?: FxGap | null; icon: LucideIcon }) {
  if (!g) return null
  return (
    <Stat icon={icon} label={label} big value={`${g.vnd > 0 ? '+' : g.vnd < 0 ? '−' : ''}${fmtNum(Math.abs(g.vnd), 0)}`} unit="đồng"
      sub={<span className="num font-semibold">{fmtPct(g.pct)}</span>} />
  )
}

/** Một nơi niêm yết giá: tên, vài mức giá, mức có lợi nhất cho người xem được tô xanh. */
function PriceCard({ name, badge, prices, foot, chips }: {
  name: ReactNode; badge: ReactNode; prices: { label: string; value: number | null; best?: boolean }[]; foot?: ReactNode; chips?: ReactNode
}) {
  return (
    <div className="stat">
      <div className="flex items-center gap-2.5">
        {badge}
        <div className="min-w-0 truncate font-bold">{name}</div>
      </div>
      <div className="mt-3 grid gap-2" style={{ gridTemplateColumns: `repeat(${prices.length}, minmax(0, 1fr))` }}>
        {prices.map((p) => (
          <div key={p.label}>
            <div className="text-[12px] leading-tight text-muted">{p.label}</div>
            <div className={clsx('heading num mt-1 text-[20px] font-extrabold leading-none', p.best && 'text-up')}>{fmtNum(p.value, 0)}</div>
            {p.best && <div className="mt-1 text-[11px] font-bold text-up">Tốt nhất</div>}
          </div>
        ))}
      </div>
      {chips && <div className="mt-3 flex flex-wrap gap-1.5">{chips}</div>}
      {foot && <div className="mt-2.5 text-[12px] text-muted">{foot}</div>}
    </div>
  )
}

const Tile = ({ icon: Icon }: { icon: LucideIcon }) => (
  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent" aria-hidden><Icon className="h-[18px] w-[18px]" /></span>
)
const Chip = ({ children }: { children: ReactNode }) => (
  <span className="num inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-fg/[0.08] px-2 py-0.5 text-[12px] font-semibold">{children}</span>
)
/** Sàn không dùng logo đồng coin để khỏi nhầm: chỉ là chữ cái đầu của tên sàn. */
const Initial = ({ name }: { name: string }) => (
  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-fg text-[15px] font-extrabold text-bg" aria-hidden>{name.charAt(0)}</span>
)

export default function FxRates() {
  const { snap } = useData()
  const fx = snap?.tables.fx
  const sizes = fx?.trade_sizes_vnd ?? []
  const [picked, setPicked] = useState<string | null>(null)
  if (!snap) return null
  const board = snapshotRows(snap)
  const fw = snap.tables.forward
  if (!fx) return <EmptyState title="Ngày này chưa có bảng tỷ giá">Hệ thống bắt đầu lưu bảng này từ ngày 05/11/2026.</EmptyState>

  const size = Number(picked ?? fx.reference_size_vnd ?? sizes[0])
  const vcb = fx.banks.find((b) => b.id === 'vcb')?.sell ?? null
  const rows = fx.platforms
    .map((p) => ({ p, r: p.by_size.find((s) => s.size_vnd === size) }))
    .filter((x) => x.r && (x.r.bid != null || x.r.ask != null))
  const maxBid = Math.max(...rows.map((x) => x.r!.bid ?? -Infinity))
  const minAsk = Math.min(...rows.map((x) => x.r!.ask ?? Infinity))
  const bankSellMin = Math.min(...fx.banks.map((b) => b.sell ?? Infinity))
  const bankBuyMax = Math.max(...fx.banks.map((b) => b.buy_transfer ?? -Infinity))
  const sameFree = fx.free.length > 1 && fx.free.every((q) => q.buy === fx.free[0].buy && q.sell === fx.free[0].sell)

  return (
    <div className="space-y-5 sm:space-y-6">
      <PageHeader icon={Banknote} title="Tỷ giá" desc={(
        <span className="flex flex-wrap gap-1.5">
          <Chip><b>Mua vào</b> họ mua đô của bạn</Chip>
          <Chip><b>Bán ra</b> họ bán đô cho bạn</Chip>
          <span className="num inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-up/10 px-2 py-0.5 text-[12px] font-semibold text-up">Xanh là giá có lợi nhất cho bạn</span>
        </span>
      )} />

      <div className="grid gap-3 sm:grid-cols-3">
        <Gap icon={Store} label="Chợ đen so với ngân hàng" g={fx.gaps.free_vs_bank} />
        <Gap icon={Coins} label="USDT so với ngân hàng" g={fx.gaps.usdt_vs_bank} />
        <Gap icon={ArrowLeftRight} label="USDT so với chợ đen" g={fx.gaps.usdt_vs_free} />
      </div>

      <Card title="Các loại giá đô trên cùng một thước"><FxLadder snap={snap} /></Card>

      {fx.banks.length > 0 && (
        <Card title="Ngân hàng" subtitle="Đồng trên 1 USD.">
          <div className="grid gap-3 md:grid-cols-3">
            {fx.banks.map((b) => (
              <PriceCard key={b.id} name={b.name} badge={<Tile icon={Landmark} />} foot={<>Cập nhật <span className="num">{fmtTime(b.timestamp)}</span></>}
                prices={[
                  { label: 'Mua tiền mặt', value: b.buy_cash },
                  { label: 'Mua chuyển khoản', value: b.buy_transfer, best: b.buy_transfer === bankBuyMax },
                  { label: 'Bán ra', value: b.sell, best: b.sell === bankSellMin },
                ]} />
            ))}
          </div>
        </Card>
      )}

      {fx.free.length > 0 && (
        <Card title="Chợ đen" subtitle={sameFree ? 'Các trang đang báo cùng một giá, nhiều khả năng dùng chung nguồn.' : 'Không có nguồn chính thức, số do các trang tỷ giá công bố.'}>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {fx.free.map((q) => (
              <PriceCard key={q.source} badge={<Tile icon={Store} />} foot={<>Lấy lúc <span className="num">{fmtTime(q.timestamp)}</span></>}
                name={<a className="hover:underline" href={q.url} target="_blank" rel="noreferrer">{q.source}</a>}
                prices={[{ label: 'Mua vào', value: q.buy }, { label: 'Bán ra', value: q.sell }]} />
            ))}
          </div>
        </Card>
      )}

      {rows.length > 0 && (
        <Card title="USDT/VND trên các sàn"
          subtitle="Giá tốt nhất trong các quảng cáo P2P đủ hạn mức, người đăng có tỷ lệ hoàn thành từ 95%."
          right={<div className="flex items-center gap-2"><span className="label">Lệnh</span><Segmented value={String(size)} onChange={setPicked}
            options={sizes.map((s) => ({ value: String(s), label: s >= 1e9 ? `${s / 1e9} tỷ` : `${s / 1e6} tr` }))} /></div>}>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {rows.map(({ p, r }) => (
              <PriceCard key={p.id} name={p.name} badge={<Initial name={p.name} />}
                prices={[{ label: 'Mua vào', value: r!.bid, best: r!.bid === maxBid }, { label: 'Bán ra', value: r!.ask, best: r!.ask === minAsk }]}
                chips={(
                  <>
                    {r!.spread_pct != null && <Chip>Chênh mua–bán {fmtPct(r!.spread_pct, 2, false)}</Chip>}
                    {r!.mid != null && vcb && <Chip>So với Vietcombank {fmtPct((r!.mid / vcb - 1) * 100)}</Chip>}
                  </>
                )}
                foot={`${r!.bid_count} / ${r!.ask_count} quảng cáo đủ điều kiện`} />
            ))}
          </div>
          {snap.metrics.usdtvnd_reference?.value != null && (
            <p className="text-[13px] text-muted mt-3">
              Quy đổi theo tỷ giá quốc tế: 1 USDT = <span className="num font-semibold text-fg">{fmtNum(snap.metrics.usdtvnd_reference.value, 0)}</span> đồng.
            </p>
          )}
        </Card>
      )}

      <Card title="Tỷ giá và lãi suất tham chiếu" subtitle="Cùng các số với ảnh Snapshot.">
        <Fold title={`Xem bảng ${board.length} chỉ số, nguồn và công thức`} badge={board.some((r) => r.stale) ? <span className="rounded-full bg-warn/15 px-2 py-0.5 text-[12px] text-warn">có số cũ</span> : undefined}>
          <div className="overflow-x-auto">
            <table className="table-news">
              <thead><tr><th>Chỉ số</th><th>Giá trị</th><th className="!text-left pl-4">Nguồn, thời điểm</th></tr></thead>
              <tbody>
                {board.map((r) => (
                  <tr key={r.label}>
                    <td className="font-semibold">{r.label}</td>
                    <td className="whitespace-nowrap">{r.value} <span className="text-[13px] text-muted">{r.unit}</span></td>
                    <td className={clsx('!whitespace-normal !text-left text-[13.5px] min-w-[260px] max-w-md pl-4 leading-snug', r.stale ? 'text-warn' : 'text-muted')}>
                      {r.detail}{r.stale ? ' · số liệu cũ' : ''}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {fw?.implied != null && (
            <p className="text-[13.5px] text-muted mt-3 max-w-3xl">
              Kỳ hạn 1 tháng = spot × (1 + lãi suất VND 1 tháng × 30/365) ÷ (1 + lãi suất USD 1 tháng × 30/360)
              = <span className="num">{fmtNum(fw.spot, 0)} × (1 + {fmtNum(fw.r_vnd, 2)}% × 30/365) ÷ (1 + {fmtNum(fw.r_usd, 2)}% × 30/360)
              = {fmtNum(fw.implied, 2)}</span>, chênh <span className="num">{fw.points! > 0 ? '+' : ''}{fmtNum(fw.points, 2)}</span> đồng so với spot.
              {fw.caveats.length > 0 && <> {fw.caveats.join(' ')}</>}
            </p>
          )}
          {snap.tables.vira?.url && (
            <p className="text-[13.5px] text-muted mt-1">
              Liên ngân hàng và lãi suất USD lấy từ <a className="underline" href={snap.tables.vira.url} target="_blank" rel="noreferrer">bản tin VIRA ngày {snap.tables.vira.published.split('-').reverse().join('/')}</a>.
            </p>
          )}
        </Fold>
      </Card>
    </div>
  )
}
