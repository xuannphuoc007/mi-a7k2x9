import type { Snapshot } from '../types/snapshot'

/** Ngưỡng cảnh báo. Mỗi người xem tự chỉnh, lưu trên trình duyệt của họ (không gửi đi đâu). */
export interface Thresholds {
  usd_move: number        // USD/VND quốc tế so với đóng cửa phiên trước, %
  p2p_move: number        // P2P giữa so với ngày lưu trước, %
  premium_ref_max: number // premium P2P so với USD/VND quốc tế, %
  premium_ref_min: number
  spread_max: number      // spread P2P, % giá giữa
  liquidity_drop: number  // thanh khoản giảm so với hôm trước, %
  exchange_dev: number    // một sàn lệch so với trung vị 4 sàn, %
  usdt_peg: number        // USDT lệch khỏi 1 USD, %
  z_score: number         // premium lệch bao nhiêu độ lệch chuẩn so với TB 30 ngày
  stale: boolean          // báo khi số liệu cũ
}

export const DEFAULTS: Thresholds = {
  usd_move: 0.3, p2p_move: 0.5, premium_ref_max: 3, premium_ref_min: 0, spread_max: 0.5,
  liquidity_drop: 30, exchange_dev: 0.3, usdt_peg: 0.3, z_score: 2, stale: true,
}

export const LABELS: Record<keyof Thresholds, [string, string]> = {
  usd_move: ['USD/VND quốc tế biến động quá', '% so với đóng cửa phiên trước'],
  p2p_move: ['Giá P2P biến động quá', '% so với ngày trước'],
  premium_ref_max: ['Premium USDT cao hơn', '% so với USD/VND quốc tế'],
  premium_ref_min: ['Premium USDT thấp hơn', '% (âm là USDT rẻ hơn đô)'],
  spread_max: ['Spread P2P rộng hơn', '% giá giữa'],
  liquidity_drop: ['Thanh khoản P2P giảm quá', '% so với hôm trước'],
  exchange_dev: ['Một sàn lệch khỏi các sàn khác quá', '% so với trung vị 4 sàn'],
  usdt_peg: ['USDT lệch khỏi 1 USD quá', '%'],
  z_score: ['Premium lệch bất thường quá', 'độ lệch chuẩn so với TB 30 ngày'],
  stale: ['Báo khi số liệu cũ hơn bình thường', ''],
}

const KEY = 'mi-alert-thresholds-v1'

export function loadThresholds(): Thresholds {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return { ...DEFAULTS, ...JSON.parse(raw) }
  } catch { /* trình duyệt chặn bộ nhớ: dùng mặc định */ }
  return { ...DEFAULTS }
}

export function saveThresholds(t: Thresholds) {
  try { localStorage.setItem(KEY, JSON.stringify(t)) } catch { /* bỏ qua */ }
}

/**
 * Số liệu có cũ hơn bình thường không. Số "trực tiếp" (ngưỡng ≤ 6 giờ) so với lần chạy theo lịch gần nhất,
 * vì web chỉ cập nhật 7:10–17:00 giờ Việt Nam: buổi tối, số lúc 17:00 vẫn là số mới nhất có thể có.
 */
export function isStale(asOf: string, maxH: number, now = Date.now()): { stale: boolean; ageH: number } {
  const t = Date.parse(asOf)
  const ageH = (now - t) / 3_600_000
  if (maxH > 6) return { stale: ageH > maxH, ageH }
  const vn = new Date(now + 7 * 3_600_000)               // giờ Việt Nam đọc bằng các hàm UTC
  const mins = vn.getUTCHours() * 60 + vn.getUTCMinutes()
  const dayStart = Date.UTC(vn.getUTCFullYear(), vn.getUTCMonth(), vn.getUTCDate()) - 7 * 3_600_000
  let expected: number
  if (mins >= 7 * 60 + 10 && mins <= 17 * 60 + 30) expected = now                       // đang trong giờ chạy
  else if (mins > 17 * 60 + 30) expected = dayStart + 17 * 3_600_000                    // sau 17:30: lần 17:00 hôm nay
  else expected = dayStart - 7 * 3_600_000                                               // trước 7:10: lần 17:00 hôm qua
  return { stale: (expected - t) / 3_600_000 > maxH, ageH }
}

const n = (v: number) => String(v).replace('.', ',')

export interface Alert { key: string; level: 'watch' | 'alert'; title: string; detail: string; as_of?: string | null }

