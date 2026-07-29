'use client'

import type { Principle } from './data'

export function ChipNav({
  principles,
  completedSlugs,
}: {
  principles: Principle[]
  completedSlugs?: Set<string>
}) {
  const go = (slug: string) => {
    const el = document.getElementById(slug)
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <nav aria-label="Jump to a principle" className="flex flex-wrap gap-2">
        {principles.map((p) => {
          const done = completedSlugs?.has(p.slug)
          return (
            <button
              key={p.slug}
              type="button"
              onClick={() => go(p.slug)}
              className="gd-focus group inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[13px] font-medium transition-colors"
              style={{
                borderColor: done ? 'var(--good)' : 'var(--line)',
                backgroundColor: 'var(--paper)',
                color: 'var(--ink)',
              }}
            >
              <span className="gd-display text-[13px]" style={{ color: 'var(--ochre)' }}>
                {p.n}
              </span>
              {p.short}
              {done && (
                <span aria-hidden style={{ color: 'var(--good)' }}>
                  ✓
                </span>
              )}
            </button>
          )
        })}
      </nav>
      <button
        type="button"
        onClick={() => go('tutor')}
        className="gd-focus inline-flex items-center gap-2 rounded-full border border-dashed px-3 py-1.5 text-[13px] font-medium transition-colors"
        style={{ borderColor: 'var(--line)', backgroundColor: 'transparent', color: 'var(--muted)' }}
      >
        <span aria-hidden>💬</span>
        Ask the tutor
      </button>
    </div>
  )
}
