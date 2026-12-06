import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { DockWidget } from './widgets'

interface DockPanelProps {
  widget: DockWidget
  onClose: () => void
}

/** Popup for one dock widget. Shows a "coming soon" preview until its data source is wired up. */
export function DockPanel({ widget, onClose }: DockPanelProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const titleId = `dock-panel-${widget.id}`
  const Icon = widget.icon
  const Content = widget.content

  // Move focus into the panel so keyboard and screen-reader users land on it.
  useEffect(() => {
    headingRef.current?.focus()
  }, [widget.id])

  return (
    <div
      id="dock-panel"
      role="dialog"
      aria-labelledby={titleId}
      className={cn(
        'fixed inset-x-3 bottom-20 z-50 max-h-[calc(100dvh-10rem)] animate-fade-in overflow-y-auto overscroll-contain rounded-2xl border border-border-strong bg-card/95 p-5 shadow-2xl shadow-black/30 backdrop-blur-xl',
        'sm:inset-x-auto sm:top-1/2 sm:right-20 sm:bottom-auto sm:max-h-[calc(100dvh-6rem)] sm:-translate-y-1/2',
        widget.wide ? 'sm:w-[26rem]' : 'sm:w-80',
      )}
    >
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
          <Icon className="size-5" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <h2 ref={headingRef} id={titleId} tabIndex={-1} className="font-semibold outline-none">
            {widget.label}
          </h2>
          <p className="mt-0.5 text-sm text-muted-foreground">{widget.description}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={`Close ${widget.label}`}
          className="-mt-1 -mr-1 flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
        >
          <X className="size-4" aria-hidden />
        </button>
      </div>

      {Content ? (
        <Content />
      ) : (
        <>
          <ul className="mt-5 divide-y divide-border/70 rounded-xl border border-border/70">
            {widget.preview.map((row) => (
              <li key={row.title} className="flex items-center justify-between gap-4 px-4 py-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium">{row.title}</p>
                  <p className="text-xs text-pretty text-muted-foreground">{row.detail}</p>
                </div>
                {/* Placeholder bar where the live value will go. */}
                <span aria-hidden className="h-2.5 w-14 shrink-0 animate-pulse rounded-full bg-surface" />
              </li>
            ))}
          </ul>

          <p className="mt-4 font-accent text-xs text-muted-foreground">
            <span className="text-primary">●</span> Live data coming soon
          </p>
        </>
      )}
    </div>
  )
}
