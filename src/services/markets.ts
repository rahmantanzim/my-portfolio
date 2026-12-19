import { queryOptions } from '@tanstack/react-query'
import type { MarketHistory, MarketQuote, MarketRange, MarketResponse } from '@/types/markets'
import { API_URL, apiRequest } from './api'
import { sampleHistory, sampleQuotes } from './marketsSample'

/*
 * Market data for the dock's Markets widget.
 * With VITE_API_URL set, prices come from the backend (which holds the data
 * provider's API key). Without it, sample data is served and labelled as such.
 * Price APIs need a key, so they must never be called straight from the browser.
 */

const useBackend = Boolean(API_URL)

async function fetchQuotes(): Promise<MarketResponse<MarketQuote[]>> {
  if (!useBackend) return { data: sampleQuotes(), isSample: true }
  return { data: await apiRequest<MarketQuote[]>('/markets/quotes'), isSample: false }
}

async function fetchHistory(symbol: string, range: MarketRange): Promise<MarketResponse<MarketHistory>> {
  if (!useBackend) return { data: sampleHistory(symbol, range), isSample: true }
  const path = `/markets/${encodeURIComponent(symbol)}/history?range=${range}`
  return { data: await apiRequest<MarketHistory>(path), isSample: false }
}

/** Live prices are refreshed every minute; sample data never changes. */
const REFRESH_MS = 60_000

export const marketQuotesQuery = queryOptions({
  queryKey: ['markets', 'quotes'],
  queryFn: fetchQuotes,
  refetchInterval: useBackend ? REFRESH_MS : false,
  staleTime: useBackend ? REFRESH_MS : Infinity,
})

export const marketHistoryQuery = (symbol: string, range: MarketRange) =>
  queryOptions({
    queryKey: ['markets', 'history', symbol, range],
    queryFn: () => fetchHistory(symbol, range),
    refetchInterval: useBackend && range === '1D' ? REFRESH_MS : false,
    staleTime: useBackend ? REFRESH_MS : Infinity,
  })
