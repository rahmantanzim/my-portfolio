import type { MarketRange } from '@/types/markets'

/**
 * Prices under 1 get up to three decimals (0.255), the rest two (92,450.00).
 * Pass `reference` to format a change with the same decimals as its price.
 */
export function formatPrice(price: number, reference = price): string {
  const digits = Math.abs(reference) < 1 ? 3 : 2
  return price.toLocaleString('en-CA', { minimumFractionDigits: 2, maximumFractionDigits: digits })
}

/** Short labels for the chart's price axis: 114K, 3,120, 158.32, 0.253. */
export function formatAxisPrice(price: number): string {
  if (price >= 10_000) return price.toLocaleString('en-CA', { notation: 'compact', maximumFractionDigits: 1 })
  if (price >= 1_000) return price.toLocaleString('en-CA', { maximumFractionDigits: 0 })
  return formatPrice(price)
}

export function formatSignedPrice(change: number, price: number): string {
  return `${change >= 0 ? '+' : '−'}${formatPrice(Math.abs(change), price)}`
}

export function formatPercent(percent: number): string {
  return `${percent >= 0 ? '+' : '−'}${Math.abs(percent).toFixed(2)}%`
}

/** 183,030,000 → "183.03M"; `null` → "–". */
export function formatCompact(value: number | null): string {
  if (value === null) return '–'
  return value.toLocaleString('en-CA', { notation: 'compact', maximumFractionDigits: 2 })
}

/** Words after the change, like Google Finance: "+0.025 (10.64%) today". */
export const rangeLabel: Record<MarketRange, string> = {
  '1D': 'today',
  '5D': 'past 5 days',
  '1M': 'past month',
  '6M': 'past 6 months',
  YTD: 'year to date',
  '1Y': 'past year',
}

/** Axis and tooltip labels: times for one day, dates for longer ranges. */
export function formatPointTime(iso: string, range: MarketRange, detailed = false): string {
  const date = new Date(iso)
  if (range === '1D') return date.toLocaleTimeString('en-CA', { hour: 'numeric', minute: '2-digit' })
  if (range === '5D') {
    return detailed
      ? date.toLocaleString('en-CA', { weekday: 'short', hour: 'numeric', minute: '2-digit' })
      : date.toLocaleDateString('en-CA', { weekday: 'short' })
  }
  if (range === '1Y' && !detailed) return date.toLocaleDateString('en-CA', { month: 'short', year: 'numeric' })
  return date.toLocaleDateString('en-CA', { month: 'short', day: 'numeric', ...(detailed && { year: 'numeric' }) })
}
