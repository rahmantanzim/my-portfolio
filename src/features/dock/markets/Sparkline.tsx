import { cn } from '@/lib/utils'

/** Tiny line chart of today's prices, for the list. Decorative: the numbers sit next to it. */
export function Sparkline({ values, up, className }: { values: number[]; up: boolean; className?: string }) {
  if (values.length < 2) return null
  const width = 64
  const height = 24
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const points = values
    .map((v, i) => `${((i / (values.length - 1)) * width).toFixed(1)},${(height - 2 - ((v - min) / span) * (height - 4)).toFixed(1)}`)
    .join(' ')

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${width} ${height}`}
      className={cn('h-6 w-16', up ? 'text-success' : 'text-danger', className)}
    >
      <polyline points={points} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  )
}
