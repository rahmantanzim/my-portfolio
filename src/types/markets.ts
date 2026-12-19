/**
 * Market data shown in the dock's Markets widget. The backend will return
 * these shapes; until it exists, `src/services/markets.ts` serves sample data.
 */

export type MarketKind = 'crypto' | 'etf' | 'stock'

export type MarketRange = '1D' | '5D' | '1M' | '6M' | 'YTD' | '1Y'

export const marketRanges: readonly MarketRange[] = ['1D', '5D', '1M', '6M', 'YTD', '1Y']

export interface MarketQuote {
  symbol: string
  /** Shown before the symbol, e.g. "TSE" for the Toronto Stock Exchange. */
  exchange: string
  name: string
  currency: 'CAD' | 'USD'
  kind: MarketKind
  price: number
  /** Change since the previous close. */
  change: number
  changePercent: number
  /** When the price was last updated (ISO 8601). */
  asOf: string
  /** Today's prices, oldest first, for the small chart in the list. */
  sparkline: number[]
}

export interface MarketPoint {
  /** ISO 8601 time of the price. */
  t: string
  price: number
}

export interface MarketStats {
  open: number
  high: number
  low: number
  week52Low: number
  week52High: number
  /** `null` when not applicable (shown as "–"). */
  marketCap: number | null
  peRatio: number | null
  /** Yearly dividend yield as a percentage, e.g. 1.2 for 1.2%. */
  dividendYield: number | null
}

export interface MarketHistory {
  symbol: string
  range: MarketRange
  points: MarketPoint[]
  /** Previous day's close, drawn as a dashed line on the 1D chart. */
  previousClose: number
  /** Change over the whole range. */
  change: number
  changePercent: number
  stats: MarketStats
}

/** Every response says whether it is live or sample data, so the UI can label it. */
export interface MarketResponse<T> {
  data: T
  isSample: boolean
}
