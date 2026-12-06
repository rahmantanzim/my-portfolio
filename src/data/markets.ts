import type { MarketKind, MarketQuote } from '@/types/markets'

/** The tickers in the Markets widget, in display order. */
export const watchlist: Pick<MarketQuote, 'symbol' | 'exchange' | 'name' | 'currency' | 'kind'>[] = [
  { symbol: 'BTC', exchange: 'CRYPTO', name: 'Bitcoin', currency: 'USD', kind: 'crypto' },
  { symbol: 'ETH', exchange: 'CRYPTO', name: 'Ethereum', currency: 'USD', kind: 'crypto' },
  { symbol: 'VFV', exchange: 'TSE', name: 'Vanguard S&P 500 Index ETF', currency: 'CAD', kind: 'etf' },
  { symbol: 'XEQT', exchange: 'TSE', name: 'iShares Core Equity ETF Portfolio', currency: 'CAD', kind: 'etf' },
  { symbol: 'S', exchange: 'TSE', name: 'Sherritt International Corp', currency: 'CAD', kind: 'stock' },
]

/**
 * Starting points for the SAMPLE data shown until the backend serves live prices.
 * These are not live prices: the UI labels everything built from them as sample data.
 */
export const sampleBasis: Record<
  string,
  { price: number; changePercent: number; marketCap: number | null; peRatio: number | null; dividendYield: number | null; kind: MarketKind }
> = {
  BTC: { price: 92450, changePercent: 1.84, marketCap: 1.83e12, peRatio: null, dividendYield: null, kind: 'crypto' },
  ETH: { price: 3120.5, changePercent: -0.92, marketCap: 3.76e11, peRatio: null, dividendYield: null, kind: 'crypto' },
  VFV: { price: 158.32, changePercent: 0.41, marketCap: null, peRatio: null, dividendYield: 1.03, kind: 'etf' },
  XEQT: { price: 37.84, changePercent: 0.27, marketCap: null, peRatio: null, dividendYield: 1.61, kind: 'etf' },
  S: { price: 0.26, changePercent: 10.64, marketCap: 1.8303e8, peRatio: null, dividendYield: null, kind: 'stock' },
}
