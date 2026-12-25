import clsx from 'clsx'
import { ArrowDownLeft, ArrowUpRight, Banknote, Bitcoin, Coins, Waves } from 'lucide-react'
import type { ReactNode } from 'react'
import { Sparkline } from '../charts/Sparkline'
import type { Snapshot } from '../types/snapshot'
import { fmtNum } from '../utils/format'

const COINS = ['btc', 'eth', 'sol', 'xrp', 'bnb'] as const
const pctText = (v: number, digits = 2) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${fmtNum(Math.abs(v), digits)}%`
const tone = (v: number) => (Math.abs(v) < 0.005 ? 'text-muted' : v > 0 ? 'text-up' : 'text-down')

function Shell({ icon, label, caption, title, children }: {
  icon: ReactNode; label: string; caption: string; title?: string; children: ReactNode
}) {
  return (
    <div title={title} className="flex min-w-0 flex-col rounded-2xl bg-fg/[0.07] p-3.5 sm:p-4">
      <div className="kicker flex items-center gap-1.5 text-muted">{icon}{label}</div>
      <div className="mt-3 flex-1">{children}</div>
      <div className="mt-3 text-[13px] font-medium leading-snug">{caption}</div>
    </div>
  )
}

/** Đô ngân hàng và đô chợ đen: hai mức giá, ở giữa là khoảng chênh. */
function Dollar({ snap }: { snap: Snapshot }) {
  const bank = snap.metrics.usdvnd_vcb_sell?.value
  const free = snap.metrics.usdvnd_free_sell?.value
  if (bank == null) return null
  const d = free != null ? free - bank : null
  return (
    <Shell icon={<Banknote className="h-3.5 w-3.5" />} label="Đô la"
      caption={d == null ? 'Giá bán ra tại Vietcombank' : d === 0 ? 'Chợ đen bằng giá ngân hàng' : d > 0 ? 'Chợ đen cao hơn ngân hàng' : 'Chợ đen thấp hơn ngân hàng'}
      title="Giá bán đô la: Vietcombank và thị trường tự do">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-[13px] text-muted">Ngân hàng</span>
        <span className="heading num text-[21px] font-bold leading-none">{fmtNum(bank, 0)}</span>
      </div>
      {free != null && d != null && (
        <>
          <div className="my-1.5 flex items-center gap-2" aria-hidden>
            <span className="h-4 w-px bg-line ml-3" />
            <span className={clsx('num rounded-full px-2 py-0.5 text-[12px] font-bold', d === 0 ? 'bg-fg/10' : 'bg-accent text-white')}>
              {d > 0 ? '+' : d < 0 ? '−' : ''}{fmtNum(Math.abs(d), 0)} đ
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[13px] text-muted">Chợ đen</span>
            <span className="heading num text-[21px] font-bold leading-none">{fmtNum(free, 0)}</span>
          </div>
        </>
      )}
    </Shell>
  )
}

/** USDT đổi ra đồng trên sàn P2P, so với đô ngân hàng. */
function Usdt({ snap }: { snap: Snapshot }) {
  const mid = snap.metrics.usdtvnd_p2p_mid?.value
  const bank = snap.metrics.usdvnd_vcb_sell?.value
  if (mid == null) return null
  const prem = bank ? (mid / bank - 1) * 100 : null
  return (
    <Shell icon={<Coins className="h-3.5 w-3.5" />} label="USDT"
      caption={prem == null ? 'Giá giữa trên các sàn P2P' : prem > 0.05 ? 'USDT cao hơn đô ngân hàng' : prem < -0.05 ? 'USDT thấp hơn đô ngân hàng' : 'USDT ngang giá đô ngân hàng'}
      title="Giá giữa USDT/VND trên các sàn P2P, so với giá bán của Vietcombank">
      <div className="heading num text-[30px] font-extrabold leading-none">{fmtNum(mid, 0)}</div>
      <div className="mt-1 text-[12.5px] text-muted">đồng cho 1 USDT</div>
      {prem != null && (
        <div className="mt-2.5 flex items-center gap-2">
          {/* Thanh chia đôi: vạch giữa là giá ngân hàng, chấm lệch sang phải là USDT đắt hơn */}
          <div className="relative h-1.5 flex-1 rounded-full bg-fg/15" aria-hidden>
            <span className="absolute left-1/2 top-1/2 h-3 w-px -translate-y-1/2 bg-fg/50" />
            <span className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent ring-2 ring-[rgb(var(--inv))]"
              style={{ left: `${50 + Math.max(-45, Math.min(45, prem * 15))}%` }} />
          </div>
          <span className="num text-[12.5px] font-bold">{pctText(prem)}</span>
        </div>
      )}
    </Shell>
  )
}

/** Năm đồng lớn: cột lên xanh, cột xuống đỏ, cùng một thang. */
function Crypto({ snap }: { snap: Snapshot }) {
  const moves = COINS.map((k) => [k.toUpperCase(), snap.metrics[`${k}_price`]?.change_24h] as const)
    .filter((x): x is readonly [string, number] => x[1] != null)
  if (!moves.length) return null
  const max = Math.max(1, ...moves.map(([, v]) => Math.abs(v)))
  const up = moves.filter(([, v]) => v > 0).length
  const caption = up === moves.length ? `Cả ${moves.length} đồng cùng tăng` : up === 0 ? `Cả ${moves.length} đồng cùng giảm`
    : `${up} đồng tăng, ${moves.length - up} đồng giảm`
  return (
    <Shell icon={<Bitcoin className="h-3.5 w-3.5" />} label="Crypto 24 giờ" caption={caption}
      title={moves.map(([s, v]) => `${s} ${pctText(v)}`).join(' · ')}>
      <div className="flex items-stretch justify-between gap-1.5">
        {moves.map(([sym, v]) => (
          <div key={sym} className="flex min-w-0 flex-1 flex-col items-center">
            <div className="relative h-[52px] w-full" aria-hidden>
              <span className="absolute inset-x-0 top-1/2 h-px bg-fg/25" />
              <span className={clsx('absolute inset-x-[18%] rounded-[3px]', v >= 0 ? 'bottom-1/2 bg-up' : 'top-1/2 bg-down')}
                style={{ height: `${Math.max(4, (Math.abs(v) / max) * 50)}%` }} />
            </div>
            <span className="mt-1 text-[10.5px] font-bold tracking-wide">{sym}</span>
            <span className={clsx('num text-[10.5px] font-semibold', tone(v))}>{pctText(v, 1)}</span>
          </div>
        ))}
      </div>
    </Shell>
  )
}

/** Tổng cung stablecoin 7 ngày: tiền vào hay ra khỏi thị trường crypto. */
function Flow({ snap }: { snap: Snapshot }) {
  const ch = snap.metrics.stablecoin_supply_total?.change_7d
  if (ch == null) return null
  const inflow = ch > 0
  const pts = (snap.series?.stablecoin_supply?.points ?? []).slice(-30).map((p) => p[1])
  const Arrow = inflow ? ArrowUpRight : ArrowDownLeft
  return (
    <Shell icon={<Waves className="h-3.5 w-3.5" />} label="Dòng tiền 7 ngày"
      caption={inflow ? 'Dòng tiền đang vào crypto' : 'Dòng tiền đang rút khỏi crypto'}
      title="Thay đổi tổng cung stablecoin trong 7 ngày: tăng là có thêm tiền sẵn sàng vào crypto, giảm là tiền rút ra">
      <div className="flex items-center gap-3">
        <span className={clsx('flex h-11 w-11 shrink-0 items-center justify-center rounded-full', inflow ? 'bg-up/20 text-up' : 'bg-down/20 text-down')}>
          <Arrow className="h-6 w-6" strokeWidth={2.5} />
        </span>
        <span className={clsx('heading num text-[30px] font-extrabold leading-none', inflow ? 'text-up' : 'text-down')}>{pctText(ch)}</span>
      </div>
      {pts.length > 1 && <Sparkline data={pts} className="mt-2 h-7 w-full" />}
    </Shell>
  )
}

/** Bốn thẻ hình thay cho đoạn tóm tắt bằng chữ; rê chuột để đọc giải thích. */
export default function QuickCards({ snap }: { snap: Snapshot }) {
  return (
    <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 xl:grid-cols-4">
      <Dollar snap={snap} />
      <Usdt snap={snap} />
      <Crypto snap={snap} />
      <Flow snap={snap} />
    </div>
  )
}
