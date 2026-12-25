import clsx from 'clsx'
import type { Regime } from '../types/snapshot'
import { WeatherScene, type Weather } from './Illustrations'

const LABEL: Record<string, [string, string, Weather]> = {
  'Risk-on': ['Ưa rủi ro', 'text-up', 'sunny'],
  'Risk-off': ['Né rủi ro', 'text-down', 'rain'],
  Neutral: ['Trung tính', 'text-fg', 'cloudy'],
  'High Volatility': ['Biến động mạnh', 'text-warn', 'storm'],
  'Liquidity Stress': ['Căng thanh khoản', 'text-down', 'fog'],
}

export default function RegimeBanner({ regime, why }: { regime?: Regime; why?: string }) {
  if (!regime) return null
  const [vi, tone, weather] = LABEL[regime.label] ?? [regime.label, 'text-fg', 'fog' as Weather]
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="min-w-0">
        <div className="kicker text-muted">Trạng thái thị trường</div>
        <div className={clsx('heading text-[28px] font-extrabold leading-[1.05] mt-2', tone)}>{vi}</div>
        {why && <p className="text-[13.5px] text-muted mt-1.5">{why}</p>}
      </div>
      <WeatherScene kind={weather} className="w-[150px] shrink-0" />
    </div>
  )
}
