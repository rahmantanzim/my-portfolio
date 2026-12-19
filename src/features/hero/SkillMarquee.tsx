import { skillGroups } from '@/data/experience'

// The headline stack, in the order a recruiter scans for it.
const featured = ['TypeScript', 'React', 'Next.js', 'Node.js', 'Python', 'FastAPI', 'PostgreSQL', 'MongoDB', 'Docker', 'Tailwind CSS', 'Laravel', 'Vitest']
const skills = featured.filter((s) => skillGroups.some((g) => g.skills.includes(s)))

/**
 * Endless strip of core skills as plain words (the Skills section has the detail).
 * Pauses on hover, static for reduced motion.
 */
export function SkillMarquee() {
  return (
    <div className="marquee-mask group overflow-hidden py-2">
      {/* Two copies so the loop is seamless; the second is hidden from screen readers. */}
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex" aria-label={copy === 0 ? 'Core skills' : undefined}>
            {skills.map((skill) => (
              <li
                key={skill}
                className="flex items-center text-lg font-medium whitespace-nowrap text-muted-foreground/80 transition-colors after:mx-6 after:text-primary/50 after:content-['·'] hover:text-foreground md:text-xl"
              >
                {skill}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
