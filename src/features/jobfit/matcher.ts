import type { Experience, Project, SkillGroup } from '@/types/content'
import type { FitEvidence, FitItem, FitResult, FitSegment, TechTerm } from '@/types/jobfit'

/*
 * The job-fit engine. Pure functions, no React: easy to test and to move to
 * the backend later if needed.
 *
 *   compileTerms(techTerms)                → Matcher   (once)
 *   buildProfile(matcher, my content)      → Profile   (once per content change)
 *   analysePosting(text, matcher, profile) → FitResult (per keystroke, deferred)
 */

interface Pattern {
  termId: string
  regex: RegExp
}

export interface Matcher {
  terms: Map<string, TechTerm>
  patterns: Pattern[]
  /** Lower-cased spelling → term id, for mapping my own skill and tag names. */
  byName: Map<string, string>
}

/** Term id → where I've used it. */
export type Profile = Map<string, FitEvidence[]>

const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/**
 * A pattern for one spelling. It only matches whole words: "Java" doesn't match
 * inside "JavaScript", and "SQL" doesn't match inside "PostgreSQL". Spaces in a
 * spelling match any run of whitespace.
 */
function wordPattern(spelling: string, caseSensitive: boolean): RegExp {
  const body = escapeRegex(spelling).replace(/\s+/g, '\\s+')
  return new RegExp(`(?<![\\p{L}\\p{N}])${body}(?![\\p{L}\\p{N}+#])`, caseSensitive ? 'gu' : 'giu')
}

export function compileTerms(terms: TechTerm[]): Matcher {
  const byId = new Map<string, TechTerm>()
  const byName = new Map<string, string>()
  const patterns: Pattern[] = []

  for (const term of terms) {
    if (byId.has(term.id)) throw new Error(`Duplicate tech term id: ${term.id}`)
    byId.set(term.id, term)
    for (const spelling of [term.name, ...term.match, ...(term.matchExact ?? [])]) {
      byName.set(spelling.toLowerCase(), term.id)
    }
    for (const spelling of term.match) patterns.push({ termId: term.id, regex: wordPattern(spelling, false) })
    for (const spelling of term.matchExact ?? []) patterns.push({ termId: term.id, regex: wordPattern(spelling, true) })
  }

  for (const term of terms) {
    for (const id of term.implies ?? []) {
      if (!byId.has(id)) throw new Error(`Tech term "${term.id}" implies unknown term "${id}"`)
    }
  }

  return { terms: byId, patterns, byName }
}

/** The term a skill or tag name refers to, if the checker knows it. */
export function termIdFor(matcher: Matcher, name: string): string | undefined {
  return matcher.byName.get(name.trim().toLowerCase())
}

interface ProfileSources {
  skillGroups: SkillGroup[]
  projects: Project[]
  experience: Experience[]
}

/**
 * What I can show for each technology, built from content the site already has:
 * project tags, experience tags and the skills list. Nothing is listed twice.
 */
export function buildProfile(matcher: Matcher, { skillGroups, projects, experience }: ProfileSources): Profile {
  const profile: Profile = new Map()

  const add = (name: string, evidence: FitEvidence) => {
    const id = termIdFor(matcher, name)
    if (!id) return
    // A technology also counts for what it implies (GitHub Actions → CI/CD).
    for (const termId of [id, ...(matcher.terms.get(id)?.implies ?? [])]) {
      const list = profile.get(termId) ?? []
      if (!list.some((e) => e.kind === evidence.kind && e.label === evidence.label)) list.push(evidence)
      profile.set(termId, list)
    }
  }

  for (const project of projects) {
    const evidence: FitEvidence = {
      kind: 'project',
      label: project.title,
      href: project.caseStudy ? `/projects/${project.slug}` : '/projects',
    }
    project.tags.forEach((tag) => add(tag, evidence))
  }

  for (const job of experience) {
    const evidence: FitEvidence = { kind: 'experience', label: `${job.role}, ${job.organization}`, href: '/#experience' }
    job.tags.forEach((tag) => add(tag, evidence))
  }

  for (const group of skillGroups) {
    for (const skill of group.skills) {
      const id = termIdFor(matcher, skill)
      // The skills list is evidence only when no project or job already shows the skill.
      if (id && !profile.has(id)) add(skill, { kind: 'toolkit', label: `${group.label} skills`, href: '/#skills' })
    }
  }

  return profile
}

interface Hit {
  start: number
  end: number
  termId: string
}

/** Every technology named in the text. Overlaps go to the longer name ("React Native" over "React"). */
function findHits(text: string, matcher: Matcher): Hit[] {
  const hits: Hit[] = []
  for (const { termId, regex } of matcher.patterns) {
    regex.lastIndex = 0
    for (const m of text.matchAll(regex)) hits.push({ start: m.index, end: m.index + m[0].length, termId })
  }

  hits.sort((a, b) => b.end - b.start - (a.end - a.start) || a.start - b.start)
  const kept: Hit[] = []
  for (const hit of hits) {
    if (!kept.some((k) => hit.start < k.end && k.start < hit.end)) kept.push(hit)
  }
  return kept.sort((a, b) => a.start - b.start)
}

export function analysePosting(text: string, matcher: Matcher, profile: Profile): FitResult {
  const hits = findHits(text, matcher)

  const matches: FitItem[] = []
  const gaps: FitItem[] = []
  const seen = new Set<string>()
  for (const { termId } of hits) {
    if (seen.has(termId)) continue
    seen.add(termId)
    const term = matcher.terms.get(termId)
    if (!term) continue
    const evidence = profile.get(termId) ?? []
    ;(evidence.length > 0 ? matches : gaps).push({ term, evidence })
  }

  const segments: FitSegment[] = []
  let cursor = 0
  for (const hit of hits) {
    if (hit.start > cursor) segments.push({ text: text.slice(cursor, hit.start) })
    segments.push({ text: text.slice(hit.start, hit.end), termId: hit.termId, matched: profile.has(hit.termId) })
    cursor = hit.end
  }
  if (cursor < text.length) segments.push({ text: text.slice(cursor) })

  return { matches, gaps, segments }
}
