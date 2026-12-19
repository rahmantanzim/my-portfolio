import { useState } from 'react'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { useSkillProfile } from '@/features/jobfit/useSkillProfile'
import { SkillGroupCard } from './SkillGroupCard'

/**
 * Skills drawn as a full-stack app: layers from what users see down to how it
 * ships, joined by a line a request travels along, with testing, AI and CMS
 * beside them. Picking a skill shows where I've used it.
 */
export function Skills() {
  const { matcher, profile, skillGroups = [] } = useSkillProfile()
  const [selected, setSelected] = useState<string | null>(null)

  const layers = skillGroups.filter((g) => g.placement === 'layer')
  const rails = skillGroups.filter((g) => g.placement === 'rail')
  const cardProps = { matcher, profile, selected, onSelect: setSelected }

  return (
    <section id="skills" data-xray="Skills" tabIndex={-1} aria-labelledby="skills-title" className="section">
      <div aria-hidden className="ambient bottom-0 -left-40" />
      <div className="container-page">
        <SectionHeader
          id="skills-title"
          eyebrow="Full stack"
          title="From pixels to"
          accent="Postgres"
          description="Every layer I work in. Pick a skill to see where I’ve used it; the dots show how many projects or jobs."
        />

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-8">
          {/* The stack */}
          <div className="relative pl-7 md:pl-9">
            <div aria-hidden className="stack-line">
              <span className="stack-pulse" />
            </div>
            <ol className="space-y-4">
              {layers.map((group, i) => (
                <Reveal as="li" key={group.label} delay={i * 70}>
                  <SkillGroupCard group={group} index={i} {...cardProps} />
                </Reveal>
              ))}
            </ol>
          </div>

          {/* Beside every layer */}
          <div>
            <p className="eyebrow mb-4">Across every layer</p>
            <ul className="space-y-4">
              {rails.map((group, i) => (
                <Reveal as="li" key={group.label} delay={i * 70}>
                  <SkillGroupCard group={group} {...cardProps} />
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
