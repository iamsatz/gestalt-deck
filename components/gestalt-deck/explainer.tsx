'use client'

import { useState } from 'react'
import type { Principle } from './data'
import { ELI10_POINTS } from './eli10-points'

const TABS = [
  { key: 'definition', label: 'Definition' },
  { key: 'story', label: 'Story' },
  { key: 'real', label: 'Real life' },
  { key: 'ui', label: 'In UI design' },
] as const

type TabKey = (typeof TABS)[number]['key']

export function Explainer({ eli10, slug }: { eli10: Principle['eli10']; slug: string }) {
  const [active, setActive] = useState<TabKey>('definition')
  const points = ELI10_POINTS[slug]?.[active] ?? []

  return (
    <div
      className="rounded-xl border p-5"
      style={{ borderColor: 'var(--line)', backgroundColor: 'var(--paper)' }}
    >
      <p className="gd-eyebrow">Learn it four ways — like you&apos;re ten</p>
      <div role="tablist" aria-label="Explainer modes" className="mt-3 flex flex-wrap gap-2">
        {TABS.map((t) => {
          const on = t.key === active
          return (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setActive(t.key)}
              className="gd-focus rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors"
              style={{
                borderColor: on ? 'var(--ochre)' : 'var(--line)',
                backgroundColor: on ? 'var(--ochre)' : 'var(--paper)',
                color: on ? 'var(--paper)' : 'var(--muted)',
              }}
            >
              {t.label}
            </button>
          )
        })}
      </div>
      <div aria-live="polite" role="tabpanel">
        <p className="mt-4 text-[14px] leading-relaxed" style={{ color: 'var(--ink)' }}>
          {eli10[active]}
        </p>
        <ol className="mt-5 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
          {points.map((pt, i) => (
            <li key={i} className="flex gap-3">
              <span
                className="gd-display mt-0.5 shrink-0 text-[14px] tabular-nums"
                style={{ color: 'var(--ochre)' }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="flex flex-col gap-0.5">
                <span
                  className="text-[13px] font-semibold leading-snug"
                  style={{ color: 'var(--ink)' }}
                >
                  {pt.title}
                </span>
                <span
                  className="text-[13px] leading-relaxed"
                  style={{ color: 'var(--muted)' }}
                >
                  {pt.detail}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
