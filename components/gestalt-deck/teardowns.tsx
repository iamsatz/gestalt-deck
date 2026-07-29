'use client'

import { useState } from 'react'
import Image from 'next/image'
import { CASE_STUDIES, caseStudiesByCategory, type CaseStudy, type Rating } from './case-studies'
import { principles } from './data'
import { RealBrowserFrame, RealPhoneFrame } from './live-example'

const PRINCIPLE_BY_SLUG = new Map(principles.map((p) => [p.slug, p]))

const RATING_META: Record<Rating, { color: string; label: string; glyph: string }> = {
  good: { color: 'var(--good)', label: 'Works well', glyph: '✓' },
  mixed: { color: 'var(--ochre)', label: 'Mixed', glyph: '~' },
  bad: { color: 'var(--mark)', label: 'Needs work', glyph: '!' },
}

function ratingTally(cs: CaseStudy) {
  const t = { good: 0, mixed: 0, bad: 0 }
  cs.verdicts.forEach((v) => (t[v.rating] += 1))
  return t
}

/* The screenshot with numbered, rating-coloured pins. Green = works well,
   ochre = mixed, orange = needs work. Hover/tap a pin to highlight its verdict
   row below (shared `active` state lifted to the parent). */
function TeardownImage({
  cs,
  active,
  setActive,
}: {
  cs: CaseStudy
  active: number | null
  setActive: (n: number | null) => void
}) {
  return (
    <div className="relative h-full w-full">
      <Image
        src={cs.src}
        alt={`${cs.app} ${cs.category.toLowerCase()} — annotated Gestalt teardown`}
        width={cs.width}
        height={cs.height}
        className="h-full w-full object-cover"
      />
      {cs.verdicts.map((v, i) => {
        if (!v.pin) return null
        const n = i + 1
        const meta = RATING_META[v.rating]
        const on = active === n
        return (
          <button
            key={n}
            type="button"
            onMouseEnter={() => setActive(n)}
            onMouseLeave={() => setActive(active === n ? null : active)}
            onFocus={() => setActive(n)}
            aria-label={`Pin ${n}: ${PRINCIPLE_BY_SLUG.get(v.slug)?.name ?? v.slug} — ${meta.label}`}
            className="gd-focus absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[11px] font-bold transition-transform hover:scale-110"
            style={{
              top: `${v.pin.yPct}%`,
              left: `${v.pin.xPct}%`,
              background: on ? meta.color : 'var(--paper)',
              border: `2px solid ${meta.color}`,
              color: on ? 'var(--paper)' : meta.color,
              boxShadow: '0 1px 4px rgba(0,0,0,0.3)',
            }}
          >
            {n}
          </button>
        )
      })}
    </div>
  )
}

