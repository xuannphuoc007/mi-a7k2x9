import { CandlestickChart } from 'lucide-react'
import LsegPrice from '../components/LsegPrice'
import P2PIntraday from '../components/P2PIntraday'
import { PageHeader } from '../components/ui'
import { useData } from '../hooks/useData'

export default function IntradayPage() {
  const { snap } = useData()
  if (!snap) return null
  return (
    <div className="space-y-5 sm:space-y-6">
      <PageHeader icon={CandlestickChart} title="USD/VND" desc="Giá LSEG, biến động trong ngày và theo ngày." />
      <LsegPrice band={snap.tables.usdvnd_ticks?.band_pct ?? 0.3} />
      <P2PIntraday data={snap.tables.p2p_intraday} />
    </div>
  )
}
