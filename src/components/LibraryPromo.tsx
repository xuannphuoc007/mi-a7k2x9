import { ArrowRight, BookOpen, Library } from 'lucide-react'
import { CATALOG_URL, coverUrl, useCatalog } from '../hooks/useCatalog'

const PICKS: [string, string][] = [
  ['btc', 'Bitcoin'], ['eth', 'Ethereum'], ['sol', 'Solana'], ['usdt', 'Tether'], ['ftx', 'Vụ sụp đổ FTX'], ['luna', 'Terra / Luna'],
]
// Xoè như xấp bài: mỗi bìa nghiêng một chút, rê chuột thì dựng thẳng và nhô lên
const TILT = ['sm:-rotate-6', 'sm:-rotate-3', 'sm:rotate-0', 'sm:rotate-3', 'sm:rotate-6']

/** Thư viện crypto chỉ được giới thiệu ở trang Hôm nay (trang chính); các trang con không nhắc tới.
 *  Khối giới thiệu lớn: nền màu riêng, chữ to, ảnh bìa thật của các hồ sơ.
 *  Người xem là lãnh đạo nên lời lẽ giới thiệu tài liệu tham khảo, không nói theo kiểu "dành cho người mới". */
export function LibraryBanner() {
  const { storyUrl, count } = useCatalog()
  const picks = PICKS.map(([id, name]) => ({ id, name, url: storyUrl(id) })).filter((p) => p.url).slice(0, 5)
  return (
    <section className="library tile no-print relative grid items-center gap-8 overflow-hidden p-6 sm:p-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="relative">
        <div className="flex flex-wrap gap-2">
          <span className="kicker inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1.5"><Library className="h-3.5 w-3.5" />Thư viện crypto</span>
          {count ? <span className="kicker inline-flex items-center rounded-full bg-white px-3 py-1.5 text-[#5a22cf]">{count} hồ sơ chuyên đề</span> : null}
        </div>
        <h2 className="heading mt-4 text-[34px] sm:text-[48px] font-extrabold leading-[1.02]">Bối cảnh đằng sau những con số</h2>
        <p className="mt-3 max-w-md text-[16px] leading-snug text-white/90">
          Hồ sơ về từng đồng coin và các sự kiện lớn của thị trường, trình bày bằng hình ảnh, đọc trong vài phút.
        </p>
        <a href={CATALOG_URL}
          className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-[16px] font-extrabold text-[#4c1fc4] shadow-lg shadow-black/20 transition-transform hover:-translate-y-0.5">
          <BookOpen className="h-5 w-5" />Mở Thư viện crypto<ArrowRight className="h-5 w-5" />
        </a>
      </div>
      <div className="relative grid grid-cols-2 gap-3 sm:flex sm:justify-center sm:gap-0 sm:py-3">
        {picks.map((p, i) => (
          <a key={p.id} href={p.url!} title={`Mở hồ sơ ${p.name}`}
            className={`group relative block overflow-hidden rounded-2xl bg-white text-[#16181d] shadow-xl shadow-black/30 ring-2 ring-white/40 transition-transform duration-200 hover:z-10 hover:-translate-y-2 sm:hover:rotate-0 sm:w-[30%] sm:max-w-[190px] sm:shrink-0 ${i > 0 ? 'sm:-ml-[7%]' : ''} ${TILT[i]} ${i === 4 ? 'hidden sm:block' : ''}`}>
            <img src={coverUrl(p.id)} alt="" width={960} height={600} loading="lazy" className="aspect-[8/5] w-full object-cover" />
            <span className="flex items-center justify-between gap-2 px-3 py-2 text-[13px] font-bold">
              <span className="truncate">{p.name}</span><ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-50 group-hover:opacity-100" />
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}
