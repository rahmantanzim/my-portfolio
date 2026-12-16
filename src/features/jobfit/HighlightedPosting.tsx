import { cn } from '@/lib/utils'
import type { FitSegment } from '@/types/jobfit'

/** The posting as read-only text, with technologies I've used in teal and the rest in amber. */
export function HighlightedPosting({ segments, className }: { segments: FitSegment[]; className?: string }) {
  return (
    <div className={cn('overflow-y-auto text-sm leading-relaxed whitespace-pre-wrap', className)}>
      {segments.map((segment, i) =>
        segment.termId ? (
          <mark
            key={i}
            className={cn(
              'rounded px-0.5 font-medium',
              segment.matched ? 'bg-primary/15 text-primary' : 'bg-warning/15 text-warning',
            )}
          >
            {segment.text}
            <span className="sr-only">{segment.matched ? ' (I have used this)' : ' (not used yet)'}</span>
          </mark>
        ) : (
          <span key={i}>{segment.text}</span>
        ),
      )}
    </div>
  )
}
