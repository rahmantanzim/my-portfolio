import { useId, useState } from 'react'
import { Lock } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { sampleJobPosting } from '@/data/jobFit'
import { cn } from '@/lib/utils'
import { FitResults } from './FitResults'
import { HighlightedPosting } from './HighlightedPosting'
import { useJobFit } from './useJobFit'

type View = 'edit' | 'highlights'

/** "Check the fit": paste a job posting, see which of its technologies I've used. */
export function JobFit() {
  const [posting, setPosting] = useState('')
  const [view, setView] = useState<View>('edit')
  const { result, isStale } = useJobFit(posting)
  const inputId = useId()

  const hasText = posting.trim().length > 0
  const total = result ? result.matches.length + result.gaps.length : 0

  const load = (text: string) => {
    setPosting(text)
    setView(text ? 'highlights' : 'edit')
  }

  return (
    <section id="fit" data-xray="JobFit" tabIndex={-1} aria-labelledby="fit-title" className="section">
      <div aria-hidden className="ambient top-10 -right-40" />
      <div className="container-page">
        <SectionHeader
          id="fit-title"
          eyebrow="For hiring managers"
          title="Check the"
          accent="fit"
          description="Paste a job posting to see which of its technologies I’ve used, with the projects to back each one. The gaps are listed too."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {/* The posting */}
          <Reveal className="glass flex flex-col self-start rounded-2xl p-5 md:p-6 lg:sticky lg:top-24">
            <div className="flex items-center justify-between gap-3">
              <label htmlFor={inputId} className="text-sm font-semibold">
                Job posting
              </label>
              {hasText && (
                <div role="group" aria-label="Posting view" className="flex rounded-full bg-surface p-1 text-xs">
                  {(['edit', 'highlights'] as const).map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setView(v)}
                      aria-pressed={view === v}
                      className={cn(
                        'rounded-full px-3 py-1 font-medium capitalize transition-colors',
                        view === v ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground',
                      )}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-4 h-80 rounded-xl border border-border bg-background/60 focus-within:border-primary/60">
              {view === 'highlights' && result ? (
                <HighlightedPosting segments={result.segments} className="size-full p-4" />
              ) : (
                <textarea
                  id={inputId}
                  value={posting}
                  onChange={(e) => setPosting(e.target.value)}
                  placeholder="Paste the job description here…"
                  spellCheck={false}
                  className="size-full resize-none bg-transparent p-4 text-sm leading-relaxed placeholder:text-muted-foreground/70 focus:outline-none"
                />
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3">
              <button
                type="button"
                onClick={() => load(sampleJobPosting)}
                className="rounded-full border border-border-strong px-4 py-2 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
              >
                Try an example
              </button>
              {hasText && (
                <button
                  type="button"
                  onClick={() => load('')}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Clear
                </button>
              )}
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground sm:ml-auto">
                <Lock className="size-3.5" aria-hidden />
                Checked in your browser. Nothing is sent or saved.
              </p>
            </div>
          </Reveal>

          {/* The result */}
          <Reveal delay={80} className={cn('glass rounded-2xl p-5 transition-opacity md:p-6', isStale && 'opacity-70')}>
            <FitResults result={result} />
          </Reveal>
        </div>

        {/* One short announcement for screen readers, instead of reading the whole result on every keystroke. */}
        <p aria-live="polite" className="sr-only">
          {result && total > 0 ? `${result.matches.length} of ${total} technologies in this posting are ones I’ve worked with.` : ''}
        </p>
      </div>
    </section>
  )
}
