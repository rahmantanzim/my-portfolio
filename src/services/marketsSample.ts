import { sampleBasis, watchlist } from '@/data/markets'
import type { MarketHistory, MarketPoint, MarketQuote, MarketRange } from '@/types/markets'

/*
 * SAMPLE market data, used until the backend serves live prices.
 * Prices follow a seeded random walk, so the same ticker and range always
 * draw the same chart. Every response built from here is marked isSample.
 */

const DAY = 24 * 60 * 60 * 1000

/** Small seeded random number generator (mulberry32), so charts are stable between renders. */
function seededRandom(seed: string) {
  let h = 1779033703 ^ seed.length
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353)
    h = (h << 13) | (h >>> 19)
  }
  let a = h >>> 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Daily volatility used for the random walk. */
const volatility = { crypto: 0.03, etf: 0.008, stock: 0.05 } as const

/** Times for each point in a range: trading hours for funds and stocks, round the clock for crypto. */
function timesFor(range: MarketRange, crypto: boolean, now: Date): Date[] {
  const times: Date[] = []
  const isTradingDay = (d: Date) => crypto || (d.getDay() !== 0 && d.getDay() !== 6)

  // The last trading day (today, or the most recent weekday for funds and stocks).
  const last = new Date(now)
  while (!isTradingDay(last)) last.setTime(last.getTime() - DAY)

  if (range === '1D' || range === '5D') {
    const days = range === '1D' ? 1 : 5
    const stepMinutes = range === '1D' ? 5 : 30
    const dates: Date[] = []
    for (const d = new Date(last); dates.length < days; d.setTime(d.getTime() - DAY)) {
      if (isTradingDay(d)) dates.unshift(new Date(d))
    }
    for (const date of dates) {
      // Funds and stocks: 9:30 a.m. to 4:00 p.m. Toronto time. Crypto: the whole day.
      const startMinutes = crypto ? 0 : 9 * 60 + 30
      const endMinutes = crypto ? 24 * 60 - stepMinutes : 16 * 60
      for (let m = startMinutes; m <= endMinutes; m += stepMinutes) {
        const t = new Date(date)
        t.setHours(0, m, 0, 0)
        times.push(t)
      }
    }
    return times
  }

  const start = new Date(last)
  if (range === '1M') start.setMonth(start.getMonth() - 1)
  if (range === '6M') start.setMonth(start.getMonth() - 6)
  if (range === '1Y') start.setFullYear(start.getFullYear() - 1)
  if (range === 'YTD') start.setMonth(0, 1)
  for (const d = new Date(start); d <= last; d.setTime(d.getTime() + DAY)) {
    if (isTradingDay(d)) times.push(new Date(d.setHours(16, 0, 0, 0)))
  }
  return times
}

/** A random walk from `from` to `to` (a Brownian bridge), one price per time. */
function walk(from: number, to: number, times: Date[], dailyVol: number, rand: () => number): number[] {
  const n = times.length - 1
  const stepVol = dailyVol / Math.sqrt(Math.max(1, n / Math.max(1, (times[n].getTime() - times[0].getTime()) / DAY)))
  const noise = [0]
  for (let i = 1; i <= n; i++) noise.push(noise[i - 1] + (rand() - 0.5) * 2 * stepVol)
  return times.map((_, i) => {
    const share = n === 0 ? 1 : i / n
    const drift = from + (to - from) * share
    return Math.max(drift * (1 + noise[i] - noise[n] * share), to * 0.05)
  })
}

const round = (price: number) => (price < 1 ? Math.round(price * 1000) / 1000 : Math.round(price * 100) / 100)

export function sampleQuotes(now = new Date()): MarketQuote[] {
  return watchlist.map((item) => {
    const basis = sampleBasis[item.symbol]
    const previousClose = basis.price / (1 + basis.changePercent / 100)
    return {
      ...item,
      price: basis.price,
      change: round(basis.price - previousClose),
      changePercent: basis.changePercent,
      asOf: now.toISOString(),
      sparkline: sampleHistory(item.symbol, '1D', now).points.map((p) => p.price),
    }
  })
}

export function sampleHistory(symbol: string, range: MarketRange, now = new Date()): MarketHistory {
  const basis = sampleBasis[symbol]
  if (!basis) throw new Error(`Unknown symbol: ${symbol}`)
  const crypto = basis.kind === 'crypto'
  const vol = volatility[basis.kind]
  const previousClose = basis.price / (1 + basis.changePercent / 100)

  const pointsFor = (r: MarketRange): MarketPoint[] => {
    const rand = seededRandom(`${symbol}:${r}`)
    const times = timesFor(r, crypto, now)
    const days = Math.max(1, (times[times.length - 1].getTime() - times[0].getTime()) / DAY)
    // 1D starts at the previous close; longer ranges start where a seeded random return puts them.
    const start = r === '1D' ? previousClose : basis.price / (1 + (rand() - 0.45) * 2 * vol * Math.sqrt(days))
    return walk(start, basis.price, times, vol, rand).map((price, i) => ({ t: times[i].toISOString(), price: round(price) }))
  }

  const points = pointsFor(range)
  const day = range === '1D' ? points : pointsFor('1D')
  const year = range === '1Y' ? points : pointsFor('1Y')
  const dayPrices = day.map((p) => p.price)
  const yearPrices = year.map((p) => p.price)
  const first = points[0].price
  const from = range === '1D' ? previousClose : first

  return {
    symbol,
    range,
    points,
    previousClose: round(previousClose),
    change: round(basis.price - from),
    changePercent: Math.round(((basis.price - from) / from) * 10000) / 100,
    stats: {
      open: day[0].price,
      high: Math.max(...dayPrices),
      low: Math.min(...dayPrices),
      week52Low: Math.min(...yearPrices),
      week52High: Math.max(...yearPrices),
      marketCap: basis.marketCap,
      peRatio: basis.peRatio,
      dividendYield: basis.dividendYield,
    },
  }
}
