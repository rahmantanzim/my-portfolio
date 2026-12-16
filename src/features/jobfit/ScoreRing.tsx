/** Round progress ring: how many of the posting's technologies I've used. */
export function ScoreRing({ matched, total }: { matched: number; total: number }) {
  const radius = 34
  const circumference = 2 * Math.PI * radius
  const share = total === 0 ? 0 : matched / total

  return (
    <div className="relative size-24 shrink-0">
      <svg viewBox="0 0 80 80" className="size-full -rotate-90" aria-hidden>
        <circle cx="40" cy="40" r={radius} fill="none" strokeWidth="6" className="stroke-surface" />
        <circle
          cx="40"
          cy="40"
          r={radius}
          fill="none"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - share)}
          className="stroke-primary transition-[stroke-dashoffset] duration-700 ease-out motion-reduce:transition-none"
        />
      </svg>
      <p className="absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span className="text-2xl font-semibold tabular-nums">
          {matched}
          <span className="text-base font-normal text-muted-foreground">/{total}</span>
        </span>
      </p>
    </div>
  )
}
