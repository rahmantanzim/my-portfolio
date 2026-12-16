import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { LayoutGrid, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { DockPanel } from './DockPanel'
import { dockWidgets } from './widgets'

/**
 * Column of widget icons fixed to the right edge. Each icon opens a small popup.
 * On phones the icons fold into one button in the bottom-right corner.
 */
export function Dock() {
  const { pathname } = useLocation()
  const [activeId, setActiveId] = useState<string | null>(null)
  const [isExpanded, setIsExpanded] = useState(false) // phones only
  const rootRef = useRef<HTMLDivElement>(null)
  const lastButtonRef = useRef<HTMLButtonElement | null>(null)

  const active = dockWidgets.find((w) => w.id === activeId) ?? null

  const close = () => {
    setActiveId(null)
    lastButtonRef.current?.focus()
  }

  // Close on page change.
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setActiveId(null)
    setIsExpanded(false)
  }

  // Close on Escape and on a click outside the dock and its panel.
  useEffect(() => {
    if (!activeId && !isExpanded) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setActiveId(null)
      setIsExpanded(false)
      lastButtonRef.current?.focus()
    }
    const onPointer = (e: PointerEvent) => {
      if (rootRef.current?.contains(e.target as Node)) return
      setActiveId(null)
      setIsExpanded(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointer)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPointer)
    }
  }, [activeId, isExpanded])

  return (
    <div ref={rootRef}>
      <nav
        aria-label="Widgets"
        data-xray="Dock"
        className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2"
      >
        <ul
          className={cn(
            'glass-strong flex flex-col gap-1 rounded-full p-1.5 shadow-xl shadow-black/20',
            // Phones: hidden until the launcher is tapped. Larger screens: always shown.
            // Phones also hide the icons while a panel is open, so the panel has the room.
            isExpanded && !activeId ? 'flex animate-fade-in' : 'hidden sm:flex',
          )}
        >
          {dockWidgets.map((widget) => {
            const Icon = widget.icon
            const isActive = widget.id === activeId
            return (
              <li key={widget.id} className="group relative">
                <button
                  type="button"
                  onClick={(e) => {
                    lastButtonRef.current = e.currentTarget
                    setActiveId(isActive ? null : widget.id)
                  }}
                  aria-label={widget.label}
                  aria-expanded={isActive}
                  aria-controls={isActive ? 'dock-panel' : undefined}
                  className={cn(
                    'flex size-11 items-center justify-center rounded-full transition-colors',
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-surface hover:text-primary',
                  )}
                >
                  <Icon className="size-5" aria-hidden />
                </button>
                {/* Tooltip on hover and keyboard focus (larger screens). */}
                <span
                  aria-hidden
                  className={cn(
                    'pointer-events-none absolute top-1/2 right-full mr-3 hidden -translate-y-1/2 rounded-md bg-foreground px-2 py-1 text-xs font-medium whitespace-nowrap text-background opacity-0 transition-opacity sm:block',
                    !isActive && 'group-hover:opacity-100 group-has-[:focus-visible]:opacity-100',
                  )}
                >
                  {widget.label}
                </span>
              </li>
            )
          })}
        </ul>

        {/* Phones: one launcher button that shows the icons. */}
        <button
          type="button"
          onClick={() => {
            if (activeId) {
              setActiveId(null) // back to the icons
              return
            }
            setIsExpanded((open) => !open)
          }}
          aria-expanded={isExpanded}
          aria-label={isExpanded ? 'Hide widgets' : 'Show widgets'}
          className="glass-strong flex size-12 items-center justify-center rounded-full text-primary shadow-xl shadow-black/20 sm:hidden"
        >
          {isExpanded ? <X className="size-5" aria-hidden /> : <LayoutGrid className="size-5" aria-hidden />}
        </button>
      </nav>

      {active && <DockPanel widget={active} onClose={close} />}
    </div>
  )
}
