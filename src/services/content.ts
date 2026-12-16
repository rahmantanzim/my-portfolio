import { queryOptions } from '@tanstack/react-query'
import { devExperience as staticExperience, skillGroups as staticSkillGroups } from '@/data/experience'
import { projects as staticProjects } from '@/data/projects'
import type { Experience, Project, SkillGroup } from '@/types/content'
import { API_URL, ApiError, apiRequest } from './api'

/**
 * Content data access. Components never import from `src/data` directly;
 * they go through these queries so the source can switch to the backend
 * by setting VITE_API_URL — no component changes needed.
 */

const byOrder = (a: Project, b: Project) => a.order - b.order
const useStatic = !API_URL

async function fetchProjects(): Promise<Project[]> {
  if (useStatic) return [...staticProjects].sort(byOrder)
  const data = await apiRequest<Project[]>('/projects')
  return data.sort(byOrder)
}

async function fetchProject(slug: string): Promise<Project | null> {
  if (useStatic) return staticProjects.find((p) => p.slug === slug) ?? null
  try {
    return await apiRequest<Project>(`/projects/${encodeURIComponent(slug)}`)
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) return null
    throw err
  }
}

export const projectsQuery = queryOptions({
  queryKey: ['projects'],
  queryFn: fetchProjects,
  // Static content is available synchronously, so render it without a loading state.
  initialData: useStatic ? [...staticProjects].sort(byOrder) : undefined,
})

export const projectQuery = (slug: string) =>
  queryOptions({
    queryKey: ['projects', slug],
    queryFn: () => fetchProject(slug),
    initialData: useStatic ? (staticProjects.find((p) => p.slug === slug) ?? null) : undefined,
  })

async function fetchSkillGroups(): Promise<SkillGroup[]> {
  if (useStatic) return staticSkillGroups
  return apiRequest<SkillGroup[]>('/skills')
}

async function fetchExperience(): Promise<Experience[]> {
  if (useStatic) return staticExperience
  return apiRequest<Experience[]>('/experience')
}

/** Skills list, grouped as on the Skills section. */
export const skillGroupsQuery = queryOptions({
  queryKey: ['skills'],
  queryFn: fetchSkillGroups,
  initialData: useStatic ? staticSkillGroups : undefined,
})

/** Software development roles (not the other work experience). */
export const experienceQuery = queryOptions({
  queryKey: ['experience'],
  queryFn: fetchExperience,
  initialData: useStatic ? staticExperience : undefined,
})
