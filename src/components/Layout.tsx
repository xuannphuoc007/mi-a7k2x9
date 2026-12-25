import clsx from 'clsx'
import { BookOpen, ChevronLeft, ChevronRight, Download, Moon, Printer, Smartphone, Sun } from 'lucide-react'
import type { ReactNode } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { CATALOG_URL } from '../hooks/useCatalog'
import { useData } from '../hooks/useData'
import { useTheme } from '../hooks/useTheme'
import AlertBar from './AlertBar'
import SnapshotButton from './SnapshotButton'
import Ticker from './Ticker'
import { fmtDateLong, fmtTime, toCsv } from '../utils/format'

const NAV = [
  { to: '/', label: 'Hôm nay' },
  { to: '/ty-gia', label: 'Tỷ giá' },
  { to: '/trong-ngay', label: 'Trong ngày' },
  { to: '/crypto', label: 'Crypto' },
  { to: '/stablecoin', label: 'Stablecoin' },
  { to: '/macro', label: 'Vĩ mô' },
  { to: '/lien-thi-truong', label: 'Liên thị trường' },
  { to: '/canh-bao', label: 'Cảnh báo' },
]

function exportCsv(snap: ReturnType<typeof useData>['snap']) {
  if (!snap) return
  const rows: (string | number | null | undefined)[][] = [
    ['key', 'label', 'value', 'unit', 'change_24h', 'change_7d', 'change_30d', 'source', 'timestamp'],
  ]
  Object.entries(snap.metrics).forEach(([k, m]) => {
    if (m.value !== null) rows.push([k, m.label, m.value, m.unit, m.change_24h, m.change_7d, m.change_30d, m.source, m.timestamp])
  })
  const blob = new Blob([toCsv(rows)], { type: 'text/csv;charset=utf-8' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = `thi-truong-${snap.date}.csv`
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}

const iconBtn = 'p-2 rounded-full text-muted hover:text-fg hover:bg-panel2 disabled:opacity-30 disabled:hover:text-muted disabled:hover:bg-transparent'
const WRAP = 'mx-auto max-w-[1360px] px-4 sm:px-6'

function DateNav() {
  const { index, selectedDate, setDate } = useData()
  const dates = index?.dates ?? []
  const i = dates.findIndex((d) => d.date === selectedDate)
  const older = i >= 0 ? dates[i + 1]?.date : undefined
  const newer = i > 0 ? dates[i - 1]?.date : undefined
  return (
    <div className="order-last sm:order-none flex items-center no-print rounded-full bg-panel px-0.5">
      <button className={iconBtn} disabled={!older} onClick={() => older && setDate(older)} aria-label="Ngày trước" title="Ngày trước">
        <ChevronLeft className="h-4 w-4" />
      </button>
      <select value={selectedDate ?? ''} onChange={(e) => setDate(e.target.value)} aria-label="Chọn ngày"
        className="num bg-transparent py-1.5 px-1 text-[14px] font-medium outline-none cursor-pointer">
        {dates.map((d) => (
          <option key={d.date} value={d.date} className="bg-panel text-fg">
            {d.date.split('-').reverse().join('/')}{d.date === index?.latest ? ' (mới nhất)' : ''}
          </option>
        ))}
      </select>
      <button className={iconBtn} disabled={!newer} onClick={() => newer && setDate(newer)} aria-label="Ngày sau" title="Ngày sau">
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  )
}

export default function Layout({ children }: { children: ReactNode }) {
  const { theme, toggle } = useTheme()
  const { snap, selectedDate, setDate, isLatest } = useData()
  const loc = useLocation()

  return (
    <div className="min-h-full">
      {/* Đầu trang gọn: tên trang chỉ là nhãn hiệu nhỏ, tít lớn nhường cho tin của ngày */}
      <header className={clsx(WRAP, 'flex flex-wrap items-center justify-between gap-x-6 gap-y-3 pt-4 pb-3 sm:pt-5')}>
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden>
            <rect width="40" height="40" rx="12" className="fill-fg" />
            <path d="M8 27l8-9 6 5 10-12" className="stroke-bg" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="32" cy="11" r="3.5" className="fill-accent" />
          </svg>
          <div>
            <div className="heading text-[19px] font-extrabold leading-none">Bản tin thị trường</div>
            <div className="mt-1.5 text-[12.5px] text-muted">
              {selectedDate ? fmtDateLong(selectedDate) : ''}
              {snap?.generated_at && <> · cập nhật <span className="num">{fmtTime(snap.generated_at, false)}</span></>}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Bản xem nhanh: trang gọn để thêm vào màn hình chính điện thoại, kèm hướng dẫn cài widget */}
          <a href={`${import.meta.env.BASE_URL}widget/`} title="Bản xem nhanh cho điện thoại, thêm được vào màn hình chính"
            className="no-print inline-flex items-center gap-1.5 rounded-full bg-panel px-3.5 py-2 text-[13.5px] font-semibold hover:bg-panel2">
            <Smartphone className="h-4 w-4" />Xem nhanh
          </a>
          <SnapshotButton />
          <DateNav />
          <div className="flex items-center no-print">
            <button onClick={() => exportCsv(snap)} title="Tải số liệu (CSV)" aria-label="Tải số liệu" className={iconBtn}><Download className="h-4 w-4" /></button>
            <button onClick={() => window.print()} title="In hoặc lưu PDF" aria-label="In" className={iconBtn}><Printer className="h-4 w-4" /></button>
            <button onClick={toggle} title="Đổi nền sáng/tối" aria-label="Đổi nền" className={iconBtn}>
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Thanh điều hướng và dải giá bám theo khi cuộn */}
      <div className="no-print sticky top-0 z-30 bg-bg/90 backdrop-blur">
        <nav className={clsx(WRAP, 'no-scrollbar flex gap-1.5 overflow-x-auto py-2 text-[14px]')}>
          {NAV.map((n) => (
            <NavLink key={n.to} to={{ pathname: n.to, search: loc.search }} end={n.to === '/'}
              className={({ isActive }) => clsx('whitespace-nowrap rounded-full px-3.5 py-1.5 font-semibold',
                isActive ? 'bg-fg text-bg' : 'text-muted hover:bg-panel hover:text-fg')}>
              {n.label}
            </NavLink>
          ))}
          {/* Lối sang Thư viện crypto: chỉ hiện ở trang chính, các trang con không nhắc tới thư viện */}
          {loc.pathname === '/' && (
          <a href={CATALOG_URL} title="Hồ sơ chuyên đề về từng đồng coin và các sự kiện lớn"
            className="library ml-auto inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-1.5 font-bold shadow-md shadow-[#8b2fe0]/30 hover:brightness-110">
            <BookOpen className="h-4 w-4" />Thư viện crypto
            <span className="rounded-full bg-white px-1.5 py-px text-[10.5px] font-extrabold uppercase tracking-wide text-[#4c1fc4]">Xem</span>
          </a>
          )}
        </nav>
        <Ticker />
      </div>

      <div className={WRAP}>
        <main className="py-6 sm:py-8 print-full">
          {snap?.fixture && (
            <div className="mb-5 rounded-2xl bg-down/10 px-4 py-2.5 text-[14px] text-down">
              Đây là dữ liệu thử nghiệm giả lập, không phải số liệu thị trường.
            </div>
          )}
          {!isLatest && snap && (
            <div className="mb-5 rounded-2xl bg-warn/10 px-4 py-2.5 text-[14px] no-print">
              Đang xem bản lưu ngày <b className="num">{snap.date.split('-').reverse().join('/')}</b>.{' '}
              <button className="underline" onClick={() => setDate(null)}>Về ngày mới nhất</button>
            </div>
          )}
          <AlertBar />
          {children}
        </main>

        <footer className="border-t border-line py-5 text-[13px] text-muted no-print">
          Dữ liệu cập nhật khoảng 30 phút một lần trong giờ làm việc (7:10–17:00), không phải giá thời gian thực. Chỉ để tham khảo, không phải khuyến nghị giao dịch.
        </footer>
      </div>
    </div>
  )
}
