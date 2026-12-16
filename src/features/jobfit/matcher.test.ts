import { describe, expect, it } from 'vitest'
import { devExperience, skillGroups } from '@/data/experience'
import { projects } from '@/data/projects'
import { techTerms } from '@/data/techTerms'
import type { TechTerm } from '@/types/jobfit'
import { analysePosting, buildProfile, compileTerms, termIdFor } from './matcher'

const matcher = compileTerms(techTerms)
const profile = buildProfile(matcher, { skillGroups, projects, experience: devExperience })
const ids = (items: { term: TechTerm }[]) => items.map((i) => i.term.id)

describe('compileTerms', () => {
  it('rejects duplicate ids and unknown implied terms', () => {
    const term: TechTerm = { id: 'a', name: 'A', category: 'Languages', match: ['A'] }
    expect(() => compileTerms([term, term])).toThrow(/Duplicate/)
    expect(() => compileTerms([{ ...term, implies: ['missing'] }])).toThrow(/unknown term/)
  })
})

describe('the vocabulary covers my skills list', () => {
  // If this fails, a skill was added to skillGroups without a matching tech term.
  it.each(skillGroups.flatMap((g) => g.skills))('%s', (skill) => {
    expect(termIdFor(matcher, skill)).toBeDefined()
  })
})

describe('analysePosting', () => {
  const analyse = (text: string) => analysePosting(text, matcher, profile)

  it('matches whole words only', () => {
    expect(ids(analyse('JavaScript and PostgreSQL').matches)).toEqual(['javascript', 'postgresql'])
    expect(ids(analyse('We use MySQL').matches)).toEqual(['mysql'])
  })

  it('matches other spellings and any letter case', () => {
    expect(ids(analyse('postgres, NODEJS, tailwind').matches)).toEqual(['postgresql', 'nodejs', 'tailwind'])
  })

  it('ignores ordinary words that share a name with a technology', () => {
    expect(analyse('You react quickly, rest well and express ideas clearly.').matches).toEqual([])
    expect(analyse('You will go far.').gaps).toEqual([])
  })

  it('prefers the longer name when two overlap', () => {
    const result = analyse('Experience with React Native')
    expect(ids(result.gaps)).toEqual(['react-native'])
    expect(ids(result.matches)).toEqual([])
  })

  it('handles names with symbols', () => {
    expect(ids(analyse('C#, C++ and .NET').gaps)).toEqual(['csharp', 'cpp', 'dotnet'])
  })

  it('lists each technology once, in the order the posting names it', () => {
    expect(ids(analyse('Python, React, Python again, then Kubernetes').matches)).toEqual(['python', 'react'])
  })

  it('splits technologies I have used from ones I have not', () => {
    const result = analyse('FastAPI and Kubernetes')
    expect(ids(result.matches)).toEqual(['fastapi'])
    expect(ids(result.gaps)).toEqual(['kubernetes'])
  })

  it('backs each match with evidence, projects first', () => {
    const [react] = analyse('React').matches
    expect(react.evidence.length).toBeGreaterThan(0)
    expect(react.evidence[0].kind).toBe('project')
  })

  it('counts implied skills (GitHub Actions shows CI/CD)', () => {
    expect(ids(analyse('CI/CD pipelines').matches)).toEqual(['ci-cd'])
  })

  it('keeps the full text in its segments', () => {
    const text = 'Build REST APIs in Node.js with PostgreSQL.'
    const { segments } = analyse(text)
    expect(segments.map((s) => s.text).join('')).toBe(text)
    expect(segments.filter((s) => s.termId).map((s) => s.text)).toEqual(['REST APIs', 'Node.js', 'PostgreSQL'])
  })
})