export function Teardowns({ onOpenPrinciple }: { onOpenPrinciple?: (slug: string) => void }) {
  const groups = caseStudiesByCategory()
  const [activeId, setActiveId] = useState(CASE_STUDIES[0]?.id)
  const [activePin, setActivePin] = useState<number | null>(null)
  const active = CASE_STUDIES.find((c) => c.id === activeId) ?? CASE_STUDIES[0]

  if (!active) return null

  return (
    <div>
      {/* intro */}
      <p className="gd-eyebrow">Applied · the nine rules in the wild</p>
      <h2 className="gd-display mt-3 text-4xl leading-tight sm:text-5xl" style={{ color: 'var(--ink)' }}>
        Teardowns
      </h2>
      <p className="mt-3 max-w-2xl text-pretty text-[16px] leading-relaxed" style={{ color: 'var(--muted)' }}>
        Real product screens, each pulled apart across several Gestalt principles at once — what the
        design nails, and where a principle is weak or missing. Tap any verdict to jump back to the
        rule that explains it.
      </p>

      {/* persistent split: index stays visible beside whichever teardown is
          open, instead of the list living far above a detail view you have
          to scroll down to see updated. */}
      <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-[300px_1fr]">
        {/* LEFT — the index, grouped by category */}
        <div className="flex flex-col gap-4 lg:sticky lg:top-6 lg:max-h-[85vh] lg:overflow-y-auto lg:pr-1">
          {groups.map((group) => (
            <div key={group.category}>
              <p className="gd-eyebrow mb-1.5">{group.category}</p>
              <div className="flex flex-col gap-1.5">
                {group.items.map((cs) => {
                  const on = cs.id === active.id
                  const tally = ratingTally(cs)
                  return (
                    <button
                      key={cs.id}
                      type="button"
                      onClick={() => {
                        setActiveId(cs.id)
                        setActivePin(null)
                      }}
                      aria-pressed={on}
                      className="gd-focus flex flex-col items-start gap-0.5 rounded-lg border px-3 py-2 text-left transition-colors"
                      style={{
                        borderColor: on ? 'var(--ink)' : 'var(--line)',
                        backgroundColor: on ? 'var(--wash-2)' : 'var(--paper)',
                        color: 'var(--ink)',
                      }}
                    >
                      <span className="text-[13px] font-semibold">{cs.app}</span>
                      <span className="text-[11px]" style={{ color: 'var(--muted)' }}>
                        {cs.title}
                      </span>
                      <span className="mt-0.5 flex items-center gap-1.5 text-[10px] font-semibold">
                        <span style={{ color: 'var(--good)' }}>{tally.good} good</span>
                        {tally.mixed > 0 && <span style={{ color: 'var(--ochre)' }}>{tally.mixed} mixed</span>}
                        {tally.bad > 0 && <span style={{ color: 'var(--mark)' }}>{tally.bad} needs work</span>}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT — the detail view for whichever card is selected on the left */}
        <div className="rounded-xl border p-5" style={{ borderColor: 'var(--line)', backgroundColor: 'var(--paper)' }}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h3 className="gd-display text-2xl sm:text-3xl" style={{ color: 'var(--ink)' }}>
                {active.app}
              </h3>
              <p className="text-[13px] font-semibold" style={{ color: 'var(--ochre)' }}>
                {active.category} · {active.title}
              </p>
            </div>
            <a
              href={active.sourceUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="gd-focus text-[12px] font-semibold hover:underline"
              style={{ color: 'var(--ochre)' }}
            >
              Real screen: {active.app}, via Refero ↗
            </a>
          </div>

          <p className="mt-3 max-w-2xl text-pretty text-[15px] leading-relaxed" style={{ color: 'var(--ink)' }}>
            {active.summary}
          </p>

          <div className="mt-5 flex flex-col gap-6">
            {/* the annotated screenshot — phone bezel for mobile, browser
                chrome for web. Full width and above the verdicts so it can
                be read in real detail before scanning the explanations. */}
            <div className="flex flex-col items-center">
              {active.platform === 'mobile' ? (
                <div className="w-full max-w-[380px]">
                  <RealPhoneFrame ratio={active.width / active.height}>
                    <TeardownImage cs={active} active={activePin} setActive={setActivePin} />
                  </RealPhoneFrame>
                </div>
              ) : (
                <RealBrowserFrame
                  ratio={active.width / active.height}
                  domain={active.domain}
                  maxWidthClass="max-w-3xl"
                >
                  <TeardownImage cs={active} active={activePin} setActive={setActivePin} />
                </RealBrowserFrame>
              )}
            </div>

            {/* the verdicts — now below the (bigger) preview, in a 2-column
                grid since they have the full card width to work with */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {active.verdicts.map((v, i) => {
                const n = i + 1
                const meta = RATING_META[v.rating]
                const p = PRINCIPLE_BY_SLUG.get(v.slug)
                const on = activePin === n
                return (
                  <div
                    key={n}
                    onMouseEnter={() => setActivePin(n)}
                    onMouseLeave={() => setActivePin(activePin === n ? null : activePin)}
                    className="rounded-lg border p-3 transition-colors"
                    style={{
                      borderColor: on ? meta.color : 'var(--line)',
                      backgroundColor: on ? `color-mix(in srgb, ${meta.color} 8%, var(--paper))` : 'var(--paper)',
                      boxShadow: on ? `0 0 0 1px ${meta.color}` : undefined,
                    }}
                  >
                    <div className="flex items-start gap-2">
                      <span
                        aria-hidden
                        className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full text-[11px] font-bold"
                        style={{ background: meta.color, color: 'var(--paper)' }}
                      >
                        {n}
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenPrinciple?.(v.slug)}
                        className="gd-focus min-w-0 flex-1 text-left text-[14px] font-semibold leading-tight hover:underline"
                        style={{ color: 'var(--ink)' }}
                      >
                        {p?.name ?? v.slug}
                      </button>
                      <span
                        className="flex-none whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide"
                        style={{ background: `color-mix(in srgb, ${meta.color} 14%, var(--paper))`, color: meta.color }}
                      >
                        {meta.label}
                      </span>
                    </div>
                    <p className="mt-2 text-[13px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                      {v.note}
                    </p>
                  </div>
                )
              })}
            </div>
            <p className="mt-1 text-[11px]" style={{ color: 'var(--muted)' }}>
              Green works well · ochre is mixed · orange needs work. Tap a pin or a principle name to connect the dots.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
