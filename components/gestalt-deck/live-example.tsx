'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Mock } from './mocks'
import { REAL_SCREENS, type RealScreen } from './real-screens'

/* A "live example" screen: shows the principle applied inside a realistic
   browser window (web) or phone frame (mobile). Real screens (sourced via
   Refero) are used where available; falls back to the drawn SVG Mock. */

export type Device = 'web' | 'mobile'

export const LIVE_CAPTIONS: Record<string, string> = {
  proximity:
    'Spacing alone signals which fields belong together — no lines, no borders, just gaps. The numbered pins below point at the actual groups in this real screen.',
  similarity:
    'The matching-coloured buttons read as one tool set. Change nothing but colour and your eye still groups them together.',
  closure:
    'The icons are made of broken strokes, yet you read whole shapes. Your brain quietly fills the gaps.',
  continuation:
    'Your eye rides the smooth line of the chart and the row of items, gliding along the path instead of stopping.',
  'common-fate':
    'The items that slide in together read as one group arriving. Shared motion beats their different looks.',
  'figure-ground':
    'The card lifts off the page as the figure while everything behind it settles into the background.',
  symmetry:
    'The balanced, mirrored layout feels calm and finished — your eye grabs the whole thing as one tidy unit.',
  'common-region':
    'A single card border fences these items into one group, even when other items sit just as close outside it.',
  connectedness:
    'The line joining the steps ties them into one flow — the strongest grouping glue of all, stronger than colour or distance.',
}

export function LiveExample({
  slug,
  label,
  caption,
  device: deviceProp,
}: {
  slug: string
  label: string
  caption: string
  /** When provided by the parent, Live Example follows the shared Web/Mobile control. */
  device?: Device
}) {
  const realSet = REAL_SCREENS[slug]
  const hasWeb = Boolean(realSet?.web)
  const hasMobile = Boolean(realSet?.mobile)
  const [localDevice, setLocalDevice] = useState<Device>(hasWeb ? 'web' : hasMobile ? 'mobile' : 'web')
  const controlled = deviceProp !== undefined
  const device = controlled ? deviceProp : localDevice
  const real = device === 'web' ? realSet?.web : realSet?.mobile

  return (
    <div
      className="rounded-xl border p-5"
      style={{ borderColor: 'var(--line)', backgroundColor: 'var(--paper)' }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="gd-eyebrow">
            Live example — {device === 'mobile' ? 'a real mobile screen' : 'a real web screen'}
          </p>
          <p
            className="mt-1 text-[14px] leading-relaxed"
            style={{ color: 'var(--ink)' }}
          >
            {caption}
          </p>
        </div>
        {!controlled && (
          <div
            role="tablist"
            aria-label="Choose a device"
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
                  aria-selected={on}
                  disabled={!available}
                  onClick={() => available && setLocalDevice(d)}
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
        )}
      </div>

      <div className="mt-5 flex flex-col items-center">
        {device === 'web' ? (
          real ? (
            <RealBrowserFrame ratio={real.width / real.height} domain={real.domain}>
              <RealImage real={real} />
            </RealBrowserFrame>
          ) : (
            <BrowserFrame>
              <Mock slug={slug} label={label} annotated />
            </BrowserFrame>
          )
        ) : real ? (
          <RealPhoneFrame ratio={real.width / real.height}>
            <RealImage real={real} />
          </RealPhoneFrame>
        ) : (
          <PhoneFrame>
            <Mock slug={slug} label={label} annotated />
          </PhoneFrame>
        )}

        {real?.pins && real.pins.length > 0 && <PinLegend pins={real.pins} />}

        {real && (
          <p className="mt-3 max-w-md text-center text-[12px] leading-relaxed" style={{ color: 'var(--muted)' }}>
            {real.note}
            <br />
            <a
              href={real.sourceUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="gd-focus font-semibold hover:underline"
              style={{ color: 'var(--ochre)' }}
            >
              Real screen: {real.app}, via Refero ↗
            </a>
          </p>
        )}
      </div>
    </div>
  )
}

/** Always-visible list of what each numbered pin means. */
export function PinLegend({ pins }: { pins: { n: number; why?: string }[] }) {
  const withWhy = pins.filter((p) => p.why)
  if (withWhy.length === 0) return null
  return (
    <div className="mt-4 w-full max-w-xl">
      <p className="mb-2 text-center text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--muted)' }}>
        Pins mark the groups — read the list below
      </p>
      <ol className="flex flex-col gap-1.5">
        {withWhy.map((p) => (
          <li key={p.n} className="flex items-start gap-2 text-[13px] leading-snug" style={{ color: 'var(--ink)' }}>
            <span
              className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full text-[10px] font-bold"
              style={{ background: 'var(--mark)', color: 'var(--paper)' }}
            >
              {p.n}
            </span>
            <span>{p.why}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

/* A real screenshot plus its numbered pin markers, pointing at exactly
   which groups in *this specific* screen demonstrate the principle.
   Pins with a `why` are tappable/hoverable — they pop a short caption
   right there instead of making you read one paragraph for the whole
   image and guess which sentence matches which number. */
export function RealImage({ real, compact = false }: { real: RealScreen; compact?: boolean }) {
  const [activePin, setActivePin] = useState<number | null>(null)

  return (
    <div className="relative h-full w-full">
      <Image
        src={real.src}
        alt={real.alt}
        width={real.width}
        height={real.height}
        className="h-full w-full object-cover"
      />
      {real.pins?.map((pin) => {
        const hasWhy = Boolean(pin.why)
        const isActive = activePin === pin.n
        const flipUp = pin.yPct > 60
        return (
          <span
            key={pin.n}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ top: `${pin.yPct}%`, left: `${pin.xPct}%` }}
            onMouseEnter={() => hasWhy && setActivePin(pin.n)}
            onMouseLeave={() => hasWhy && setActivePin((v) => (v === pin.n ? null : v))}
          >
            <button
              type="button"
              disabled={!hasWhy}
              onClick={() => hasWhy && setActivePin((v) => (v === pin.n ? null : pin.n))}
              onFocus={() => hasWhy && setActivePin(pin.n)}
              onBlur={() => hasWhy && setActivePin((v) => (v === pin.n ? null : v))}
              aria-expanded={hasWhy ? isActive : undefined}
              aria-label={hasWhy ? `Why pin ${pin.n}: ${pin.why}` : `Pin ${pin.n}`}
              className={
                (compact
                  ? 'flex h-4 w-4 items-center justify-center text-[8px] '
                  : 'flex h-6 w-6 items-center justify-center text-[11px] ') +
                'gd-focus rounded-full font-bold transition-transform ' +
                (hasWhy ? 'cursor-pointer hover:scale-110' : 'cursor-default')
              }
              style={{
                background: isActive ? 'var(--mark)' : 'var(--paper)',
                border: `${compact ? 1.5 : 2}px solid var(--mark)`,
                color: isActive ? 'var(--paper)' : 'var(--mark)',
                boxShadow: '0 1px 4px rgba(0,0,0,0.25)',
              }}
            >
              {pin.n}
            </button>
            {hasWhy && isActive && (
              <span
                role="tooltip"
                className="absolute z-10 block w-max max-w-[200px] rounded-lg border px-2.5 py-1.5 text-left text-[11px] font-medium leading-snug shadow-md"
                style={{
                  left: '50%',
                  transform: 'translateX(-50%)',
                  ...(flipUp ? { bottom: 'calc(100% + 8px)' } : { top: 'calc(100% + 8px)' }),
                  backgroundColor: 'var(--ink)',
                  borderColor: 'var(--ink)',
                  color: 'var(--paper)',
                }}
              >
                {pin.why}
              </span>
            )}
          </span>
        )
      })}
    </div>
  )
}

function BrowserFrame({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="w-full max-w-xl overflow-hidden rounded-xl border shadow-sm"
      style={{ borderColor: 'var(--line)', backgroundColor: 'var(--paper)' }}
    >
      {/* chrome bar */}
      <div
        className="flex items-center gap-2 border-b px-3 py-2.5"
        style={{ borderColor: 'var(--line)', backgroundColor: 'var(--wash)' }}
      >
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: 'var(--line)' }} />
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: 'var(--line)' }} />
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: 'var(--line)' }} />
        </span>
        <span
          className="ml-2 flex-1 rounded-md px-3 py-1 text-[11px]"
          style={{ backgroundColor: 'var(--paper)', color: 'var(--muted)', border: '1px solid var(--line)' }}
        >
          example.com
        </span>
      </div>
      <div className="p-6" style={{ backgroundColor: 'var(--wash)' }}>
        {children}
      </div>
    </div>
  )
}

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="w-full max-w-[260px] overflow-hidden rounded-[2rem] border-[6px] shadow-md"
      style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--paper)' }}
    >
      {/* status bar */}
      <div
        className="flex items-center justify-between px-5 pb-2 pt-3 text-[10px] font-semibold"
        style={{ color: 'var(--ink)' }}
      >
        <span>9:41</span>
        <span
          aria-hidden
          className="h-1.5 w-10 rounded-full"
          style={{ backgroundColor: 'var(--line)' }}
        />
        <span aria-hidden className="tabular-nums">100%</span>
      </div>
      <div className="px-4 pb-6 pt-1" style={{ backgroundColor: 'var(--wash)' }}>
        {children}
      </div>
    </div>
  )
}

