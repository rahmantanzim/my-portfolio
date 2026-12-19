import { useDeferredValue, useMemo } from 'react'
import { analysePosting } from './matcher'
import { useSkillProfile } from './useSkillProfile'

/**
 * The fit result for a job posting. My skills come from the same content the
 * rest of the site shows, so the checker never drifts from it.
 */
export function useJobFit(posting: string) {
  const { matcher, profile } = useSkillProfile()

  // Typing stays smooth on long postings: React analyses the latest text when it has time.
  const deferred = useDeferredValue(posting)
  const result = useMemo(
    () => (profile && deferred.trim() ? analysePosting(deferred, matcher, profile) : null),
    [deferred, matcher, profile],
  )

  return { result, isReady: profile !== null, isStale: deferred !== posting }
}
