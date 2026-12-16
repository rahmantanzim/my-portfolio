import { ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { MarketQuote } from '@/types/markets'
import { formatPercent, formatPrice } from './format'
import { Sparkline } from './Sparkline'

/** The watchlist: one row per ticker, each opening its detail view. */
export function QuoteList({ quotes, onSelect }: { quotes: MarketQuote[]; onSelect: (symbol: string) => void }) {
  return (
    <ul className="divide-y divide-border/70 overflow-hidden rounded-xl border border-border/70">
      {quotes.map((q) => {
        const up = q.change >= 0
        return (
          <li key={q.symbol}>
            <button
              type="button"
              onClick={() => onSelect(q.symbol)}
              className="group flex w-full items-center gap-3 px-3.5 py-3 text-left transition-colors hover:bg-surface focus-visible:bg-surface"
            >
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold">{q.symbol}</span>
                <span className="block truncate text-xs text-muted-foreground">{q.name}</span>
              </span>
              <Sparkline values={q.sparkline} up={up} className="shrink-0" />
              <span className="w-24 shrink-0 text-right">
                <span className="block text-sm font-medium tabular-nums">
                  {formatPrice(q.price)}
                  <span className="ml-1 text-[10px] font-normal text-muted-foreground">{q.currency}</span>
                </span>
                <span
                  className={cn(
                    'mt-0.5 inline-block rounded-md px-1.5 py-0.5 text-[11px] font-medium tabular-nums',
                    up ? 'bg-success/15 text-success' : 'bg-danger/15 text-danger',
                  )}
                >
                  {formatPercent(q.changePercent)}
                </span>
              </span>
              <ChevronRight
                className="-mr-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                aria-hidden
              />
            </button>
          </li>
        )
      })}
    </ul>
  )
}
