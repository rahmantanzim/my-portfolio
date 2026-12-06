import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Code2, X } from 'lucide-react'
import { site } from '@/config/site'
import { useXRay } from './useXRay'

interface Box {
  key: number
  name: string
  props: string | null
  top: number
  left: number
  width: number
  height: number
  fixed: boolean
}

/** Every element tagged with data-xray, measured like the browser's dev tools do. */
function measure(): Box[] {
  const boxes: Box[] = []
  document.querySelectorAll<HTMLElement>('[data-xray]').forEach((el, key) => {
    const rect = el.getBoundingClientRect()
    if (rect.width < 1 || rect.height < 1) return
    const fixed = getComputedStyle(el).position === 'fixed'
    boxes.push({
      key,
      name: el.dataset.xray ?? '',
      props: el.dataset.xrayProps ?? null,
      top: rect.top + (fixed ? 0 : window.scrollY),
      left: rect.left + (fixed ? 0 : window.scrollX),
      width: rect.width,
      height: rect.height,
      fixed,
    })
  })
  return boxes
}

// Height of the fixed navbar: labels of boxes that start under it are nudged down so they stay visible.
const NAVBAR_HEIGHT = 80

function Outline({ box }: { box: Box }) {
  // Fixed boxes at the very top (the navbar) get their label on the bottom edge instead.
  const labelTop = box.fixed ? (box.top < 9 ? box.height - 9 : undefined) : Math.max(-9, NAVBAR_HEIGHT - box.top)

  return (
    <div
      className="xray-box"
      style={{
        position: box.fixed ? 'fixed' : 'absolute',
        top: box.top,
        left: box.left,
        width: box.width,
        height: box.height,
      }}
    >
      <span className="xray-label" style={{ top: labelTop }}>
        &lt;{box.name}
        {box.props && <span className="opacity-75"> {box.props}</span>} /&gt;
      </span>
      <span className="xray-size">
        {Math.round(box.width)} × {Math.round(box.height)}
      </span>
    </div>
  )
}

/** Dev-tools style outlines over the page, plus a small panel. Rendered only while X-ray mode is on. */
export function XRayOverlay() {
  const { isOn, close } = useXRay()
  const [boxes, setBoxes] = useState<Box[]>([])
  const [pageHeight, setPageHeight] = useState(0)

  useEffect(() => {
    if (!isOn) return

    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        setBoxes(measure())
        setPageHeight(document.documentElement.scrollHeight)
      })
    }

    // Scroll-in animations move elements, so re-measure on scroll as well as on resize.
    const resizeObserver = new ResizeObserver(update)
    resizeObserver.observe(document.body)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    update()

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      window.removeEventListener('keydown', onKey)
    }
  }, [isOn, close])

  if (!isOn) return null

  const sourceUrl = site.sourceUrl

  return createPortal(
    <>
      <div aria-hidden className="xray-layer" style={{ height: pageHeight }}>
        {boxes
          .filter((b) => !b.fixed)
          .map((box) => (
            <Outline key={box.key} box={box} />
          ))}
      </div>
      <div aria-hidden className="pointer-events-none fixed inset-0 z-[61]">
        {boxes
          .filter((b) => b.fixed)
          .map((box) => (
            <Outline key={box.key} box={box} />
          ))}
      </div>

      <div
        role="status"
        className="glass-strong fixed inset-x-4 bottom-4 z-[62] mx-auto flex max-w-xl animate-fade-in items-center gap-3 rounded-2xl px-4 py-3 text-sm sm:px-5"
      >
        <span className="relative flex size-2 shrink-0" aria-hidden>
          <span className="pulse-dot absolute inline-flex size-full rounded-full bg-primary" />
          <span className="relative inline-flex size-2 rounded-full bg-primary" />
        </span>
        <p className="min-w-0 flex-1 leading-snug">
          <span className="font-medium">X-ray on.</span>{' '}
          <span className="text-muted-foreground">
            {boxes.length} components<span className="hidden sm:inline"> · React 19, TypeScript, Tailwind CSS v4</span>
          </span>
        </p>
        <a
          href={sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-1 font-medium text-primary hover:bg-surface"
        >
          <Code2 className="size-4" aria-hidden />
          <span className="hidden sm:inline">Source</span>
          <span className="sr-only sm:hidden">View the source code on GitHub</span>
        </a>
        <button
          type="button"
          onClick={close}
          aria-label="Exit X-ray mode"
          className="flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-surface hover:text-foreground"
        >
          <X className="size-4" aria-hidden />
        </button>
      </div>
    </>,
    document.body,
  )
}
