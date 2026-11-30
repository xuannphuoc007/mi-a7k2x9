import { describe, expect, it } from 'vitest'
import type { Snapshot } from '../types/snapshot'
import { computeAlerts, DEFAULTS, isStale } from './alerts'

const row = (key: string, value: number, extra: object = {}) => ({ key, label: key, value, unit: '%', source: null, as_of: '2026-11-30T15:05:00+07:00', ch: {}, hint: null, formula: null, ...extra })

function snap(over: { usd?: number; p2p?: number; prem?: number; z?: number; spread?: number; liq?: number; dev?: number; peg?: number } = {}): Snapshot {
  return {
    metrics: { usdt_peg_dev: { value: over.peg ?? -0.05, timestamp: '2026-11-30T15:00:00+07:00' } },
    tables: {
      cross_market: {
        usdvnd: [row('usdvnd_market', 25850, { ch: { '1d': { abs: 1, pct: over.usd ?? 0.06, since: '2026-11-27' } } })],
        usdt: { size_vnd: 5e7, median_mid: 26321, best_buy: null, best_sell: null,
          exchanges: [{ id: 'okx', name: 'OKX', ask: 1, bid: 1, mid: 26330, spread: 1, spread_pct: 0, depth_ask_usdt: 1, depth_bid_usdt: 1, as_of: null, dev_pct: over.dev ?? 0.05, ch: {} }],
          summary: [row('usdtvnd_p2p_mid', 26321, { ch: { '1d': { abs: -200, pct: over.p2p ?? -0.2, since: '2026-11-29' } } })] },
        cross: [row('premium_ref', over.prem ?? 1.8, { z: over.z ?? 0.1, avg30: 1.7 }), row('spread', 80, { pct: over.spread ?? 0.3 }),
          row('liquidity', 2.4e6, { ch_1d_pct: over.liq ?? -2 })],
        premium_history: [], formulas: {}, note: '',
      },
      market_view: { headline: '', level: 'ok', rows: [], premium: { series: [], n: 0 }, band_pct: 0.3, note: '',
        fresh: [{ key: 'usdvnd_interbank', label: 'Liên ngân hàng', as_of: '2026-11-26T00:00:00+07:00', age_h: 0, max_h: 48, stale: false }] },
    },
  } as unknown as Snapshot
}
const NOW = Date.parse('2026-11-30T16:00:00+07:00')

describe('computeAlerts', () => {
  it('bình thường thì chỉ báo số liệu cũ', () => {
    const a = computeAlerts(snap(), DEFAULTS, NOW)
    expect(a.map((x) => x.key)).toEqual(['stale_usdvnd_interbank'])
    expect(computeAlerts(snap(), { ...DEFAULTS, stale: false }, NOW)).toEqual([])
  })
  it('vượt ngưỡng thì báo, mức "Vượt ngưỡng" đứng trước', () => {
    const a = computeAlerts(snap({ usd: 0.35, p2p: -0.75, prem: 3.4, z: 2.5, spread: 0.6, liq: -40, dev: 0.4, peg: -0.5 }), { ...DEFAULTS, stale: false }, NOW)
    const keys = a.map((x) => x.key)
    for (const k of ['usd_move', 'p2p_move', 'premium', 'z_premium_ref', 'spread', 'liquidity', 'dev_okx', 'peg']) expect(keys).toContain(k)
    expect(a[0].level).toBe('alert')
    expect(a[a.length - 1].level).toBe('watch')
  })
  it('ngưỡng người dùng chỉnh có tác dụng', () => {
    expect(computeAlerts(snap({ usd: 0.25 }), { ...DEFAULTS, usd_move: 0.2, stale: false }, NOW).map((x) => x.key)).toEqual(['usd_move'])
  })
})

describe('isStale', () => {
  const at = (s: string) => Date.parse(s)
  it('buổi tối: số lúc 17:00 chưa coi là cũ, số từ trưa mới là cũ', () => {
    expect(isStale('2026-11-30T17:00:00+07:00', 6, at('2026-11-30T22:30:00+07:00')).stale).toBe(false)
    expect(isStale('2026-11-30T15:05:00+07:00', 6, at('2026-11-30T22:30:00+07:00')).stale).toBe(false)
    expect(isStale('2026-11-30T09:00:00+07:00', 6, at('2026-11-30T22:30:00+07:00')).stale).toBe(true)
  })
  it('sáng sớm so với lần 17:00 hôm qua; trong giờ so với hiện tại', () => {
    expect(isStale('2026-11-30T16:30:00+07:00', 6, at('2026-12-01T06:00:00+07:00')).stale).toBe(false)
    expect(isStale('2026-11-30T08:00:00+07:00', 6, at('2026-11-30T15:00:00+07:00')).stale).toBe(true)
  })
  it('số công bố theo ngày dùng tuổi thật', () => {
    expect(isStale('2026-11-26T00:00:00+07:00', 48, at('2026-11-30T22:00:00+07:00')).stale).toBe(true)
  })
})
