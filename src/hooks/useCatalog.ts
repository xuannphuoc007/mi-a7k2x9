import { useEffect, useState } from 'react'

/** Thư viện crypto: các bài giải thích dạng cuộn nằm cùng trang web, cài đặt ở catalog/config.json. */
interface CatalogConfig {
  order?: string[]
  coins?: Record<string, { state?: string; version?: string }>
}

const BASE = import.meta.env.BASE_URL
export const CATALOG_URL = `${BASE}catalog/`
export const coverUrl = (id: string) => `${BASE}catalog/covers/${id}.jpg`

let cache: Promise<CatalogConfig | null> | null = null
function load(): Promise<CatalogConfig | null> {
  cache ??= fetch(`${BASE}catalog/config.json`).then((r) => (r.ok ? (r.json() as Promise<CatalogConfig>) : null)).catch(() => null)
  return cache
}

export function useCatalog() {
  const [cfg, setCfg] = useState<CatalogConfig | null>(null)
  useEffect(() => {
    let alive = true
    load().then((c) => { if (alive) setCfg(c) })
    return () => { alive = false }
  }, [])
  /** Đường dẫn bài của một đồng/sự kiện; bài đang ẩn hoặc đóng thì trả null. Chưa tải xong cài đặt thì dẫn về trang thư viện. */
  const storyUrl = (id: string): string | null => {
    if (!cfg) return CATALOG_URL
    const c = cfg.coins?.[id]
    return c && c.state === 'show' && c.version ? `${BASE}${c.version}` : null
  }
  const count = cfg ? Object.values(cfg.coins ?? {}).filter((c) => c.state === 'show').length : null
  return { storyUrl, count }
}
