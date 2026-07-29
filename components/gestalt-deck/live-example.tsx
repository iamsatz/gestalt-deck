'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Mock } from './mocks'
import { REAL_SCREENS, type RealScreen } from './real-screens'

/* A "live example" screen: shows the principle applied inside a realistic
   browser window (web) or phone frame (mobile). Real screens (sourced via
   Refero) are used where available; falls back to the drawn SVG Mock. */

type Device = 'web' | 'mobile'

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
}: {
  slug: string
  label: string
  caption: string
}) {
  const realSet = REAL_SCREENS[slug]
  const [device, setDevice] = useState<Device>(realSet?.mobile ? 'mobile' : realSet?.web ? 'web' : 'web')
  const real = device === 'web' ? realSet?.web : realSet?.mobile

  return (
    <div
      className="rounded-xl border p-5"
      style={{ borderColor: 'var(--line)', backgroundColor: 'var(--paper)' }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="gd-eyebrow">Live example — a real screen</p>
          <p
            className="mt-1 text-[14px] leading-relaxed"
            style={{ color: 'var(--ink)' }}
          >
            {caption}
          </p>
        </div>
        <div
          role="tablist"
          aria-label="Choose a device"
          className="flex gap-1 rounded-full border p-1"
          style={{ borderColor: 'var(--line)' }}
        >
          {(['web', 'mobile'] as Device[]).map((d) => {
            const on = device === d
            return (
              <button
                key={d}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setDevice(d)}
                className="gd-focus rounded-full px-3 py-1 text-[12px] font-semibold capitalize transition-colors"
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

        {real && (
          <p className="mt-3 max-w-[280px] text-center text-[12px] leading-relaxed" style={{ color: 'var(--muted)' }}>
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

/* A real screenshot plus its numbered pin markers, pointing at exactly
   which groups in *this specific* screen demonstrate the principle. */
export function RealImage({ real, compact = false }: { real: RealScreen; compact?: boolean }) {
  return (
    <div className="relative h-full w-full">
      <Image
        src={real.src}
        alt={real.alt}
        width={real.width}
        height={real.height}
        className="h-full w-full object-cover"
      />
      {real.pins?.map((pin) => (
        <span
          key={pin.n}
          aria-hidden
          className={
            compact
              ? 'absolute flex h-4 w-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[8px] font-bold'
              : 'absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[11px] font-bold'
          }
          style={{
            top: `${pin.yPct}%`,
            left: `${pin.xPct}%`,
            background: 'var(--paper)',
            border: `${compact ? 1.5 : 2}px solid var(--ochre)`,
            color: 'var(--ochre)',
            boxShadow: '0 1px 4px rgba(0,0,0,0.25)',
          }}
        >
          {pin.n}
        </span>
      ))}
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
function RealPhoneFrame({ children, ratio }: { children: React.ReactNode; ratio: number }) {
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
}: {
  children: React.ReactNode
  ratio: number
  domain?: string
}) {
  return (
    <div
      className="w-full max-w-xl overflow-hidden rounded-xl border shadow-sm"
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