const p = (v: number, d = 2) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v).toFixed(d).replace('.', ',')}%`

export function computeAlerts(snap: Snapshot, t: Thresholds, now = Date.now()): Alert[] {
  const out: Alert[] = []
  const cm = snap.tables.cross_market
  const mv = snap.tables.market_view
  const m = snap.metrics
  const usd = cm?.usdvnd.find((r) => r.key === 'usdvnd_market')
  const c1 = usd?.ch['1d']
  if (c1 && Math.abs(c1.pct) > t.usd_move) {
    out.push({ key: 'usd_move', level: 'alert', title: `USD/VND quốc tế ${p(c1.pct)} so với đóng cửa trước`,
      detail: `Vượt ngưỡng ±${n(t.usd_move)}%. Giá ${usd!.value.toLocaleString('vi-VN')}.`, as_of: usd!.as_of })
  }
  const mid = cm?.usdt.summary.find((r) => r.key === 'usdtvnd_p2p_mid')
  const m1 = mid?.ch['1d']
  if (m1 && Math.abs(m1.pct) > t.p2p_move) {
    out.push({ key: 'p2p_move', level: 'alert', title: `Giá P2P ${p(m1.pct)} so với ngày trước`,
      detail: `Vượt ngưỡng ±${n(t.p2p_move)}%. Giá giữa ${mid!.value.toLocaleString('vi-VN', { maximumFractionDigits: 0 })}.`, as_of: mid!.as_of })
  }
  const cross = Object.fromEntries((cm?.cross ?? []).map((r) => [r.key, r]))
  const pr = cross.premium_ref
  if (pr && (pr.value > t.premium_ref_max || pr.value < t.premium_ref_min)) {
    out.push({ key: 'premium', level: 'alert', title: `Premium USDT ${p(pr.value)} so với USD/VND quốc tế`,
      detail: `Ngoài vùng ngưỡng ${n(t.premium_ref_min)}% đến ${n(t.premium_ref_max)}%.`, as_of: pr.as_of })
  }
  for (const k of ['premium_ref', 'premium_buy', 'premium_sell']) {
    const r = cross[k]
    if (r?.z != null && Math.abs(r.z) >= t.z_score) {
      out.push({ key: `z_${k}`, level: 'watch', title: `${r.label} lệch bất thường`,
        detail: `${p(r.value)}, lệch ${Math.abs(r.z).toFixed(1).replace('.', ',')} độ lệch chuẩn so với TB 30 ngày (${p(r.avg30 ?? 0)}).`, as_of: r.as_of })
    }
  }
  const sp = cross.spread
  if (sp?.pct != null && sp.pct > t.spread_max) {
    out.push({ key: 'spread', level: 'watch', title: `Spread P2P rộng: ${sp.pct.toFixed(2).replace('.', ',')}% giá giữa`,
      detail: `Ngưỡng ${n(t.spread_max)}%. Chênh mua – bán ${Math.round(sp.value)} đồng.`, as_of: sp.as_of })
  }
  const lq = cross.liquidity
  if (lq?.ch_1d_pct != null && lq.ch_1d_pct < -t.liquidity_drop) {
    out.push({ key: 'liquidity', level: 'alert', title: `Thanh khoản P2P giảm ${p(lq.ch_1d_pct, 0)} so với hôm trước`,
      detail: `Ngưỡng giảm ${t.liquidity_drop}%. Độ sâu còn ${(lq.value / 1e6).toFixed(2).replace('.', ',')} triệu USDT.`, as_of: lq.as_of })
  }
  for (const e of cm?.usdt.exchanges ?? []) {
    if (e.dev_pct != null && Math.abs(e.dev_pct) > t.exchange_dev) {
      out.push({ key: `dev_${e.id}`, level: 'watch', title: `${e.name} lệch ${p(e.dev_pct)} so với các sàn khác`,
        detail: `Ngưỡng ±${n(t.exchange_dev)}%. Giá giữa ${e.mid?.toLocaleString('vi-VN')}.`, as_of: e.as_of })
    }
  }
  const peg = m.usdt_peg_dev?.value
  if (peg != null && Math.abs(peg) > t.usdt_peg) {
    out.push({ key: 'peg', level: 'alert', title: `USDT lệch ${p(peg)} so với 1 USD`, detail: `Ngưỡng ±${n(t.usdt_peg)}%.`, as_of: m.usdt_peg_dev?.timestamp })
  }
  if (t.stale) {
    for (const f of mv?.fresh ?? []) {
      if (!f.as_of || f.max_h == null) continue
      const { stale, ageH: h } = isStale(f.as_of, f.max_h, now)
      if (stale) {
        out.push({ key: `stale_${f.key}`, level: 'watch', title: `${f.label}: số liệu cũ`,
          detail: `Lấy cách đây ${h < 48 ? `${Math.round(h)} giờ` : `${Math.round(h / 24)} ngày`}, quá mức thường lệ.`, as_of: f.as_of })
      }
    }
  }
  return out.sort((a, b) => (a.level === b.level ? 0 : a.level === 'alert' ? -1 : 1))
}
