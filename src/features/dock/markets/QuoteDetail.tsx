import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { ArrowDown, ArrowLeft, ArrowUp } from 'lucide-react'
import { cn } from '@/lib/utils'
import { marketHistoryQuery } from '@/services/markets'
import { marketRanges, type MarketQuote, type MarketRange } from '@/types/markets'
import { formatCompact, formatPercent, formatPrice, formatSignedPrice, rangeLabel } from './format'
import { PriceChart } from './PriceChart'

interface QuoteDetailProps {
  quote: MarketQuote
  onBack: () => void
}

/** One ticker in detail: price and change, a chart with range tabs, and key numbers. */
export function QuoteDetail({ quote, onBack }: QuoteDetailProps) {
  const [range, setRange] = useState<MarketRange>('1D')
  const { data, isPending, isError } = useQuery(marketHistoryQuery(quote.symbol, range))
  const history = data?.data

  // The headline change follows the selected range, like Google Finance.
  const change = history?.change ?? quote.change
  const changePercent = history?.changePercent ?? quote.changePercent
  const up = change >= 0
  const Arrow = up ? ArrowUp : ArrowDown

  const stats = history?.stats
  // Read across in pairs: Open | Mkt cap, High | P/E ratio, Low | Dividend. The 52-week range gets a full row.
  const rows: [string, string][] = stats
    ? [
        ['Open', formatPrice(stats.open)],
        ['Mkt cap', formatCompact(stats.marketCap)],
        ['High', formatPrice(stats.high)],
        ['P/E ratio', stats.peRatio === null ? '–' : stats.peRatio.toFixed(2)],
        ['Low', formatPrice(stats.low)],
        ['Dividend', stats.dividendYield === null ? '–' : `${stats.dividendYield.toFixed(2)}%`],
        ['52-wk range', `${formatPrice(stats.week52Low)} – ${formatPrice(stats.week52High)}`],
      ]
    : []

  return (
    <div>
      <button
        type="button"
        onClick={onBack}
        className="-ml-1.5 inline-flex items-center gap-1 rounded-full px-1.5 py-1 text-sm text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft className="size-4" aria-hidden />
        All markets
      </button>

      <h3 className="mt-3 text-lg leading-snug font-semibold">{quote.name}</h3>
      <p className="font-accent text-xs tracking-wide text-muted-foreground">
        {quote.exchange}: {quote.symbol}
      </p>

      <p className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="text-4xl font-medium tracking-tight tabular-nums">{formatPrice(quote.price)}</span>
        <span className="text-sm text-muted-foreground">{quote.currency}</span>
        <span className={cn('inline-flex items-center gap-1 text-sm font-medium tabular-nums', up ? 'text-success' : 'text-danger')}>
          {formatSignedPrice(change, quote.price)} ({formatPercent(changePercent).replace(/^[+−]/, '')})
          <Arrow className="size-3.5" aria-hidden />
          <span className="font-normal">{rangeLabel[range]}</span>
        </span>
      </p>

      <div role="group" aria-label="Chart range" className="mt-5 flex gap-1 rounded-full bg-surface p-1">
        {marketRanges.map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRange(r)}
            aria-pressed={r === range}
            className={cn(
              'flex-1 rounded-full py-1.5 text-xs font-medium transition-colors',
              r === range ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {r}
          </button>
        ))}
      </div>

      <div className="mt-3 min-h-[13.5rem]">
        {isPending && <div className="h-[13.5rem] animate-pulse rounded-lg bg-surface/60" aria-label="Loading chart" />}
        {isError && <p className="py-16 text-center text-sm text-muted-foreground">Couldn’t load the chart. Try again later.</p>}
        {history && (
          <PriceChart
            points={history.points}
            range={range}
            previousClose={history.previousClose}
            up={up}
            label={`${quote.symbol} price chart, ${rangeLabel[range]}: ${formatSignedPrice(change, quote.price)} (${formatPercent(changePercent)})`}
          />
        )}
      </div>

      {rows.length > 0 && (
        <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 border-t border-border/70 pt-4 text-sm">
          {rows.map(([label, value]) => (
            <div
              key={label}
              className={cn('flex items-baseline justify-between gap-3', label === '52-wk range' && 'col-span-2')}
            >
              <dt className="whitespace-nowrap text-muted-foreground">{label}</dt>
              <dd className="text-right font-medium whitespace-nowrap tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  )
}
