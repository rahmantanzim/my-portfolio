/** Types for the job-fit checker (`src/features/jobfit`). */

export type TechCategory =
  | 'Languages'
  | 'Frontend'
  | 'Backend'
  | 'Databases'
  | 'Cloud & DevOps'
  | 'Testing'
  | 'AI & Data'
  | 'Mobile'
  | 'CMS & Tools'

/**
 * One technology the checker can recognise in a job posting.
 * Adding a technology is one entry in `src/data/techTerms.ts`.
 */
export interface TechTerm {
  /** Stable id, kebab-case. */
  id: string
  /** Display name. */
  name: string
  category: TechCategory
  /** Spellings matched in any letter case, e.g. "Postgres", "PostgreSQL". */
  match: string[]
  /**
   * Spellings matched only in this exact case, for words that are also plain
   * English (e.g. "Go", "React", "Express", "Spring").
   */
  matchExact?: string[]
  /** Other terms this one demonstrates, e.g. GitHub Actions → CI/CD. */
  implies?: string[]
}

/** Where a skill shows up in my work: a project, a job, or the skills list. */
export interface FitEvidence {
  kind: 'project' | 'experience' | 'toolkit'
  label: string
  /** Internal link to the evidence, when there is a page for it. */
  href?: string
}

/** One technology mentioned in the posting. */
export interface FitItem {
  term: TechTerm
  /** Empty when the posting asks for something I haven't used. */
  evidence: FitEvidence[]
}

/** A run of the posting's text, marked when it names a technology. */
export interface FitSegment {
  text: string
  termId?: string
  matched?: boolean
}

export interface FitResult {
  /** Technologies in the posting that I have used, in the order the posting mentions them. */
  matches: FitItem[]
  /** Technologies in the posting that I haven't used. */
  gaps: FitItem[]
  /** The posting split into plain and highlighted runs. */
  segments: FitSegment[]
}
