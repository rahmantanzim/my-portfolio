import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { cn } from '@/lib/utils'
import type { MarketPoint, MarketRange } from '@/types/markets'
import { formatAxisPrice, formatPointTime, formatPrice } from './format'

interface PriceChartProps {
  points: MarketPoint[]
  range: MarketRange
  /** Drawn as a dashed line on the 1D chart. */
  previousClose: number | null
  up: boolean
  /** Spoken summary for screen readers. */
  label: string
}

const HEIGHT = 180
const PAD_TOP = 10
const PAD_BOTTOM = 26 // room for the time labels

/** Width of an element, kept up to date as it resizes. */
function useWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [width, setWidth] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return [ref, width] as const
}

/** Four evenly spaced price levels that cover the data, for the grid lines. */
function gridLevels(min: number, max: number): number[] {
  const span = max - min || max * 0.02 || 1
  const low = min - span * 0.08
  const high = max + span * 0.08
  return [0, 1, 2, 3].map((i) => high - ((high - low) * i) / 3)
}

/**
 * Line chart of prices with grid lines, a dashed previous close, and a crosshair
 * that follows the pointer (or the arrow keys) and shows the price at that time.
 */
export function PriceChart({ points, range, previousClose, up, label }: PriceChartProps) {
  const [ref, width] = useWidth<HTMLDivElement>()
  const [hover, setHover] = useState<number | null>(null)
  const gradientId = useId()

  const prices = points.map((p) => p.price)
  const showPrevClose = range === '1D' && previousClose !== null
  const levels = gridLevels(
    Math.min(...prices, ...(showPrevClose ? [previousClose] : [])),
    Math.max(...prices, ...(showPrevClose ? [previousClose] : [])),
  )
  // Room on the left for the widest price label.
  const GUTTER = 12 + Math.max(...levels.map((l) => formatAxisPrice(l).length)) * 6.5
  const top = levels[0]
  const bottom = levels[3]

  const plotWidth = Math.max(0, width - GUTTER)
  const x = (i: number) => GUTTER + (points.length < 2 ? 0 : (i / (points.length - 1)) * plotWidth)
  const y = (price: number) => PAD_TOP + ((top - price) / (top - bottom)) * (HEIGHT - PAD_TOP - PAD_BOTTOM)

  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.price).toFixed(1)}`).join(' ')
  const area = `${line} L${x(points.length - 1).toFixed(1)},${HEIGHT - PAD_BOTTOM} L${GUTTER},${HEIGHT - PAD_BOTTOM} Z`
  const last = points.length - 1
  const active = hover ?? last
  const tickIndexes = [0, Math.round(last / 2), last]

  const onPointerMove = (e: PointerEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    const share = (e.clientX - box.left - GUTTER) / plotWidth
    setHover(Math.min(last, Math.max(0, Math.round(share * last))))
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    const step = Math.max(1, Math.round(points.length / 40))
    setHover((current) => {
      const from = current ?? last
      return Math.min(last, Math.max(0, from + (e.key === 'ArrowRight' ? step : -step)))
    })
  }

  return (
    <div
      ref={ref}
      tabIndex={0}
      // A slider in the accessibility sense: the arrow keys move along the prices.
      role="slider"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={last}
      aria-valuenow={active}
      aria-valuetext={`${formatPrice(points[active].price)} at ${formatPointTime(points[active].t, range, true)}`}
      onKeyDown={onKeyDown}
      onBlur={() => setHover(null)}
      className={cn('relative rounded-lg outline-offset-4', up ? 'text-success' : 'text-danger')}
    >
      {/* Price at the crosshair (only while hovering or using the arrow keys). */}
      <p aria-hidden className="h-5 text-xs text-muted-foreground">
        {hover !== null && (
          <>
            <span className="font-semibold text-foreground tabular-nums">{formatPrice(points[active].price)}</span>
            {' · '}
            {formatPointTime(points[active].t, range, true)}
          </>
        )}
      </p>

      {width > 0 && (
        <svg
          width={width}
          height={HEIGHT}
          onPointerMove={onPointerMove}
          onPointerLeave={() => setHover(null)}
          className="block touch-pan-y overflow-visible"
        >
          <defs>
            <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.28" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Grid lines and price labels */}
          {levels.map((level) => (
            <g key={level}>
              <line x1={GUTTER} x2={width} y1={y(level)} y2={y(level)} className="stroke-border" strokeWidth="1" />
              <text x={0} y={y(level) + 4} className="fill-muted-foreground text-[11px] tabular-nums">
                {formatAxisPrice(level)}
              </text>
            </g>
          ))}

          {/* Previous close */}
          {showPrevClose && (
            <line
              x1={GUTTER}
              x2={width}
              y1={y(previousClose)}
              y2={y(previousClose)}
              className="stroke-muted-foreground"
              strokeWidth="1"
              strokeDasharray="2 4"
            />
          )}

          <path d={area} fill={`url(#${gradientId})`} />
          <path d={line} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />

          {/* Time labels */}
          {tickIndexes.map((i, n) => (
            <text
              key={i}
              x={x(i)}
              y={HEIGHT - 6}
              textAnchor={n === 0 ? 'start' : n === 2 ? 'end' : 'middle'}
              className="fill-muted-foreground text-[11px]"
            >
              {formatPointTime(points[i].t, range)}
            </text>
          ))}

          {/* Crosshair, or the latest price when idle */}
          {hover !== null && (
            <line
              x1={x(active)}
              x2={x(active)}
              y1={PAD_TOP}
              y2={HEIGHT - PAD_BOTTOM}
              className="stroke-muted-foreground"
              strokeWidth="1"
            />
          )}
          <circle cx={x(active)} cy={y(points[active].price)} r="4" fill="currentColor" className="stroke-card" strokeWidth="2" />
        </svg>
      )}

      {showPrevClose && (
        <p className="mt-1 text-right text-xs text-muted-foreground">
          <span className="mr-1.5 inline-block w-4 border-t border-dashed border-muted-foreground align-middle" aria-hidden />
          Prev close <span className="tabular-nums">{formatPrice(previousClose)}</span>
        </p>
      )}
    </div>
  )
}
