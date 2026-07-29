'use client'

import { useEffect, useMemo, useState } from 'react'
import type { GalleryItem } from './gallery'
import { PinLegend, RealBrowserFrame, RealImage, RealPhoneFrame, type Device } from './live-example'
import { REAL_SCREENS } from './real-screens'

/* Fallback cover pool for principles that don't have a real screen wired up
   yet — keeps the tab still showing *something* sensible in the meantime. */
const PLACEHOLDER_COVERS = [
  '/covers/cover-01.png',
  '/covers/cover-02.png',
  '/covers/cover-03.png',
  '/covers/cover-04.png',
  '/covers/cover-05.png',
  '/covers/cover-06.png',
  '/covers/cover-07.png',
  '/covers/cover-08.png',
  '/covers/cover-09.png',
  '/covers/cover-10.png',
]

function hostnameOf(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

function isMobileShot(item: GalleryItem) {
  return Boolean(item.real && item.real.height > item.real.width)
}

/** Build the gallery list for the active device. Portrait shots → mobile;
 * landscape → web. Always include the Live Example mobile shot when on mobile
 * so principles with few/no portrait gallery entries still have a phone example. */
function itemsForDevice(items: GalleryItem[], device: Device, slug: string): GalleryItem[] {
  const filtered = items.filter((it) => (device === 'mobile' ? isMobileShot(it) : !isMobileShot(it) || !it.real))

  if (device === 'mobile') {
    const live = REAL_SCREENS[slug]?.mobile
    if (live && !filtered.some((f) => f.real?.src === live.src)) {
      return [
        {
          title: `${live.app} · live mobile`,
          source: live.app,
          url: live.sourceUrl,
          thumb: 'form',
          note: live.note,
          real: live,
        },
        ...filtered,
      ]
    }
  }

  return filtered
}

export function RealGallery({
  items,
  slug,
  device = 'web',
}: {
  items: GalleryItem[]
  slug: string
  device?: Device
}) {
  const visible = useMemo(() => itemsForDevice(items, device, slug), [items, device, slug])
  const [active, setActive] = useState(0)

  useEffect(() => {
    setActive(0)
  }, [device, slug])

  if (visible.length === 0) {
    return (
      <div
        className="rounded-xl border p-5"
        style={{ borderColor: 'var(--line)', backgroundColor: 'var(--paper)' }}
      >
        <p className="gd-eyebrow">
          Seen in the wild — {device === 'mobile' ? 'mobile' : 'web'} examples
        </p>
        <p className="mt-3 text-[14px] leading-relaxed" style={{ color: 'var(--muted)' }}>
          No {device === 'mobile' ? 'mobile' : 'web'} screens are wired for this principle yet. Switch
          device above to see the other set.
        </p>
      </div>
    )
  }

  const safeActive = Math.min(active, visible.length - 1)
  const item = visible[safeActive]
  const real = item.real
  const mobile = device === 'mobile'

  return (
    <div
      className="rounded-xl border p-5"
      style={{ borderColor: 'var(--line)', backgroundColor: 'var(--paper)' }}
    >
      <p className="gd-eyebrow">
        Seen in the wild — {visible.length} {mobile ? 'mobile' : 'web'} example
        {visible.length === 1 ? '' : 's'}
      </p>

      {/* tabs */}
      <div role="tablist" aria-label="Choose an example" className="mt-3 flex flex-wrap gap-2">
        {visible.map((it, i) => {
          const on = i === safeActive
          return (
            <button
              key={`${it.title}-${it.real?.src ?? i}`}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setActive(i)}
              className="gd-focus inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[13px] font-medium transition-colors"
              style={{
                borderColor: on ? 'var(--ochre)' : 'var(--line)',
                backgroundColor: on ? 'var(--ochre)' : 'var(--paper)',
                color: on ? 'var(--paper)' : 'var(--ink)',
              }}
            >
              <span
                className="gd-display text-[13px]"
                style={{ color: on ? 'var(--paper)' : 'var(--ochre)' }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              {it.title}
            </button>
          )
        })}
      </div>

      {/* detail */}
      <div className="mt-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="gd-display text-2xl" style={{ color: 'var(--ink)' }}>
            {item.title}
          </h3>
          <p className="gd-eyebrow">{item.source}</p>
        </div>
        <p
          className="mt-2 max-w-2xl text-pretty text-[14px] leading-relaxed"
          style={{ color: 'var(--muted)' }}
        >
          {real?.note ?? item.note}
        </p>

        <div className="mt-5 flex flex-col items-center">
          {mobile ? (
            <div className="w-full max-w-[320px]">
              <RealPhoneFrame ratio={real ? real.width / real.height : 9 / 19.5}>
                {real ? (
                  <RealImage real={real} />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={PLACEHOLDER_COVERS[safeActive % PLACEHOLDER_COVERS.length]}
                    alt={`${item.title} — a ${item.source} interface using this principle`}
                    className="h-full w-full object-cover"
                  />
                )}
              </RealPhoneFrame>
            </div>
          ) : (
            <RealBrowserFrame
              ratio={real ? real.width / real.height : 16 / 10}
              domain={hostnameOf(item.url)}
            >
              {real ? (
                <RealImage real={real} />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={PLACEHOLDER_COVERS[safeActive % PLACEHOLDER_COVERS.length]}
                  alt={`${item.title} — a ${item.source} interface using this principle`}
                  className="h-full w-full object-cover"
                />
              )}
            </RealBrowserFrame>
          )}
          {real?.pins && real.pins.length > 0 && <PinLegend pins={real.pins} />}
        </div>

        <p className="mt-3 text-center text-[12px]">
          <a
            href={real?.sourceUrl ?? item.url}
            target="_blank"
            rel="noreferrer noopener"
            className="gd-focus font-semibold hover:underline"
            style={{ color: 'var(--ochre)' }}
          >
            {real ? `Real screen: ${real.app}, via Refero ↗` : `View on ${item.source} ↗`}
          </a>
        </p>
      </div>
    </div>
  )
}
