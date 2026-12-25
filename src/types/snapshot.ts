export type Quality = 'ok' | 'stale' | 'missing' | 'error' | 'manual' | 'warning'

export interface Metric {
  label: string
  value: number | null
  unit: string
  source: string
  timestamp: string | null
  quality: Quality
  note?: string
  change_24h?: number | null
  change_7d?: number | null
  change_30d?: number | null
  change_unit?: string
  kind?: string
  period?: string
  category?: string
}

export interface Series {
  label: string
  unit: string
  source: string
  points: [number, number][]
}

export interface Candle {
  time: number
  open: number
  high: number
  low: number
  close: number
  volume: number
}

export interface CandleSet {
  '1d': Candle[]
  '1h': Candle[]
  source: string
  unit: string
  volume_unit: string
}

export interface SourceStatus {
  id: string
  name: string
  url: string
  category: string
  status: 'ok' | 'partial' | 'error' | 'disabled'
  error?: string
  warnings?: string[]
  latency_ms?: number
  last_success?: string | null
  metrics_count?: number
  optional_key?: string | null
  key_present?: boolean | null
}

export interface RiskRow {
  key: string
  label: string
  value: number | null
  unit: string
  risk: 'low' | 'medium' | 'high' | 'na'
  thresholds: [number, number] | null
  note: string
  change_24h: number | null
  change_7d: number | null
}

export interface RegimeRule {
  group: string
  name: string
  value: number | null
  threshold: string
  triggered: boolean | null
  effect: number
}

export interface Regime {
  label: string
  score: number
  score_inputs: number
  rules: RegimeRule[]
  btc_realized_vol_7d: number | null
  btc_realized_vol_30d: number | null
  method: string
}

export interface Correlation {
  assets: string[]
  labels: Record<string, string>
  end_day: string
  windows: Record<string, { matrix: (number | null)[][]; n: number[][] }>
  method: string
  notes: string
}

export interface P2PSize {
  size_vnd: number
  ask: number | null
  bid: number | null
  mid: number | null
  spread_pct: number | null
  ask_count: number
  bid_count: number
}

export interface P2PPlatform {
  by_size?: P2PSize[]
  depth_ask_usdt?: number | null
  depth_bid_usdt?: number | null
  ads_ask?: number
  ads_bid?: number
  timestamp?: string
  error?: string
}

export interface Signal {
  topic: string
  type: 'Fact' | 'Analysis' | 'Hypothesis'
  level?: string
  text: string
}

export interface FomcMeeting {
  start: string
  end: string
  sep: boolean
  tentative?: boolean
}

export interface FxBank {
  id: string
  name: string
  buy_cash: number | null
  buy_transfer: number | null
  sell: number | null
  timestamp: string | null
}

export interface FxFreeQuote {
  source: string
  url: string
  buy: number
  sell: number
  timestamp: string
}

export interface FxPlatform extends P2PPlatform {
  id: string
  name: string
  by_size: P2PSize[]
}

export interface FxGap {
  vnd: number
  pct: number
}

export interface FxBoard {
  banks: FxBank[]
  free: FxFreeQuote[]
  platforms: FxPlatform[]
  trade_sizes_vnd: number[]
  reference_size_vnd?: number | null
  gaps: { free_vs_bank: FxGap | null; usdt_vs_bank: FxGap | null; usdt_vs_free: FxGap | null }
}

export interface VolRow {
  key: string
  label: string
  group: string
  method: 'log' | 'abs'
  unit: string
  status: 'ok' | 'accumulating' | 'stale' | 'no_data'
  note?: string
  vol_7d: number | null
  vol_30d: number | null
  vol_90d: number | null
  obs?: number
  last_date?: string
}

export interface ForwardTable {
  tenor_days: number
  spot_key: string | null
  vnd_rate_key: string | null
  usd_rate_key: string | null
  spot: number | null
  r_vnd: number | null
  r_usd: number | null
  implied: number | null
  points: number | null
  quote: number | null
  quote_vs_implied: number | null
  missing: string[]
  caveats: string[]
  inputs?: { key: string; label: string; value: number; period?: string | null; source?: string }[]
}

export interface NewsItem {
  title: string
  link: string
  source: string
  sources: string[]
  published: string
  topic: string
  topic_label: string
  why: string
  markets: string[]
  score: number
  lang: 'vi' | 'en'
  effects?: { market: string; dir: 'up' | 'down' }[]
  effects_basis?: string | null
  tone?: { label: 'positive' | 'negative' | 'neutral'; score: number } | null
  reaction?: { label: string; value: number; unit: string }[]
}

export interface Digest {
  headline: string
  /** Mảng dẫn tiêu đề (crypto, fx, gap…); bản lưu cũ chưa có. */
  lead?: string | null
  /** Câu giật ngắn làm tít lớn; bản lưu cũ chưa có. */
  hook?: string | null
  bullets: { tag: string; text: string }[]
  regime_vi: string
  regime_why: string
}

export type ViewLevel = 'ok' | 'watch' | 'alert'
export interface MarketView {
  headline: string
  level: ViewLevel
  rows: { key: string; tag: string; level: ViewLevel; text: string; as_of: string | null }[]
  premium: { series: [string, number][]; n: number; now?: number; p10?: number; p50?: number; p90?: number; min?: number; max?: number }
  fresh: { key: string; label: string; as_of: string | null; age_h: number | null; max_h?: number; stale: boolean }[]
  band_pct: number
  note: string
}

