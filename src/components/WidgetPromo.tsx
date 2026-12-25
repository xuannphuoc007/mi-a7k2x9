import clsx from 'clsx'
import { Check, Copy, Download, Smartphone } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { Snapshot } from '../types/snapshot'
import { fmtNum } from '../utils/format'

const BASE = import.meta.env.BASE_URL
const WIDGET_URL = `${BASE}widget/`

// Chrome phát sự kiện này một lần, có thể trước khi khối này kịp hiện, nên giữ lại ở mức mô-đun
interface InstallEvent extends Event { prompt: () => Promise<void> }
let deferred: InstallEvent | null = null
const waiters = new Set<() => void>()
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    deferred = e as InstallEvent
    waiters.forEach((f) => f())
  })
}

type Tab = 'ios' | 'android' | 'scriptable'
function platform(): Tab {
  const ua = navigator.userAgent
  if (/Android/i.test(ua)) return 'android'
  return 'ios'
}
const isStandalone = () =>
  window.matchMedia?.('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true

const STEPS: Record<Tab, { label: string; steps: string[] }> = {
  ios: { label: 'iPhone, iPad', steps: ['Mở trang này bằng Safari.', 'Chạm nút Chia sẻ (ô vuông có mũi tên hướng lên).', 'Chọn "Thêm vào Màn hình chính", rồi chạm Thêm.'] },
  android: { label: 'Android', steps: ['Mở trang này bằng Chrome.', 'Chạm nút ⋮ ở góc trên bên phải.', 'Chọn "Thêm vào màn hình chính" hoặc "Cài đặt ứng dụng".'] },
  scriptable: {
    label: 'Widget hiện số sẵn (iPhone)',
    steps: [
      'Cài ứng dụng miễn phí Scriptable từ App Store.',
      'Chạm "Sao chép mã widget" ở trên.',
      'Mở Scriptable, chạm +, dán mã vào, đặt tên "Bản tin".',
      'Về màn hình chính, nhấn giữ chỗ trống, chạm +, chọn Scriptable, chọn cỡ rồi Thêm tiện ích.',
      'Nhấn giữ tiện ích vừa thêm, chọn Sửa tiện ích, ở mục Script chọn "Bản tin".',
    ],
  },
}

const pctText = (v: number) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${fmtNum(Math.abs(v), 2)}%`

/** Ba dòng số chính, lấy từ đúng bản dữ liệu đang xem, để hình minh hoạ khớp với widget thật. */
function previewRows(snap: Snapshot): { label: string; value: string; ch: number | null }[] {
  const m = snap.metrics
  const cm = snap.tables.cross_market
  const intl = cm?.usdvnd.find((r) => r.key === 'usdvnd_market')
  const free = cm?.usdvnd.find((r) => r.key === 'usdvnd_free_sell')
  const rows: { label: string; value: string; ch: number | null }[] = []
  const iv = intl?.value ?? m.usdvnd_market?.value
  if (iv != null) rows.push({ label: 'USD/VND', value: fmtNum(iv, 0), ch: intl?.ch['1d']?.pct ?? null })
  const fv = free?.value ?? m.usdvnd_free_sell?.value
  if (fv != null) rows.push({ label: 'Chợ đen', value: fmtNum(fv, 0), ch: free?.ch['1d']?.pct ?? null })
  if (m.btc_price?.value != null) rows.push({ label: 'BTC', value: fmtNum(m.btc_price.value, 0), ch: m.btc_price.change_24h ?? null })
  return rows
}

/** Hình minh hoạ: màn hình chính điện thoại có widget và biểu tượng của trang. */
function PhoneMock({ snap }: { snap: Snapshot }) {
  const rows = previewRows(snap)
  const dg = snap.tables.digest
  return (
    <div className="mx-auto w-[230px] shrink-0 rounded-[38px] bg-fg p-[7px] shadow-2xl shadow-black/25" aria-hidden>
      <div className="overflow-hidden rounded-[32px] bg-gradient-to-b from-[#dfe6ff] to-[#f3e9ff] px-3 pb-4 pt-3 dark:from-[#1a1f3d] dark:to-[#2a1c3d]">
        <div className="mx-auto mb-3 h-[18px] w-[70px] rounded-full bg-fg" />
        {/* Widget cỡ vừa */}
        <div className="inverse rounded-[20px] p-3">
          <div className="flex items-center justify-between text-[7.5px] font-extrabold uppercase tracking-[0.12em] text-muted">
            <span>Bản tin thị trường</span><span className="num">{snap.generated_at?.slice(11, 16)}</span>
          </div>
          <div className="heading mt-1.5 text-[14px] font-extrabold leading-[1.1]"><span className="hook-title">{dg?.hook ?? dg?.headline ?? 'Bản tin thị trường'}</span></div>
          <div className="mt-2 space-y-1">
            {rows.map((r) => (
              <div key={r.label} className="flex items-baseline justify-between gap-2 text-[10px]">
                <span className="text-muted">{r.label}</span>
                <span className="num font-bold">{r.value}
                  {r.ch != null && <span className={clsx('ml-1.5 text-[9px]', Math.abs(r.ch) < 0.005 ? 'text-muted' : r.ch > 0 ? 'text-up' : 'text-down')}>{pctText(r.ch)}</span>}
                </span>
              </div>
            ))}
          </div>
        </div>
        {/* Lưới biểu tượng: ô đầu là biểu tượng của trang */}
        <div className="mt-3.5 grid grid-cols-4 gap-x-3 gap-y-2.5">
          <div className="text-center">
            <img src={`${BASE}icons/icon-192.png`} alt="" width={44} height={44} className="mx-auto h-[42px] w-[42px] rounded-[11px]" />
            <div className="mt-0.5 truncate text-[7.5px] font-semibold text-fg">Bản tin</div>
          </div>
          {Array.from({ length: 7 }, (_, i) => (
            <div key={i}><div className="mx-auto h-[42px] w-[42px] rounded-[11px] bg-fg/10" /><div className="mx-auto mt-1 h-1 w-7 rounded-full bg-fg/10" /></div>
          ))}
        </div>
      </div>
    </div>
  )
}

/** Khối trên trang Hôm nay: đưa bản tin ra màn hình chính điện thoại, làm ngay tại đây không cần sang trang khác. */
export default function WidgetPromo({ snap }: { snap: Snapshot }) {
  const [canInstall, setCanInstall] = useState(deferred !== null)
  const [tab, setTab] = useState<Tab>('ios')
  const [msg, setMsg] = useState<string | null>(null)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    setTab(platform())
    setHidden(isStandalone())
    const on = () => setCanInstall(true)
    waiters.add(on)
    return () => { waiters.delete(on) }
  }, [])
  if (hidden) return null

  async function install() {
    if (deferred) {
      await deferred.prompt()
      deferred = null
      setCanInstall(false)
      return
    }
    // Trình duyệt không cho bấm một nút là cài (Safari trên iPhone): chỉ đường làm tay
    setTab(platform())
    setMsg('Làm theo các bước bên dưới để thêm vào màn hình chính.')
  }

  async function copyScript() {
    try {
      const code = await fetch(`${WIDGET_URL}ban-tin-scriptable.js`, { cache: 'no-store' }).then((r) => r.text())
      const base = new URL(BASE, window.location.href).href
      await navigator.clipboard.writeText(code.replace(/const BASE = "[^"]*"/, `const BASE = "${base}"`))
      setTab('scriptable')
      setMsg('Đã sao chép mã widget. Dán vào ứng dụng Scriptable theo các bước bên dưới.')
    } catch {
      setMsg('Không sao chép được. Hãy dùng nút tải tệp bên cạnh.')
    }
  }

  return (
    <section className="panel no-print grid items-center gap-7 lg:grid-cols-[minmax(0,1fr)_auto]">
      <div>
        <div className="kicker flex items-center gap-1.5 text-accent"><Smartphone className="h-3.5 w-3.5" />Trên điện thoại</div>
        <h2 className="heading mt-2 text-[28px] sm:text-[36px] font-extrabold leading-[1.05]">Đưa bản tin ra màn hình chính</h2>
        <p className="mt-2 max-w-xl text-[15px] text-muted">
          Thêm một lần, sau đó chạm biểu tượng là thấy ngay tít của ngày và các giá chính. iPhone còn đặt được widget hiện số sẵn.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <button type="button" onClick={install}
            className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-[14.5px] font-bold text-bg hover:opacity-85">
            <Download className="h-4 w-4" />{canInstall ? 'Cài lên màn hình chính' : 'Thêm vào màn hình chính'}
          </button>
          <button type="button" onClick={copyScript}
            className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-5 py-2.5 text-[14.5px] font-bold text-accent hover:bg-accent/20">
            <Copy className="h-4 w-4" />Sao chép mã widget iPhone
          </button>
          <a href={`${WIDGET_URL}ban-tin-scriptable.js`} download className="text-[13.5px] font-semibold text-muted underline hover:text-fg">Tải tệp .js</a>
          <a href={WIDGET_URL} className="text-[13.5px] font-semibold text-muted underline hover:text-fg">Mở bản xem nhanh</a>
        </div>
        {msg && <p className="mt-3 flex items-center gap-1.5 text-[13.5px] font-semibold text-up" role="status"><Check className="h-4 w-4" />{msg}</p>}

        <div className="mt-5">
          <div className="flex flex-wrap gap-1" role="tablist">
            {(Object.keys(STEPS) as Tab[]).map((t) => (
              <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
                className={clsx('rounded-full px-3 py-1.5 text-[13px] font-semibold', tab === t ? 'bg-fg text-bg' : 'text-muted hover:bg-panel2 hover:text-fg')}>
                {STEPS[t].label}
              </button>
            ))}
          </div>
          <ol className="mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
            {STEPS[tab].steps.map((s, i) => (
              <li key={s} className="stat flex gap-2.5 !p-3 text-[13.5px] leading-snug">
                <span className="num flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-[12px] font-bold text-white">{i + 1}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
          {tab === 'android' && (
            <p className="mt-2 text-[12.5px] text-muted">Android không cho trang web tự đặt widget hiện số; biểu tượng này mở thẳng bản xem nhanh.</p>
          )}
        </div>
      </div>
      <PhoneMock snap={snap} />
    </section>
  )
}
