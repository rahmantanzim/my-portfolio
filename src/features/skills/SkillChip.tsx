import { cn } from '@/lib/utils'

interface SkillChipProps {
  name: string
  isSelected: boolean
  controls: string
  onSelect: () => void
}

/** One skill. Selecting it shows where I've used it, under its group. */
export function SkillChip({ name, isSelected, controls, onSelect }: SkillChipProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-expanded={isSelected}
      aria-controls={controls}
      className={cn(
        'rounded-lg border px-3 py-1.5 text-sm transition-colors',
        isSelected
          ? 'border-primary/60 bg-primary/10 text-primary'
          : 'border-border/70 bg-surface/50 text-foreground/90 hover:border-primary/40 hover:text-primary',
      )}
    >
      {name}
    </button>
  )
}
