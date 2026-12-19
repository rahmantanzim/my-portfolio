import { cn } from '@/lib/utils'

/** Most dots shown; more uses than this still show as full. */
const MAX_DOTS = 3

interface SkillChipProps {
  name: string
  /** Projects and jobs that use this skill (the skills list itself doesn't count). */
  uses: number
  isSelected: boolean
  controls: string
  onSelect: () => void
}

/** One skill: its name plus dots for how many projects or jobs show it. */
export function SkillChip({ name, uses, isSelected, controls, onSelect }: SkillChipProps) {
  const filled = Math.min(uses, MAX_DOTS)

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-expanded={isSelected}
      aria-controls={controls}
      className={cn(
        'group/chip inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm transition-colors',
        isSelected
          ? 'border-primary/60 bg-primary/10 text-primary'
          : 'border-border/70 bg-surface/50 text-foreground/90 hover:border-primary/40 hover:text-primary',
      )}
    >
      {name}
      <span aria-hidden className="flex gap-0.5">
        {Array.from({ length: MAX_DOTS }, (_, i) => (
          <span
            key={i}
            className={cn(
              'size-1.5 rounded-full',
              i < filled ? 'bg-primary' : 'bg-border-strong',
              !isSelected && i < filled && 'opacity-80 group-hover/chip:opacity-100',
            )}
          />
        ))}
      </span>
      <span className="sr-only">
        {uses === 0 ? ', on my résumé' : `, used in ${uses} ${uses === 1 ? 'project or job' : 'projects or jobs'}`}
      </span>
    </button>
  )
}
