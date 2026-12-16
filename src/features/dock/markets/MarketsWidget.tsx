import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { marketQuotesQuery } from '@/services/markets'
import { QuoteDetail } from './QuoteDetail'
import { QuoteList } from './QuoteList'

/** Markets panel: the watchlist first, then one ticker in detail. */
export function MarketsWidget() {
  const { data, isPending, isError } = useQuery(marketQuotesQuery)
  const [selected, setSelected] = useState<string | null>(null)

  const quotes = data?.data ?? []
  const quote = quotes.find((q) => q.symbol === selected)

  return (
    <div className="mt-5">
      {isPending && <div className="h-72 animate-pulse rounded-xl bg-surface/60" aria-label="Loading prices" />}
      {isError && <p className="py-10 text-center text-sm text-muted-foreground">Couldn’t load prices. Try again later.</p>}

      {quote ? (
        <QuoteDetail quote={quote} onBack={() => setSelected(null)} />
      ) : (
        quotes.length > 0 && <QuoteList quotes={quotes} onSelect={setSelected} />
      )}

      {data && (
        <p className="mt-4 font-accent text-xs text-muted-foreground">
          {data.isSample ? (
            <>
              <span className="text-primary">●</span> Sample data, not live prices. Live prices are coming soon.
            </>
          ) : (
            quotes[0] && (
              <>Updated {new Date(quotes[0].asOf).toLocaleString('en-CA', { dateStyle: 'medium', timeStyle: 'short' })}</>
            )
          )}
        </p>
      )}
    </div>
  )
}
