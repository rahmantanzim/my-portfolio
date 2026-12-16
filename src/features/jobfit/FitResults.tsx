import { Link } from 'react-router-dom'
import { ArrowRight, ClipboardList, SearchX } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import type { FitItem, FitResult } from '@/types/jobfit'
import { ScoreRing } from './ScoreRing'

/** How many evidence links to show per match before "+n more". */
const MAX_EVIDENCE = 2

function MatchRow({ item }: { item: FitItem }) {
  const shown = item.evidence.slice(0, MAX_EVIDENCE)
  const more = item.evidence.length - shown.length

  return (
    <li className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-baseline sm:gap-4">
      <span className="w-36 shrink-0 text-sm font-medium">{item.term.name}</span>
      <span className="text-xs leading-relaxed text-muted-foreground">
        {shown.map((e, i) => (
          <span key={e.label}>
            {i > 0 && ' · '}
            {e.href ? (
              <Link to={e.href} className="underline decoration-border-strong underline-offset-2 hover:text-primary">
                {e.label}
              </Link>
            ) : (
              e.label
            )}
          </span>
        ))}
        {more > 0 && <span> · +{more} more</span>}
      </span>
    </li>
  )
}

/** Right-hand card: the score, what matches (with proof), and the gaps. */
export function FitResults({ result }: { result: FitResult | null }) {
  if (!result) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 py-10 text-center">
        <ClipboardList className="size-8 text-primary" aria-hidden />
        <p className="max-w-xs text-sm text-muted-foreground">
          Paste a job description, or try the example. You’ll see which technologies I’ve used, where, and what I
          haven’t used yet.
        </p>
      </div>
    )
  }

  const { matches, gaps } = result
  const total = matches.length + gaps.length

  if (total === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 py-10 text-center">
        <SearchX className="size-8 text-muted-foreground" aria-hidden />
        <p className="max-w-xs text-sm text-muted-foreground">
          I couldn’t find any technologies in this text. Try pasting the full posting, including the requirements.
        </p>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center gap-5">
        <ScoreRing matched={matches.length} total={total} />
        <div>
          <p className="text-lg font-semibold">
            {matches.length} of {total} technologies
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            in this posting are ones I’ve worked with.
          </p>
        </div>
      </div>

      {matches.length > 0 && (
        <section aria-labelledby="fit-matches" className="mt-7">
          <h3 id="fit-matches" className="eyebrow text-primary">
            Where I’ve used them
          </h3>
          <ul className="mt-2 divide-y divide-border/70">
            {matches.map((item) => (
              <MatchRow key={item.term.id} item={item} />
            ))}
          </ul>
        </section>
      )}

      {gaps.length > 0 && (
        <section aria-labelledby="fit-gaps" className="mt-7">
          <h3 id="fit-gaps" className="eyebrow text-warning">
            Not used yet
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {gaps.map(({ term }) => (
              <li
                key={term.id}
                className="rounded-full border border-warning/30 bg-warning/10 px-2.5 py-1 text-xs font-medium text-warning"
              >
                {term.name}
              </li>
            ))}
          </ul>
        </section>
      )}

      <Button href="/#contact" className="mt-8">
        Talk to me about this role
        <ArrowRight className="size-4" aria-hidden />
      </Button>
    </div>
  )
}
