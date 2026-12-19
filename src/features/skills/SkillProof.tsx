import { Link } from 'react-router-dom'
import type { FitEvidence } from '@/types/jobfit'

/** Where a skill was used, shown under its group when the skill is selected. */
export function SkillProof({ name, evidence }: { name: string; evidence: FitEvidence[] }) {
  const work = evidence.filter((e) => e.kind !== 'toolkit')

  return (
    <p className="animate-fade-in text-sm leading-relaxed">
      <span className="font-semibold text-foreground">{name}</span>
      <span className="text-muted-foreground">
        {work.length === 0 ? (
          <> is on my résumé. No project on this site shows it yet.</>
        ) : (
          <>
            {' '}
            — used in{' '}
            {work.map((e, i) => (
              <span key={e.label}>
                {i > 0 && (i === work.length - 1 ? ' and ' : ', ')}
                {e.href ? (
                  <Link to={e.href} className="text-foreground underline decoration-primary/40 underline-offset-2 hover:text-primary">
                    {e.label}
                  </Link>
                ) : (
                  e.label
                )}
              </span>
            ))}
            .
          </>
        )}
      </span>
    </p>
  )
}
