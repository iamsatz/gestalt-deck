'use client'

import Image from 'next/image'
import Link from 'next/link'
import { principles } from './data'
import { ChipNav } from './chip-nav'
import { PrincipleSection } from './principle-section'
import { TutorChat } from './tutor-chat'
import { useCourseProgress } from '@/lib/progress'

const LESSON_SLUGS = principles.map((p) => p.slug)

export function GestaltDeck() {
  const { completed, toggle, markComplete, done, total, percent } = useCourseProgress(
    'gestalt-deck',
    LESSON_SLUGS,
  )

  return (
    <main className="gd min-h-screen">
      <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
        {/* hero */}
        <header>
          <Link
            href="/"
            className="gd-focus inline-flex items-center gap-1 text-[13px] font-semibold"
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

          <div className="mt-8">
            <div className="flex items-center justify-between text-[13px] font-semibold" style={{ color: 'var(--muted)' }}>
              <span>Your progress</span>
              <span style={{ color: 'var(--ochre)' }}>
                {done} / {total} complete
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

          <div className="mt-6">
            <ChipNav principles={principles} completedSlugs={completed} />
          </div>
        </header>

        {/* sections */}
        {principles.map((p) => (
          <PrincipleSection
            key={p.slug}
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