/* Bezel only, no synthetic status bar — the real screenshot already has its
   own, so we don't want to draw a second one on top of it. Aspect ratio is
   computed from the actual image so any screenshot's proportions fit. */
export function RealPhoneFrame({ children, ratio }: { children: React.ReactNode; ratio: number }) {
  return (
    <div
      className="w-full max-w-[260px] overflow-hidden rounded-[2rem] border-[6px] shadow-md"
      style={{ aspectRatio: ratio, borderColor: 'var(--ink)', backgroundColor: 'var(--paper)' }}
    >
      {children}
    </div>
  )
}

/* Same idea as BrowserFrame, but the content area's height follows the real
   screenshot's own aspect ratio instead of free-flowing padding. Exported so
   the "Seen in the wild" gallery can reuse the same chrome for its 10 tabs. */
export function RealBrowserFrame({
  children,
  ratio,
  domain = 'example.com',
  maxWidthClass = 'max-w-xl',
}: {
  children: React.ReactNode
  ratio: number
  domain?: string
  /** Override the frame's cap width — e.g. 'max-w-3xl' for a larger preview. */
  maxWidthClass?: string
}) {
  return (
    <div
      className={`w-full ${maxWidthClass} overflow-hidden rounded-xl border shadow-sm`}
      style={{ borderColor: 'var(--line)', backgroundColor: 'var(--paper)' }}
    >
      <div
        className="flex items-center gap-2 border-b px-3 py-2.5"
        style={{ borderColor: 'var(--line)', backgroundColor: 'var(--wash)' }}
      >
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: 'var(--line)' }} />
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: 'var(--line)' }} />
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: 'var(--line)' }} />
        </span>
        <span
          className="ml-2 flex-1 truncate rounded-md px-3 py-1 text-[11px]"
          style={{ backgroundColor: 'var(--paper)', color: 'var(--muted)', border: '1px solid var(--line)' }}
        >
          {domain}
        </span>
      </div>
      <div style={{ aspectRatio: ratio, overflow: 'hidden' }}>{children}</div>
    </div>
  )
}