export interface CmChange { abs: number; pct: number; since: string | null }
export interface CmRow {
  key: string; label: string; value: number; unit: string; source: string | null; as_of: string | null
  ch: Partial<Record<'1d' | '7d' | '30d', CmChange | null>>; hint: string | null; formula: string | null
  pct?: number; ch_1d_pct?: number | null; avg7?: number | null; avg30?: number | null; dev?: number | null; z?: number | null
}
export interface CmExchange {
  id: string; name: string; ask: number | null; bid: number | null; mid: number | null; spread: number | null; spread_pct: number | null
  depth_ask_usdt: number | null; depth_bid_usdt: number | null; as_of: string | null; dev_pct: number | null
  ch: Partial<Record<'1d' | '7d' | '30d', CmChange | null>>
}
export interface CrossMarket {
  usdvnd: CmRow[]
  usdt: { size_vnd: number | null; exchanges: CmExchange[]; median_mid: number | null
    best_buy: { exchange: string; price: number } | null; best_sell: { exchange: string; price: number } | null; summary: CmRow[] }
  cross: CmRow[]
  premium_history: { date: string; mid?: number | null; intl?: number | null; ref: number | null; buy: number | null; sell: number | null; spread_pct: number | null }[]
  formulas: Record<string, string>
  note: string
}

export interface Snapshot {
  schema_version: number
  date: string
  generated_at: string
  fixture?: boolean
  run: {
    trigger: string
    started_at: string
    finished_at: string
    scheduled_for: string | null
    delay_minutes: number | null
    run_id: string | null
    run_url: string | null
  }
  metrics: Record<string, Metric>
  series?: Record<string, Series>
  candles?: Record<string, CandleSet>
  tables: {
    p2p?: { enabled: boolean; note?: string; platforms: Record<string, P2PPlatform>; config?: Record<string, unknown> }
    risk?: RiskRow[]
    volatility?: Record<string, { vol_7d: number | null; vol_30d: number | null; source: string }>
    macro_signals?: Signal[]
    mm_signals?: Signal[]
    fomc?: { source: string; next: FomcMeeting | null; last: FomcMeeting | null; upcoming: FomcMeeting[] }
    sbv_policy_notes?: { date: string; text: string; link?: string }[]
    thresholds?: Record<string, number[]>
    fx?: FxBoard
    vol_board?: VolRow[]
    forward?: ForwardTable
    news?: NewsItem[]
    p2p_intraday?: P2PIntraday
    usdvnd_ticks?: { source: string; band_pct?: number; ticks: { t: number; v: number }[] }
    intraday?: {
      band_pct: number; since: string; source: string
      config?: {
        min_points: number; min_changes: number; unusual_gap_min: number; stale_after_hours: number
        assessment: { min_sessions: number; min_price_changes: number }
      }
      audit?: {
        fetch_at: string; last_market_ts: number | null; latest_stored_ts: number | null; tradingview_sample_ts: number | null
        new_market_records: number; compared_with?: string; market_open: boolean
        status: 'new_data' | 'no_new' | 'stale_suspect' | 'market_closed' | 'source_error'; status_text: string
        stored_market_points: number; valid_sessions: number; total_sessions: number
        api: Record<string, {
          interval: string; range: string; raw_bars: number; non_null: number; null: number; null_pct: number | null
          equal_to_previous_kept: number; window_start: number | null; window_end: number | null
          last_priced_bar: number | null; market_time: number | null
        }>
      }
      days: {
        date: string; open: number; lo: number; hi: number; last: number; dev_pct: number
        high: number; low: number; range_pct: number; outside_count: number; n_points: number
        meta?: {
          interval_min: number | null; max_gap_min: number | null; price_changes: number; market_points: number
          coverage: { '5m': { expected: number; actual: number; pct: number } | null; '1m': { expected: number; actual: number; pct: number } | null }
          gaps: [number, number, number][]; unusual_gaps: number
          sources: Record<string, number>; last_point_at: number; weekend: boolean
          valid: boolean; invalid_reason: string | null; warnings: string[]
        }
        points: [number, number, string?][]
      }[]
    }
    digest?: Digest
    market_view?: MarketView
    cross_market?: CrossMarket
    vira?: { url: string; published: string; fx_session: string | null; rates_session: string | null }
  }
  regime?: Regime
  correlation?: Correlation
  sources: SourceStatus[]
  warnings?: string[]
  quality_summary?: Record<string, number>
}

export interface IndexEntry {
  date: string
  file: string
  generated_at: string
  regime: string
  quality: Record<string, number>
}

export interface DataIndex {
  latest: string
  updated_at: string
  dates: IndexEntry[]
}

export interface P2PTick {
  t: number
  buy: number | null; buy_med: number | null; n_buy: number
  sell: number | null; sell_med: number | null; n_sell: number
}
export interface P2PIntraday {
  source: string; amount_vnd: number; top_n: number; min_completion_rate: number; min_month_orders: number
  band_pct: number; updated_at: string | null; ticks: P2PTick[]
}
