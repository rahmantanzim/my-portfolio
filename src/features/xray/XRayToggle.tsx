import { ScanSearch } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useXRay } from './useXRay'

/** Small mono button that turns X-ray mode on and off. */
export function XRayToggle({ className }: { className?: string }) {
  const { isOn, toggle } = useXRay()

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={isOn}
      className={cn(
        'group inline-flex items-center gap-2 rounded-full border border-dashed px-3.5 py-1.5 font-accent text-xs transition-colors',
        isOn
          ? 'border-primary bg-primary/10 text-primary'
          : 'border-border-strong text-muted-foreground hover:border-primary hover:text-primary',
        className,
      )}
    >
      <ScanSearch className="size-3.5" aria-hidden />
      {isOn ? 'exit x-ray' : 'x-ray this page'}
    </button>
  )
}
