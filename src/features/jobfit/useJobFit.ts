import { useDeferredValue, useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { techTerms } from '@/data/techTerms'
import { experienceQuery, projectsQuery, skillGroupsQuery } from '@/services/content'
import { analysePosting, buildProfile, compileTerms } from './matcher'

// The vocabulary never changes at runtime, so its patterns are compiled once.
const matcher = compileTerms(techTerms)

/**
 * The fit result for a job posting. My skills come from the same content the
 * rest of the site shows, so the checker never drifts from it.
 */
export function useJobFit(posting: string) {
  const { data: skillGroups } = useQuery(skillGroupsQuery)
  const { data: projects } = useQuery(projectsQuery)
  const { data: experience } = useQuery(experienceQuery)

  const profile = useMemo(
    () =>
      skillGroups && projects && experience ? buildProfile(matcher, { skillGroups, projects, experience }) : null,
    [skillGroups, projects, experience],
  )

  // Typing stays smooth on long postings: React analyses the latest text when it has time.
  const deferred = useDeferredValue(posting)
  const result = useMemo(
    () => (profile && deferred.trim() ? analysePosting(deferred, matcher, profile) : null),
    [deferred, profile],
  )

  return { result, isReady: profile !== null, isStale: deferred !== posting }
}
