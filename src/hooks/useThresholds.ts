import { useEffect, useState } from 'react'
import { DEFAULTS, loadThresholds, saveThresholds, type Thresholds } from '../utils/alerts'

const EVT = 'mi-thresholds-changed'

/** Ngưỡng cảnh báo dùng chung giữa thanh cảnh báo và trang Cảnh báo (lưu trên trình duyệt). */
export function useThresholds() {
  const [t, setT] = useState<Thresholds>(() => loadThresholds())
  useEffect(() => {
    const on = () => setT(loadThresholds())
    window.addEventListener(EVT, on)
    return () => window.removeEventListener(EVT, on)
  }, [])
  const update = (next: Thresholds) => {
    saveThresholds(next)
    setT(next)
    window.dispatchEvent(new Event(EVT))
  }
  return { t, update, reset: () => update({ ...DEFAULTS }) }
}
