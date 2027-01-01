import { useEffect, useRef, useState } from 'react'
import { ColorType, createChart, type IChartApi, type UTCTimestamp } from 'lightweight-charts'
import type { Candle } from '../types/snapshot'
import { cssColor, useTheme } from '../hooks/useTheme'

export default function CandleChart({ candles, height = 360, daily = false, fx = false, keepView = false }: {
  candles: Candle[]; height?: number; daily?: boolean
  /** Tỷ giá trong ngày: không có khối lượng, trục ghi giờ Việt Nam, mở ở đoạn mới nhất (kéo sang trái để xem cũ hơn). */
  fx?: boolean
  /** Dữ liệu tự cập nhật: giữ nguyên đoạn đang xem. */
  keepView?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { theme } = useTheme()
  const [hover, setHover] = useState<Candle | null>(null)
  // Vị trí đang xem, để giá mới mỗi phút không làm biểu đồ nhảy về chỗ cũ
  const view = useRef<{ key: string; n: number; from: number; to: number } | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const chart: IChartApi = createChart(el, {
      height,
      width: el.clientWidth,
      layout: { background: { type: ColorType.Solid, color: 'transparent' }, textColor: cssColor('muted'),
        fontFamily: 'JetBrains Mono, monospace', fontSize: 11 },
      grid: { vertLines: { color: cssColor('line', 0.5) }, horzLines: { color: cssColor('line', 0.5) } },
      rightPriceScale: { borderColor: cssColor('line') },
      timeScale: { borderColor: cssColor('line'), timeVisible: !daily, secondsVisible: false,
        ...(fx && { tickMarkFormatter: (t: number, type: number) => new Intl.DateTimeFormat('vi-VN', type >= 3
          ? { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit' }
          : { timeZone: 'Asia/Ho_Chi_Minh', day: '2-digit', month: '2-digit' }).format(new Date(t * 1000)) }) },
      crosshair: { mode: 1 },
      localization: {
        timeFormatter: (t: number) => new Intl.DateTimeFormat('vi-VN', daily
          ? { timeZone: 'UTC', day: '2-digit', month: '2-digit' }
          : { timeZone: 'Asia/Ho_Chi_Minh', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }).format(new Date(t * 1000)),
      },
    })
    const up = cssColor('up')
    const down = cssColor('down')
    const s = chart.addCandlestickSeries({ upColor: up, downColor: down, wickUpColor: up, wickDownColor: down, borderVisible: false })
    s.setData(candles.map((c) => ({ time: c.time as UTCTimestamp, open: c.open, high: c.high, low: c.low, close: c.close })))
    if (!daily && !fx) {
      const v = chart.addHistogramSeries({ priceFormat: { type: 'volume' }, priceScaleId: 'vol' })
      chart.priceScale('vol').applyOptions({ scaleMargins: { top: 0.8, bottom: 0 } })
      v.setData(candles.map((c) => ({ time: c.time as UTCTimestamp, value: c.volume,
        color: c.close >= c.open ? cssColor('up', 0.35) : cssColor('down', 0.35) })))
    }
    chart.subscribeCrosshairMove((param) => {
      const d = param.seriesData.get(s) as { open: number; high: number; low: number; close: number } | undefined
      if (!d || param.time === undefined) { setHover(null); return }
      setHover({ time: param.time as number, open: d.open, high: d.high, low: d.low, close: d.close, volume: 0 })
    })
    const key = `${daily}:${candles[0]?.time}:${(candles[1]?.time ?? 0) - (candles[0]?.time ?? 0)}`
    const old = keepView && view.current?.key === key ? view.current : null
    if (old) {
      // Đang ở mép phải thì trượt theo nến mới, đang xem đoạn cũ thì đứng yên
      const shift = old.to >= old.n - 1 ? candles.length - old.n : 0
      chart.timeScale().setVisibleLogicalRange({ from: old.from + shift, to: old.to + shift })
    } else if (fx && candles.length > 120) chart.timeScale().setVisibleLogicalRange({ from: candles.length - 120, to: candles.length + 2 })
    else chart.timeScale().fitContent()
    const ro = new ResizeObserver(() => chart.applyOptions({ width: el.clientWidth }))
    ro.observe(el)
    return () => {
      const r = chart.timeScale().getVisibleLogicalRange()
      view.current = r && { key, n: candles.length, from: r.from, to: r.to }
      ro.disconnect()
      chart.remove()
    }
  }, [candles, height, theme, daily, fx, keepView])

  const shown = hover ?? (daily || fx ? candles[candles.length - 1] : null)
  const fmt = (v: number) => new Intl.NumberFormat('vi-VN', { maximumFractionDigits: v >= 1000 ? 0 : 2 }).format(v)
  const when = (t: number) => new Intl.DateTimeFormat('vi-VN', daily
    ? { timeZone: 'UTC', day: '2-digit', month: '2-digit', year: 'numeric' }
    : { timeZone: 'Asia/Ho_Chi_Minh', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }).format(new Date(t * 1000))
  return (
    <div className="w-full">
      {shown && (
        <div className="num text-[12.5px] flex flex-wrap gap-x-4 gap-y-0.5 mb-1.5 min-h-[18px]">
          <span className="text-muted">{when(shown.time)}</span>
          <span><span className="text-muted">Mở </span>{fmt(shown.open)}</span>
          <span><span className="text-muted">Cao </span>{fmt(shown.high)}</span>
          <span><span className="text-muted">Thấp </span>{fmt(shown.low)}</span>
          <span className={shown.close >= shown.open ? 'text-up' : 'text-down'}><span className="text-muted">Đóng </span>{fmt(shown.close)}</span>
        </div>
      )}
      <div ref={ref} style={{ height }} className="w-full" />
    </div>
  )
}
