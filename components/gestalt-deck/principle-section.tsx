'use client'

import { useState } from 'react'
import type { Principle } from './data'
import { Explainer } from './explainer'
import { GuidedSession } from './guided-session'
import { RealGallery } from './real-gallery'
import { GALLERY } from './gallery'
import { LiveExample, LIVE_CAPTIONS, type Device } from './live-example'
import { REAL_SCREENS } from './real-screens'

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.25s ease' }}
    >
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* One continuous flow per principle — no top-level tab switch:
   practice first, a quick check baked into that same practice, then an
   optional "go deeper" accordion holding the fuller explainer, real
   live examples, and the gallery. */
export function PrincipleSection({
  p,
  completed = false,
  onToggleComplete,
  onComplete,
}: {
  p: Principle
  completed?: boolean
  onToggleComplete?: () => void
  onComplete?: () => void
}) {
  const [open, setOpen] = useState(false)
  const realSet = REAL_SCREENS[p.slug]
  const gallery = GALLERY[p.slug] ?? []
  const hasWeb =
    Boolean(realSet?.web) || gallery.some((it) => it.real && it.real.height <= it.real.width)
  const hasMobile =
    Boolean(realSet?.mobile) || gallery.some((it) => it.real && it.real.height > it.real.width)
  const [device, setDevice] = useState<Device>(hasWeb ? 'web' : 'mobile')

  return (
    <section
      id={p.slug}
      className="scroll-mt-8 border-t py-16"
      style={{ borderColor: 'var(--line)' }}
      aria-labelledby={`${p.slug}-title`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-4">
          <span className="gd-display text-5xl sm:text-6xl" style={{ color: 'var(--ochre)' }}>
            {p.n}
          </span>
          <h2
            id={`${p.slug}-title`}
            className="gd-display text-4xl sm:text-5xl"
            style={{ color: 'var(--ink)' }}
          >
            {p.name}
          </h2>
        </div>
        {onToggleComplete && (
          <button
            type="button"
            onClick={onToggleComplete}
            aria-pressed={completed}
            className="gd-focus inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors"
            style={{
              borderColor: completed ? 'var(--good)' : 'var(--line)',
              backgroundColor: completed
                ? 'color-mix(in srgb, var(--good) 12%, var(--paper))'
                : 'var(--paper)',
              color: completed ? 'var(--good)' : 'var(--muted)',
            }}
          >
            <span aria-hidden>{completed ? '✓' : '○'}</span>
            {completed ? 'Marked done' : 'Mark done'}
          </button>
        )}
      </div>

      <p
        className="mt-4 max-w-2xl text-pretty text-[17px] leading-relaxed"
        style={{ color: 'var(--muted)' }}
      >
        {p.definition}
      </p>

      <div className="mt-8">
        <GuidedSession slug={p.slug} name={p.name} onComplete={onComplete} />
      </div>

      <div
        className="mt-6 overflow-hidden rounded-xl border"
        style={{ borderColor: 'var(--line)', backgroundColor: 'var(--paper)' }}
      >
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="gd-focus flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors"
          style={{ color: 'var(--ink)' }}
        >
          <span>
            <span className="gd-eyebrow">Optional</span>
            <span className="gd-display mt-1 block text-xl sm:text-2xl">
              Go deeper into {p.name}
            </span>
          </span>
          <ChevronIcon open={open} />
        </button>
        {open && (
          <div className="border-t px-5 py-6" style={{ borderColor: 'var(--line)' }}>
            <Explainer eli10={p.eli10} slug={p.slug} />

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[13px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                Real screens below follow this device — Mobile shows phone examples, Web shows
                desktop.
              </p>
              <div
                role="tablist"
                aria-label="Choose a device for live example and gallery"
                className="flex gap-1 rounded-full border p-1"
                style={{ borderColor: 'var(--line)' }}
              >
                {(['web', 'mobile'] as Device[]).map((d) => {
                  const on = device === d
                  const available = d === 'web' ? hasWeb : hasMobile
                  return (
                    <button
                      key={d}
                      type="button"
                      role="tab"
                      id={`device-tab-${p.slug}-${d}`}
                      aria-selected={on}
                      aria-controls={`device-panel-${p.slug}`}
                      tabIndex={on ? 0 : -1}
                      disabled={!available}
                      onClick={() => available && setDevice(d)}
                      onKeyDown={(e) => {
                        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
                        e.preventDefault()
                        const other: Device = d === 'web' ? 'mobile' : 'web'
                        const otherOk = other === 'web' ? hasWeb : hasMobile
                        if (otherOk) setDevice(other)
                      }}
                      className="gd-focus rounded-full px-3 py-1 text-[12px] font-semibold capitalize transition-colors disabled:cursor-not-allowed disabled:opacity-40"
                      style={{
                        backgroundColor: on ? 'var(--ochre)' : 'transparent',
                        color: on ? 'var(--paper)' : 'var(--muted)',
                      }}
                    >
                      {d === 'web' ? 'Web screen' : 'Mobile screen'}
                    </button>
                  )
                })}
              </div>
            </div>

            <div
              id={`device-panel-${p.slug}`}
              role="tabpanel"
              aria-labelledby={`device-tab-${p.slug}-${device}`}
              className="mt-4"
            >
              <LiveExample
                slug={p.slug}
                label={p.mockLabel}
                caption={LIVE_CAPTIONS[p.slug] ?? p.mockLabel}
                device={device}
              />
              <div className="mt-4">
                <RealGallery items={gallery} slug={p.slug} device={device} />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-10 border-t pt-8" style={{ borderColor: 'var(--line)' }}>
        <p className="gd-eyebrow">Your eye asks · one-line check</p>
        <p className="mt-2 text-[14px] leading-relaxed" style={{ color: 'var(--muted)' }}>
          When this principle is working, your eye answers:
        </p>
        <p className="gd-display mt-2 text-3xl sm:text-4xl" style={{ color: 'var(--ink)' }}>
          {p.eyeAsks}
        </p>
      </div>
    </section>
  )
}
