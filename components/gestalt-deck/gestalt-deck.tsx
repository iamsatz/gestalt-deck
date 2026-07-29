'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { principles } from './data'
import { ChipNav } from './chip-nav'
import { PrincipleSection } from './principle-section'
import { TutorChat } from './tutor-chat'
import { Teardowns } from './teardowns'
import { useCourseProgress } from '@/lib/progress'

const LESSON_SLUGS = principles.map((p) => p.slug)

type Tab = 'learn' | 'teardowns'

export function GestaltDeck() {
  const { completed, toggle, markComplete, resetAll, done, total, percent } = useCourseProgress(
    'gestalt-deck',
    LESSON_SLUGS,
  )
  // Bumping this forces every PrincipleSection (and the GuidedSession inside
  // it) to remount, so "reset everything" also clears in-progress practice
  // and quiz state, not just the completed checkmarks.
  const [resetKey, setResetKey] = useState(0)
  const [tab, setTab] = useState<Tab>('learn')
  // When a Teardown verdict links to a principle, we switch to Learn and then
  // scroll — but the sections only exist once Learn is rendered, so defer the
  // scroll to an effect that fires after the tab flips.
  const [pendingScroll, setPendingScroll] = useState<string | null>(null)

  useEffect(() => {
    if (tab !== 'learn' || !pendingScroll) return
    const el = document.getElementById(pendingScroll)
    if (el) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    }
    setPendingScroll(null)
  }, [tab, pendingScroll])

  const openPrinciple = (slug: string) => {
    setTab('learn')
    setPendingScroll(slug)
  }

  const resetEverything = () => {
    if (!window.confirm('Reset all progress for this course? This clears every completed checkmark and any practice/quiz in progress.')) {
      return
    }
    resetAll()
    setResetKey((k) => k + 1)
  }

  return (
    <main className="gd min-h-screen">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        {/* hero */}
        <header>
          <Link
            href="/"
            className="gd-focus inline-flex min-h-11 items-center gap-1 py-2 text-[13px] font-semibold"
            style={{ color: 'var(--muted)' }}
          >
            ← All courses
          </Link>
          <p className="gd-eyebrow mt-6">Visual Foundation · Reference</p>
          <h1
            className="gd-display mt-4 text-6xl leading-[0.9] sm:text-8xl"
            style={{ color: 'var(--ink)' }}
          >
            The Gestalt Deck
          </h1>
          <p
            className="gd-display mt-3 text-2xl sm:text-3xl"
            style={{ color: 'var(--ochre)' }}
          >
            Nine ways your eye groups
          </p>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-[1.4fr_1fr] md:items-center">
            <div>
              <p
                className="max-w-xl text-pretty text-[17px] leading-relaxed"
                style={{ color: 'var(--muted)' }}
              >
                Before you read a single word on any screen, your eye has already
                decided what belongs together. It does this by asking nine questions —
                in order, in milliseconds, without you.
              </p>
              <p
                className="mt-4 max-w-xl text-pretty text-[17px] font-semibold leading-relaxed"
                style={{ color: 'var(--ink)' }}
              >
                Each card below is one question. Break it with the control, then put
                it back.
              </p>
            </div>
            <div
              className="overflow-hidden rounded-2xl border"
              style={{ borderColor: 'var(--line)' }}
            >
              <Image
                src="/gestalt-hero.png"
                alt="An editorial illustration of dots grouped by proximity, continuation and enclosure."
                width={640}
                height={640}
                priority
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* top-level tab switcher — Learn (the nine rules) vs Teardowns
              (real screens graded on them). Sits above "Your progress". */}
          <div
            role="tablist"
            aria-label="Course view"
            className="mt-8 inline-flex gap-1 rounded-full border p-1"
            style={{ borderColor: 'var(--line)' }}
          >
            {(['learn', 'teardowns'] as Tab[]).map((t) => {
              const on = tab === t
              return (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  id={`course-tab-${t}`}
                  aria-selected={on}
                  aria-controls={`course-panel-${t}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => setTab(t)}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                      e.preventDefault()
                      setTab(t === 'learn' ? 'teardowns' : 'learn')
                    }
                  }}
                  className="gd-focus rounded-full px-5 py-2 text-[13px] font-semibold transition-colors"
                  style={{
                    backgroundColor: on ? 'var(--ink)' : 'transparent',
                    color: on ? 'var(--paper)' : 'var(--muted)',
                  }}
                >
                  {t === 'learn' ? 'Learn' : 'Teardowns'}
                </button>
              )
            })}
          </div>

          {tab === 'learn' && (
            <>
              <div className="mt-6">
                <div className="flex items-center justify-between text-[13px] font-semibold" style={{ color: 'var(--muted)' }}>
                  <span>Your progress</span>
                  <span className="flex items-center gap-3">
                    <span style={{ color: 'var(--ochre)' }}>
                      {done} / {total} complete
                    </span>
                    <button
                      type="button"
                      onClick={resetEverything}
                      className="gd-focus inline-flex min-h-11 items-center px-1 text-[12px] font-semibold underline-offset-2 hover:underline"
                      style={{ color: 'var(--muted)' }}
                    >
                      Reset progress
                    </button>
                  </span>
                </div>
                <div
                  className="mt-2 h-1.5 w-full overflow-hidden rounded-full"
                  style={{ backgroundColor: 'var(--line)' }}
                >
                  <div
                    className="h-full rounded-full transition-[width]"
                    style={{ width: `${percent}%`, backgroundColor: 'var(--ochre)' }}
                  />
                </div>
              </div>

              <div className="mt-6 mb-4">
                <ChipNav principles={principles} completedSlugs={completed} />
              </div>
            </>
          )}
        </header>

        {tab === 'learn' ? (
          <div
            role="tabpanel"
            id="course-panel-learn"
            aria-labelledby="course-tab-learn"
          >
            {/* sections */}
            {principles.map((p) => (
              <PrincipleSection
                key={`${p.slug}-${resetKey}`}
                p={p}
                completed={completed.has(p.slug)}
                onToggleComplete={() => toggle(p.slug)}
                onComplete={() => markComplete(p.slug)}
              />
            ))}

            {/* tutor */}
            <section
              id="tutor"
              className="mt-4 scroll-mt-6 border-t pt-12"
              style={{ borderColor: 'var(--line)' }}
            >
              <p className="gd-eyebrow">Ask anything · Answered locally</p>
              <h2
                className="gd-display mt-3 text-4xl leading-tight sm:text-5xl"
                style={{ color: 'var(--ink)' }}
              >
                Still curious? Ask the tutor.
              </h2>
              <p
                className="mt-3 max-w-2xl text-pretty text-[16px] leading-relaxed"
                style={{ color: 'var(--muted)' }}
              >
                A tutor grounded in a curated Gestalt knowledge base — definitions, history,
                and design applications, all answered instantly on this device.
              </p>
              <div className="mt-6">
                <TutorChat />
              </div>
            </section>
          </div>
        ) : (
          <div
            role="tabpanel"
            id="course-panel-teardowns"
            aria-labelledby="course-tab-teardowns"
            className="mt-10"
          >
            <Teardowns onOpenPrinciple={openPrinciple} />
          </div>
        )}

        {/* colophon */}
        <footer
          className="mt-16 border-t pt-12"
          style={{ borderColor: 'var(--line)' }}
        >
          <p className="gd-eyebrow">Colophon</p>
          <p
            className="gd-display mt-3 max-w-2xl text-2xl leading-tight sm:text-3xl"
            style={{ color: 'var(--ink)' }}
          >
            The whole is other than the sum of its parts.
          </p>
          <p
            className="mt-4 max-w-2xl text-pretty text-[15px] leading-relaxed"
            style={{ color: 'var(--muted)' }}
          >
            “Gestalt” is German for shape or form. These nine principles describe how
            the mind organises separate marks into a single perceived whole — the
            grouping your eye performs before you&apos;ve consciously read a thing.
            Built as a reference, and a small tribute to anyone who taught you to
            really look.
          </p>
        </footer>
      </div>
    </main>
  )
}
