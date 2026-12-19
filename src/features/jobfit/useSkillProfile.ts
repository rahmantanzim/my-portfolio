import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { techTerms } from '@/data/techTerms'
import { experienceQuery, projectsQuery, skillGroupsQuery } from '@/services/content'
import { buildProfile, compileTerms } from './matcher'

// The vocabulary never changes at runtime, so its patterns are compiled once.
export const matcher = compileTerms(techTerms)

/**
 * Where I've used each technology, built from the site's own content.
 * Shared by the job-fit checker and the Skills section.
 */
export function useSkillProfile() {
  const { data: skillGroups } = useQuery(skillGroupsQuery)
  const { data: projects } = useQuery(projectsQuery)
  const { data: experience } = useQuery(experienceQuery)

  const profile = useMemo(
    () =>
      skillGroups && projects && experience ? buildProfile(matcher, { skillGroups, projects, experience }) : null,
    [skillGroups, projects, experience],
  )

  return { matcher, profile, skillGroups }
}
