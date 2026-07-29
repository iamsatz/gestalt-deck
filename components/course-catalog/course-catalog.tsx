'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { CourseMeta } from '@/lib/courses'
import { readCourseProgress } from '@/lib/progress'

type ProgressMap = Record<string, { done: number; total: number; percent: number }>

export function CourseCatalog({ courses }: { courses: CourseMeta[] }) {
  const [progress, setProgress] = useState<ProgressMap>({})

  useEffect(() => {
    const next: ProgressMap = {}
    for (const c of courses) {
      next[c.slug] = readCourseProgress(c.slug, c.lessonSlugs)
    }
    setProgress(next)
  }, [courses])

  return (
    <main className="gd min-h-screen">
      <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
        <header>
          <p className="gd-eyebrow">Course platform</p>
          <h1
            className="gd-display mt-4 text-6xl leading-[0.9] sm:text-7xl"
            style={{ color: 'var(--ink)' }}
          >
            Courses
          </h1>
          <p
            className="mt-4 max-w-xl text-pretty text-[17px] leading-relaxed"
            style={{ color: 'var(--muted)' }}
          >
            Pick a course to start. Your progress is saved on this device.
          </p>
        </header>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {courses.map((c) => {
            const p = progress[c.slug]
            const started = !!p && p.done > 0
            return (
              <Link
                key={c.slug}
                href={`/courses/${c.slug}`}
                className="gd-focus group flex flex-col overflow-hidden rounded-2xl border transition-colors"
                style={{ borderColor: 'var(--line)', backgroundColor: 'var(--paper)' }}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden" style={{ background: 'var(--wash-2)' }}>
                  <Image
                    src={c.cover}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 400px, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="gd-eyebrow">{c.tagline}</p>
                  <h2 className="gd-display mt-2 text-2xl" style={{ color: 'var(--ink)' }}>
                    {c.title}
                  </h2>
                  <p
                    className="mt-2 flex-1 text-pretty text-[14px] leading-relaxed"
                    style={{ color: 'var(--muted)' }}
                  >
                    {c.description}
                  </p>

                  <div className="mt-4">
                    {p && (
                      <div
                        className="h-1.5 w-full overflow-hidden rounded-full"
                        style={{ backgroundColor: 'var(--line)' }}
                      >
                        <div
                          className="h-full rounded-full transition-[width]"
                          style={{ width: `${p.percent}%`, backgroundColor: 'var(--ochre)' }}
                        />
                      </div>
                    )}
                    <p className="mt-2 text-[13px] font-semibold" style={{ color: 'var(--ochre)' }}>
                      {started ? `Continue · ${p.percent}%` : 'Start'}
                    </p>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </main>
  )
}
