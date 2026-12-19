import { useId } from 'react'
import { cn } from '@/lib/utils'
import { termIdFor, type Matcher, type Profile } from '@/features/jobfit/matcher'
import type { SkillGroup } from '@/types/content'
import { SkillChip } from './SkillChip'
import { SkillProof } from './SkillProof'

interface SkillGroupCardProps {
  group: SkillGroup
  /** Position in the stack ("01"); rails have none. */
  index?: number
  matcher: Matcher
  profile: Profile | null
  selected: string | null
  onSelect: (skill: string | null) => void
}

/** One layer of the stack (or a rail beside it): its skills, and the proof for the selected one. */
export function SkillGroupCard({ group, index, matcher, profile, selected, onSelect }: SkillGroupCardProps) {
  const proofId = useId()
  const isLayer = group.placement === 'layer'
  const evidenceFor = (skill: string) => {
    const id = termIdFor(matcher, skill)
    return (id && profile?.get(id)) || []
  }
  const selectedHere = selected && group.skills.includes(selected) ? selected : null

  return (
    <div className={cn('glass card-hover relative rounded-2xl', isLayer ? 'p-5 md:p-6' : 'p-5')}>
      {/* Node on the stack line */}
      {isLayer && (
        <span
          aria-hidden
          className="absolute top-7 -left-[1.6rem] size-3 rounded-full border-2 border-primary bg-background md:-left-[2.1rem]"
        />
      )}

      <div className="flex items-baseline gap-3">
        {index !== undefined && (
          <span aria-hidden className="text-xs font-medium text-muted-foreground tabular-nums">
            {String(index + 1).padStart(2, '0')}
          </span>
        )}
        <h3 className={cn('font-semibold', isLayer ? 'text-lg' : 'text-base')}>{group.summary}</h3>
        <span className="eyebrow ml-auto text-[0.65rem]">{group.label}</span>
      </div>

      <ul className="mt-4 flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <li key={skill}>
            <SkillChip
              name={skill}
              uses={evidenceFor(skill).filter((e) => e.kind !== 'toolkit').length}
              isSelected={skill === selectedHere}
              controls={proofId}
              onSelect={() => onSelect(skill === selected ? null : skill)}
            />
          </li>
        ))}
      </ul>

      <div id={proofId} aria-live="polite">
        {selectedHere && (
          <div className="mt-5 border-t border-border/70 pt-4">
            <SkillProof name={selectedHere} evidence={evidenceFor(selectedHere)} />
          </div>
        )}
      </div>
    </div>
  )
}
