import type { ReactElement } from 'react'
import {
  proximityPatterns,
  similarityConfigs,
  continuationPaths,
  symmetryRows,
  symmetryAxis,
  commonRegionGroups,
  commonRegionVertical as commonRegionIsVertical,
} from './interactive'

/* ============================================================
   Mock canvas system
   Safe area + size ramp + chrome/cue ink split.
   Every builder draws inside SAFE; structural edges use chrome,
   teaching cues use cue/ink. Surfaces sit on paper so wash-2
   panel backgrounds make them read as raised.
   ============================================================ */

const SAFE = { x: 24, y: 24, w: 292, h: 152 }
const S = { chip: 28, row: 26, gap: 12, card: { w: 68, h: 84 }, panel: 96, radius: 8 }

const ink = 'var(--ink)'
const cue = 'var(--ochre)'
const chrome = 'color-mix(in srgb, var(--ink) 12%, transparent)'
const chromeFill = 'var(--wash-2)'
const paper = 'var(--paper)'
const muted = 'var(--muted)'

const wrap = (label: string, children: ReactElement) => (
  <svg
    role="img"
    aria-label={label}
    viewBox="0 0 340 200"
    className="w-full max-w-md"
    style={{ display: 'block' }}
  >
    {children}
  </svg>
)

/** Shrink item size as count rises so total ink stays roughly constant. */
function fit(count: number, span: number, base: number, min = 14) {
  if (count <= 1) return base
  const pitched = (span - S.gap * (count - 1)) / count
  return Math.max(min, Math.min(base, pitched))
}

function groupPositions(groupSizes: number[], broken: boolean, start: number, span: number) {
  const total = groupSizes.reduce((a, b) => a + b, 0)
  const positions: { pos: number; groupIndex: number; isFirstInGroup: boolean }[] = []
  if (broken) {
    let idx = 0
    groupSizes.forEach((size, gi) => {
      for (let i = 0; i < size; i++) {
        const t = total === 1 ? 0.5 : idx / (total - 1)
        positions.push({ pos: start + t * span, groupIndex: gi, isFirstInGroup: i === 0 })
        idx++
      }
    })
    return positions
  }
  const numGroups = groupSizes.length
  const totalUnits = total - 1 + (numGroups - 1)
  const gap = span / Math.max(1, totalUnits)
  const groupGap = gap * 2
  let p = start
  groupSizes.forEach((size, gi) => {
    for (let i = 0; i < size; i++) {
      positions.push({ pos: p, groupIndex: gi, isFirstInGroup: i === 0 })
      p += gap
    }
    if (gi < groupSizes.length - 1) p += groupGap - gap
  })
  return positions
}

function callout(x: number, y: number, w: number, h: number, label: string, color: string = cue, rx = 10) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={rx} fill="none" stroke={color} strokeWidth={1.5} strokeDasharray="4 3" />
      <text
        x={x + w / 2}
        y={y - 6}
        textAnchor="middle"
        fontSize={8}
        fontWeight={700}
        fill={color}
        style={{ textTransform: 'uppercase', letterSpacing: '0.04em' }}
      >
        {label}
      </text>
    </g>
  )
}

/* ---------- 01 Proximity — 5 distinct UI patterns ---------- */

function proximityChips(broken: boolean, groupSizes: number[]) {
  const span = SAFE.w - 24
  const start = SAFE.x + 12
  const chips = groupPositions(groupSizes, broken, start, span)
  const barH = 64
  const w = Math.min(22, fit(chips.length, span, S.chip))
  const cy = SAFE.y + SAFE.h / 2
  return (
    <g>
      <rect x={SAFE.x} y={cy - barH / 2} width={SAFE.w} height={barH} rx={S.radius} fill={paper} stroke={chrome} />
      {chips.map(({ pos }, i) => (
        <g key={i}>
          <rect
            x={pos - w / 2}
            y={cy - w / 2}
            width={w}
            height={w}
            rx={5}
            fill={paper}
            stroke={chrome}
            style={{ transition: 'x 0.4s ease' }}
          />
          <rect
            x={pos - w / 2 + 4}
            y={cy - 2.5}
            width={w - 8}
            height={5}
            rx={2.5}
            fill={muted}
            style={{ transition: 'x 0.4s ease' }}
          />
        </g>
      ))}
    </g>
  )
}

function proximityForm(broken: boolean, groupSizes: number[]) {
  const span = SAFE.h - 52
  const start = SAFE.y + 24
  const rows = groupPositions(groupSizes, broken, start, span)
  const h = fit(rows.length, span, 14, 10)
  const cardW = 200
  const cardX = SAFE.x + (SAFE.w - cardW) / 2
  return (
    <g>
      <rect x={cardX} y={SAFE.y} width={cardW} height={SAFE.h} rx={S.radius} fill={paper} stroke={chrome} />
      {rows.map(({ pos, isFirstInGroup }, i) => (
        <g key={i}>
          {isFirstInGroup && (
            <rect x={cardX + 16} y={pos - 10} width={36} height={3} rx={1.5} fill={muted} style={{ transition: 'y 0.4s ease' }} />
          )}
          <rect
            x={cardX + 16}
            y={pos - h / 2}
            width={cardW - 32}
            height={h}
            rx={4}
            fill={chromeFill}
            stroke={chrome}
            style={{ transition: 'y 0.4s ease' }}
          />
        </g>
      ))}
      <rect x={cardX + 16} y={SAFE.y + SAFE.h - 22} width={cardW - 32} height={14} rx={5} fill={ink} />
    </g>
  )
}

function proximityNav(broken: boolean, groupSizes: number[]) {
  const span = SAFE.w - 32
  const start = SAFE.x + 16
  const items = groupPositions(groupSizes, broken, start, span)
  const barY = SAFE.y + SAFE.h / 2 - 18
  return (
    <g>
      <rect x={SAFE.x} y={barY} width={SAFE.w} height={36} rx={S.radius} fill={paper} stroke={chrome} />
      {items.map(({ pos, groupIndex }, i) =>
        groupIndex === 0 && i === 0 ? (
          <rect key={i} x={pos - 14} y={barY + 8} width={28} height={20} rx={5} fill={ink} style={{ transition: 'x 0.4s ease' }} />
        ) : (
          <rect
            key={i}
            x={pos - 12}
            y={barY + 13}
            width={24}
            height={10}
            rx={3}
            fill={muted}
            style={{ transition: 'x 0.4s ease' }}
          />
        ),
      )}
    </g>
  )
}

function proximityList(broken: boolean, groupSizes: number[]) {
  const span = SAFE.h - 16
  const start = SAFE.y + 8
  const rows = groupPositions(groupSizes, broken, start, span)
  const h = fit(rows.length, span, S.row, 16)
  const listW = 220
  const listX = SAFE.x + (SAFE.w - listW) / 2
  return (
    <g>
      {rows.map(({ pos }, i) => (
        <g key={i}>
          <rect
            x={listX}
            y={pos - h / 2}
            width={listW}
            height={h}
            rx={6}
            fill={paper}
            stroke={chrome}
            style={{ transition: 'y 0.4s ease' }}
          />
          <circle cx={listX + 14} cy={pos} r={6} fill={chromeFill} style={{ transition: 'cy 0.4s ease' }} />
          <rect x={listX + 28} y={pos - 3} width={120} height={6} rx={3} fill={muted} style={{ transition: 'y 0.4s ease' }} />
        </g>
      ))}
    </g>
  )
}

function proximityFooter(broken: boolean, groupSizes: number[]) {
  const n = groupSizes.length
  const gap = broken ? 10 : 22
  const colW = (SAFE.w - gap * (n - 1)) / n
  const colH = 100
  const top = SAFE.y + (SAFE.h - colH) / 2
  return (
    <g>
      {groupSizes.map((size, gi) => {
        const x = SAFE.x + gi * (colW + gap)
        return (
          <g key={gi}>
            <rect x={x} y={top} width={colW} height={colH} rx={S.radius} fill={paper} stroke={chrome} />
            <rect x={x + 10} y={top + 12} width={Math.min(48, colW - 20)} height={6} rx={3} fill={ink} />
            {Array.from({ length: Math.min(size, 4) }, (_, i) => (
              <rect
                key={i}
                x={x + 10}
                y={top + 28 + i * 14}
                width={Math.min(56, colW - 20)}
                height={5}
                rx={2.5}
                fill={muted}
              />
            ))}
          </g>
        )
      })}
    </g>
  )
}

function proximity(broken: boolean = false, demoIndex: number = 0) {
  const pattern = proximityPatterns[demoIndex] ?? [2, 3]
  switch (demoIndex) {
    case 1:
      return proximityForm(broken, pattern)
    case 2:
      return proximityNav(broken, pattern)
    case 3:
      return proximityList(broken, pattern)
    case 4:
      return proximityFooter(broken, pattern)
    default:
      return proximityChips(broken, pattern)
  }
}

/* ---------- 02 Similarity — 5 distinct UI patterns ---------- */

type SimilarityTrait = 'colour' | 'size' | 'fillMode'

function similarityToolbar(broken: boolean, by: SimilarityTrait) {
  const btn = (x: number, marked: boolean) => {
    if (by === 'size') {
      const r = marked && !broken ? 14 : 10
      return <rect x={x + 12 - r} y={SAFE.y + SAFE.h / 2 - r} width={r * 2} height={r * 2} rx={5} fill={ink} style={{ transition: 'all 0.4s ease' }} />
    }
    if (by === 'fillMode') {
      const hollow = marked && !broken
      return <rect x={x} y={SAFE.y + SAFE.h / 2 - 12} width={24} height={24} rx={5} fill={hollow ? 'none' : ink} stroke={ink} strokeWidth={1.5} style={{ transition: 'fill 0.4s ease' }} />
    }
    return <rect x={x} y={SAFE.y + SAFE.h / 2 - 12} width={24} height={24} rx={5} fill={marked && !broken ? cue : ink} style={{ transition: 'fill 0.4s ease' }} />
  }
  const barY = SAFE.y + SAFE.h / 2 - 24
  return (
    <g>
      <rect x={SAFE.x} y={barY} width={SAFE.w} height={48} rx={S.radius} fill={paper} stroke={chrome} />
      {btn(SAFE.x + 16, true)}
      {btn(SAFE.x + 48, true)}
      {btn(SAFE.x + 80, true)}
      <line x1={SAFE.x + 126} y1={barY + 12} x2={SAFE.x + 126} y2={barY + 36} stroke={chrome} strokeWidth={1.5} />
      {btn(SAFE.x + 142, false)}
      {btn(SAFE.x + 174, false)}
      {btn(SAFE.x + 206, false)}
    </g>
  )
}

function similarityMenu(broken: boolean, by: SimilarityTrait) {
  const rowH = 24
  const gap = 6
  const row = (y: number, marked: boolean) => {
    const icon =
      by === 'size' ? (
        <circle cx={SAFE.x + 52} cy={y + 12} r={marked && !broken ? 7 : 5} fill={ink} style={{ transition: 'r 0.4s ease' }} />
      ) : by === 'fillMode' ? (
        <circle cx={SAFE.x + 52} cy={y + 12} r={5.5} fill={marked && !broken ? 'none' : ink} stroke={ink} strokeWidth={1.5} style={{ transition: 'fill 0.4s ease' }} />
      ) : (
        <circle cx={SAFE.x + 52} cy={y + 12} r={5.5} fill={marked && !broken ? cue : ink} style={{ transition: 'fill 0.4s ease' }} />
      )
    return (
      <g>
        <rect x={SAFE.x + 28} y={y} width={236} height={rowH} rx={6} fill={paper} stroke={chrome} />
        {icon}
        <rect x={SAFE.x + 68} y={y + 8} width={140} height={7} rx={3.5} fill={muted} />
      </g>
    )
  }
  const top = SAFE.y + 12
  return (
    <g>
      {row(top, true)}
      {row(top + rowH + gap, false)}
      {row(top + 2 * (rowH + gap), true)}
      {row(top + 3 * (rowH + gap), false)}
      {row(top + 4 * (rowH + gap), true)}
    </g>
  )
}

function similarityBadges(broken: boolean) {
  const badge = (x: number, marked: boolean) => (
    <g>
      <rect
        x={x}
        y={SAFE.y + SAFE.h / 2 - 14}
        width={52}
        height={28}
        rx={14}
        fill={marked && !broken ? cue : chromeFill}
        stroke={marked && !broken ? cue : chrome}
        style={{ transition: 'fill 0.4s ease, stroke 0.4s ease' }}
      />
      <rect
        x={x + 12}
        y={SAFE.y + SAFE.h / 2 - 3}
        width={28}
        height={6}
        rx={3}
        fill={marked && !broken ? paper : muted}
        style={{ transition: 'fill 0.4s ease' }}
      />
    </g>
  )
  return (
    <g>
      {badge(SAFE.x + 8, true)}
      {badge(SAFE.x + 68, true)}
      {badge(SAFE.x + 128, false)}
      {badge(SAFE.x + 188, true)}
      {badge(SAFE.x + 248, false)}
    </g>
  )
}

function similarityFilters(broken: boolean) {
  const chip = (x: number, y: number, marked: boolean) => (
    <rect
      x={x}
      y={y}
      width={56}
      height={24}
      rx={12}
      fill={marked && !broken ? 'none' : ink}
      stroke={ink}
      strokeWidth={1.5}
      style={{ transition: 'fill 0.4s ease' }}
    />
  )
  const top = SAFE.y + 40
  return (
    <g>
      <rect x={SAFE.x} y={SAFE.y + 20} width={SAFE.w} height={112} rx={S.radius} fill={paper} stroke={chrome} />
      {chip(SAFE.x + 20, top, true)}
      {chip(SAFE.x + 86, top, true)}
      {chip(SAFE.x + 152, top, false)}
      {chip(SAFE.x + 218, top, false)}
      {chip(SAFE.x + 20, top + 36, true)}
      {chip(SAFE.x + 86, top + 36, false)}
      {chip(SAFE.x + 152, top + 36, true)}
      {chip(SAFE.x + 218, top + 36, false)}
    </g>
  )
}

function similarity(broken: boolean = false, demoIndex: number = 0) {
  const cfg = similarityConfigs[demoIndex]
  const by = cfg?.by ?? 'colour'
  switch (demoIndex) {
    case 1:
      return similarityToolbar(broken, 'size')
    case 2:
      return similarityMenu(broken, 'fillMode')
    case 3:
      return similarityBadges(broken)
    case 4:
      return similarityFilters(broken)
    default:
      return similarityToolbar(broken, by)
  }
}

/* ---------- 03 Closure — 5 distinct UI patterns ---------- */

function closureLogo(broken: boolean) {
  return (
    <g>
      <circle
        cx={SAFE.x + 70}
        cy={SAFE.y + SAFE.h / 2}
        r={36}
        fill="none"
        stroke={cue}
        strokeWidth={8}
        strokeLinecap="round"
        strokeDasharray={broken ? '12 44' : '40 20'}
        transform={`rotate(-20 ${SAFE.x + 70} ${SAFE.y + SAFE.h / 2})`}
        style={{ transition: 'stroke-dasharray 0.4s ease' }}
      />
      <rect x={SAFE.x + 130} y={SAFE.y + SAFE.h / 2 - 10} width={100} height={10} rx={5} fill={ink} />
      <rect x={SAFE.x + 130} y={SAFE.y + SAFE.h / 2 + 8} width={64} height={7} rx={3.5} fill={muted} />
    </g>
  )
}

function closureDropzone(broken: boolean) {
  const cx = SAFE.x + SAFE.w / 2
  const cy = SAFE.y + SAFE.h / 2
  return (
    <g>
      <rect
        x={cx - 80}
        y={cy - 48}
        width={160}
        height={96}
        rx={12}
        fill={chromeFill}
        stroke={cue}
        strokeWidth={2}
        strokeDasharray={broken ? '4 16' : '10 6'}
        style={{ transition: 'stroke-dasharray 0.4s ease' }}
      />
      <rect x={cx - 28} y={cy - 8} width={56} height={8} rx={4} fill={muted} />
      <rect x={cx - 18} y={cy + 8} width={36} height={6} rx={3} fill={chrome} />
    </g>
  )
}

function closureProgress(broken: boolean) {
  const cx = SAFE.x + SAFE.w / 2
  const cy = SAFE.y + SAFE.h / 2
  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={40}
        fill="none"
        stroke={chrome}
        strokeWidth={8}
      />
      <circle
        cx={cx}
        cy={cy}
        r={40}
        fill="none"
        stroke={cue}
        strokeWidth={8}
        strokeLinecap="round"
        strokeDasharray={broken ? '18 220' : '188 62'}
        transform={`rotate(-90 ${cx} ${cy})`}
        style={{ transition: 'stroke-dasharray 0.4s ease' }}
      />
      <text x={cx} y={cy + 4} textAnchor="middle" fontSize={14} fontWeight={700} fill={ink}>
        {broken ? '—' : '75'}
      </text>
    </g>
  )
}

function closureAvatar(broken: boolean) {
  const cx = SAFE.x + 90
  const cy = SAFE.y + SAFE.h / 2
  return (
    <g>
      <circle cx={cx} cy={cy} r={40} fill={chromeFill} stroke={chrome} />
      <circle
        cx={cx}
        cy={cy - 8}
        r={14}
        fill="none"
        stroke={ink}
        strokeWidth={3}
        strokeDasharray={broken ? '4 18' : '20 8'}
        style={{ transition: 'stroke-dasharray 0.4s ease' }}
      />
      <path
        d={`M ${cx - 22} ${cy + 22} Q ${cx} ${cy + 8} ${cx + 22} ${cy + 22}`}
        fill="none"
        stroke={ink}
        strokeWidth={3}
        strokeLinecap="round"
        strokeDasharray={broken ? '4 14' : undefined}
        style={{ transition: 'stroke-dasharray 0.4s ease' }}
      />
      <rect x={SAFE.x + 150} y={cy - 10} width={100} height={10} rx={5} fill={ink} />
      <rect x={SAFE.x + 150} y={cy + 8} width={70} height={7} rx={3.5} fill={muted} />
    </g>
  )
}

function closureMap(broken: boolean) {
  const cx = SAFE.x + SAFE.w / 2
  const cy = SAFE.y + SAFE.h / 2
  return (
    <g>
      <rect x={SAFE.x} y={SAFE.y} width={SAFE.w} height={SAFE.h} rx={S.radius} fill={chromeFill} stroke={chrome} />
      <path
        d={`M ${cx - 50} ${cy + 10} L ${cx - 20} ${cy - 30} L ${cx + 10} ${cy + 5} L ${cx + 40} ${cy - 20} L ${cx + 55} ${cy + 20}`}
        fill="none"
        stroke={cue}
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={broken ? '6 18' : '28 10'}
        style={{ transition: 'stroke-dasharray 0.4s ease' }}
      />
      <circle cx={cx - 20} cy={cy - 30} r={4} fill={ink} />
      <circle cx={cx + 40} cy={cy - 20} r={4} fill={ink} />
    </g>
  )
}

function closure(broken: boolean = false, demoIndex: number = 0) {
  switch (demoIndex) {
    case 1:
      return closureDropzone(broken)
    case 2:
      return closureProgress(broken)
    case 3:
      return closureAvatar(broken)
    case 4:
      return closureMap(broken)
    default:
      return closureLogo(broken)
  }
}

/* ---------- 04 Continuation — 5 distinct UI patterns ---------- */

function curveOffsets(points: readonly (readonly [number, number])[], count: number, spread: number, broken: boolean) {
  const ys = points.slice(0, count).map((p) => p[1])
  const lo = Math.min(...ys)
  const hi = Math.max(...ys)
  const mid = (lo + hi) / 2
  const scale = hi > lo ? spread / ((hi - lo) / 2) : 0
  const offsets = ys.map((y) => (y - mid) * scale)
  if (!broken) return offsets
  return offsets.map((v, i, arr) => (i % 2 === 0 && i + 1 < arr.length ? arr[i + 1] : i % 2 === 1 ? arr[i - 1] : v))
}

function continuationCarousel(broken: boolean, points: [number, number][]) {
  const offsets = curveOffsets(points, 3, 14, broken)
  const cardW = S.card.w
  const cardH = S.card.h
  const top = SAFE.y + (SAFE.h - cardH) / 2
  const pitch = cardW + 14
  const card = (x: number, dy: number) => (
    <g key={x} style={{ transform: `translateY(${dy}px)`, transition: 'transform 0.4s ease' }}>
      <rect x={x} y={top} width={cardW} height={cardH} rx={S.radius} fill={paper} stroke={chrome} />
      <rect x={x + 10} y={top + 10} width={cardW - 20} height={36} rx={5} fill={chromeFill} />
      <rect x={x + 10} y={top + 54} width={40} height={6} rx={3} fill={muted} />
      <rect x={x + 10} y={top + 66} width={28} height={5} rx={2.5} fill={chrome} />
    </g>
  )
  return (
    <g>
      <clipPath id="rail-clip">
        <rect x={SAFE.x} y={SAFE.y} width={SAFE.w} height={SAFE.h} />
      </clipPath>
      <g clipPath="url(#rail-clip)">
        {card(SAFE.x + 8, offsets[0] ?? 0)}
        {card(SAFE.x + 8 + pitch, offsets[1] ?? 0)}
        {card(SAFE.x + 8 + pitch * 2, offsets[2] ?? 0)}
        {card(SAFE.x + 8 + pitch * 3, offsets[0] ?? 0)}
      </g>
    </g>
  )
}

function continuationTimeline(broken: boolean) {
  const ys = [SAFE.y + 16, SAFE.y + 52, SAFE.y + 88, SAFE.y + 124]
  const order = broken ? [0, 2, 1, 3] : [0, 1, 2, 3]
  const cx = SAFE.x + 48
  return (
    <g>
      {!broken && <line x1={cx} y1={ys[0]} x2={cx} y2={ys[3]} stroke={cue} strokeWidth={2.5} />}
      {order.map((oi, i) => (
        <g key={i}>
          <circle cx={cx} cy={ys[i]} r={6} fill={i === 0 ? cue : paper} stroke={cue} strokeWidth={2} />
          <rect x={SAFE.x + 68} y={ys[i] - 10} width={180} height={20} rx={6} fill={paper} stroke={chrome} />
          <rect x={SAFE.x + 80} y={ys[i] - 3} width={100} height={6} rx={3} fill={muted} />
        </g>
      ))}
    </g>
  )
}

function continuationStepper(broken: boolean) {
  const n = 4
  const span = SAFE.w - 48
  const start = SAFE.x + 24
  const cy = SAFE.y + SAFE.h / 2
  const xs = Array.from({ length: n }, (_, i) => start + (i / (n - 1)) * span)
  return (
    <g>
      {!broken && <line x1={xs[0]} y1={cy} x2={xs[n - 1]} y2={cy} stroke={cue} strokeWidth={3} strokeLinecap="round" />}
      {xs.map((x, i) => (
        <g key={i}>
          <circle cx={x} cy={cy} r={11} fill={i <= 1 && !broken ? cue : paper} stroke={broken ? chrome : cue} strokeWidth={2} />
          <rect x={x - 16} y={cy + 20} width={32} height={5} rx={2.5} fill={muted} />
        </g>
      ))}
    </g>
  )
}

function continuationChart(broken: boolean, points: [number, number][]) {
  const pts = points.slice(0, 5)
  const order = broken ? [0, 2, 1, 4, 3] : [0, 1, 2, 3, 4]
  const mapped = pts.map(([x, y]) => {
    const nx = SAFE.x + ((x - 30) / 270) * SAFE.w
    const ny = SAFE.y + 20 + ((y - 40) / 100) * (SAFE.h - 40)
    return [nx, ny] as [number, number]
  })
  const d = 'M ' + order.map((i) => `${mapped[i][0]} ${mapped[i][1]}`).join(' L ')
  return (
    <g>
      <rect x={SAFE.x} y={SAFE.y} width={SAFE.w} height={SAFE.h} rx={S.radius} fill={paper} stroke={chrome} />
      <path
        d={d}
        fill="none"
        stroke={broken ? muted : cue}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={broken ? '3 8' : undefined}
        style={{ transition: 'stroke 0.4s ease' }}
      />
      {mapped.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={4} fill={ink} />
      ))}
    </g>
  )
}

function continuationBreadcrumb(broken: boolean) {
  const n = 4
  const chipW = 44
  const gap = broken ? 16 : 10
  const chevron = broken ? 0 : 8
  const total = n * chipW + (n - 1) * (gap + chevron)
  let x = SAFE.x + (SAFE.w - total) / 2
  const cy = SAFE.y + SAFE.h / 2
  return (
    <g>
      <rect x={SAFE.x} y={cy - 20} width={SAFE.w} height={40} rx={S.radius} fill={paper} stroke={chrome} />
      {Array.from({ length: n }, (_, i) => {
        const el = (
          <g key={i}>
            <rect x={x} y={cy - 8} width={chipW} height={16} rx={4} fill={i === n - 1 ? ink : chromeFill} />
            {i < n - 1 && !broken && (
              <path
                d={`M ${x + chipW + 3} ${cy - 4} L ${x + chipW + 8} ${cy} L ${x + chipW + 3} ${cy + 4}`}
                fill="none"
                stroke={cue}
                strokeWidth={1.5}
                strokeLinecap="round"
              />
            )}
          </g>
        )
        x += chipW + gap + chevron
        return el
      })}
    </g>
  )
}

function continuation(broken: boolean = false, demoIndex: number = 0) {
  const points = continuationPaths[demoIndex] ?? continuationPaths[0]
  switch (demoIndex) {
    case 1:
      return continuationTimeline(broken)
    case 2:
      return continuationStepper(broken)
    case 3:
      return continuationChart(broken, points)
    case 4:
      return continuationBreadcrumb(broken)
    default:
      return continuationCarousel(broken, points)
  }
}

/* ---------- 05 Common Fate — 4 distinct UI patterns ---------- */

function commonFateSelect(broken: boolean) {
  const row = (y: number, chosenWhenIntact: boolean) => {
    const chosen = chosenWhenIntact && !broken
    return (
      <g>
        <rect
          x={SAFE.x + 20}
          y={y}
          width={SAFE.w - 40}
          height={24}
          rx={5}
          fill={chosen ? chromeFill : paper}
          stroke={chosen ? cue : chrome}
          style={{ transition: 'fill 0.4s ease, stroke 0.4s ease' }}
        />
        <circle cx={SAFE.x + 36} cy={y + 12} r={6} fill={chosen ? cue : chrome} style={{ transition: 'fill 0.4s ease' }} />
        <rect x={SAFE.x + 52} y={y + 8} width={100} height={7} rx={3.5} fill={chosen ? ink : muted} style={{ transition: 'fill 0.4s ease' }} />
      </g>
    )
  }
  return (
    <g>
      {row(SAFE.y + 8, true)}
      {row(SAFE.y + 38, true)}
      {row(SAFE.y + 68, true)}
      {row(SAFE.y + 104, false)}
      {row(SAFE.y + 134, false)}
    </g>
  )
}

function commonFateCards(broken: boolean) {
  const cardW = 64
  const cardH = 80
  const gap = 12
  const count = 4
  const total = count * cardW + (count - 1) * gap
  const origin = SAFE.x + (SAFE.w - total) / 2
  const card = (x: number, moving: boolean) => {
    const dx = moving && !broken ? 8 : 0
    return (
      <g style={{ transform: `translateX(${dx}px)`, transition: 'transform 0.5s ease' }}>
        <rect x={x} y={SAFE.y + 36} width={cardW} height={cardH} rx={S.radius} fill={paper} stroke={moving && !broken ? cue : chrome} />
        <rect x={x + 8} y={SAFE.y + 46} width={cardW - 16} height={28} rx={5} fill={chromeFill} />
        <rect x={x + 8} y={SAFE.y + 84} width={36} height={6} rx={3} fill={muted} />
      </g>
    )
  }
  return (
    <g>
      <clipPath id="fate-cards-clip">
        <rect x={SAFE.x} y={SAFE.y} width={SAFE.w} height={SAFE.h} />
      </clipPath>
      <g clipPath="url(#fate-cards-clip)">
        {card(origin, true)}
        {card(origin + cardW + gap, true)}
        {card(origin + 2 * (cardW + gap), false)}
        {card(origin + 3 * (cardW + gap), false)}
      </g>
    </g>
  )
}

function commonFateCtas(broken: boolean) {
  const btn = (x: number, moving: boolean) => {
    const dy = moving && !broken ? -10 : 0
    return (
      <g style={{ transform: `translateY(${dy}px)`, transition: 'transform 0.45s ease' }}>
        <rect
          x={x}
          y={SAFE.y + SAFE.h / 2 - 14}
          width={80}
          height={28}
          rx={8}
          fill={moving && !broken ? cue : paper}
          stroke={moving && !broken ? cue : chrome}
          style={{ transition: 'fill 0.4s ease, stroke 0.4s ease' }}
        />
        <rect
          x={x + 16}
          y={SAFE.y + SAFE.h / 2 - 3}
          width={48}
          height={6}
          rx={3}
          fill={moving && !broken ? paper : muted}
          style={{ transition: 'fill 0.4s ease' }}
        />
      </g>
    )
  }
  return (
    <g>
      {btn(SAFE.x + 16, true)}
      {btn(SAFE.x + 108, true)}
      {btn(SAFE.x + 200, false)}
    </g>
  )
}

function commonFateHover(broken: boolean) {
  const item = (y: number, hot: boolean) => {
    const on = hot && !broken
    return (
      <g>
        <rect
          x={SAFE.x + 24}
          y={y}
          width={SAFE.w - 48}
          height={28}
          rx={6}
          fill={on ? chromeFill : paper}
          stroke={on ? cue : chrome}
          style={{ transition: 'fill 0.4s ease, stroke 0.4s ease' }}
        />
        <rect x={SAFE.x + 40} y={y + 10} width={120} height={7} rx={3.5} fill={on ? ink : muted} style={{ transition: 'fill 0.4s ease' }} />
        <rect x={SAFE.x + SAFE.w - 72} y={y + 8} width={24} height={12} rx={4} fill={on ? cue : chrome} style={{ transition: 'fill 0.4s ease' }} />
      </g>
    )
  }
  return (
    <g>
      {item(SAFE.y + 16, true)}
      {item(SAFE.y + 52, true)}
      {item(SAFE.y + 88, true)}
      {item(SAFE.y + 124, false)}
    </g>
  )
}

function commonFate(broken: boolean = false, demoIndex: number = 0) {
  switch (demoIndex) {
    case 1:
      return commonFateCards(broken)
    case 2:
      return commonFateCtas(broken)
    case 3:
      return commonFateHover(broken)
    default:
      return commonFateSelect(broken)
  }
}

/* ---------- 06 Figure / Ground — 5 distinct UI patterns ---------- */

function figureGroundModal(broken: boolean) {
  return (
    <g>
      <rect x={SAFE.x} y={SAFE.y} width={SAFE.w} height={SAFE.h} rx={S.radius} fill={chromeFill} />
      <rect x={SAFE.x + 16} y={SAFE.y + 14} width={100} height={7} rx={3.5} fill={chrome} />
      <rect x={SAFE.x + 16} y={SAFE.y + 28} width={160} height={5} rx={2.5} fill={chrome} />
      <rect
        x={SAFE.x}
        y={SAFE.y}
        width={SAFE.w}
        height={SAFE.h}
        rx={S.radius}
        fill={ink}
        opacity={broken ? 0 : 0.4}
        style={{ transition: 'opacity 0.4s ease' }}
      />
      <rect x={SAFE.x + 56} y={SAFE.y + 36} width={180} height={80} rx={10} fill={paper} stroke={chrome} />
      <rect x={SAFE.x + 72} y={SAFE.y + 52} width={80} height={8} rx={4} fill={ink} />
      <rect x={SAFE.x + 72} y={SAFE.y + 68} width={120} height={6} rx={3} fill={muted} />
      <rect x={SAFE.x + 72} y={SAFE.y + 88} width={56} height={14} rx={5} fill={cue} />
    </g>
  )
}

function figureGroundSheet(broken: boolean) {
  return (
    <g>
      <rect x={SAFE.x} y={SAFE.y} width={SAFE.w} height={SAFE.h} rx={S.radius} fill={chromeFill} />
      <rect x={SAFE.x + 20} y={SAFE.y + 16} width={120} height={7} rx={3.5} fill={chrome} />
      <rect
        x={SAFE.x}
        y={SAFE.y}
        width={SAFE.w}
        height={SAFE.h}
        rx={S.radius}
        fill={ink}
        opacity={broken ? 0 : 0.35}
        style={{ transition: 'opacity 0.4s ease' }}
      />
      <rect
        x={SAFE.x + 20}
        y={broken ? SAFE.y + 100 : SAFE.y + 56}
        width={SAFE.w - 40}
        height={broken ? 52 : 96}
        rx={12}
        fill={paper}
        stroke={chrome}
        style={{ transition: 'y 0.4s ease, height 0.4s ease' }}
      />
      <rect x={SAFE.x + SAFE.w / 2 - 16} y={broken ? SAFE.y + 108 : SAFE.y + 64} width={32} height={4} rx={2} fill={chrome} />
      <rect x={SAFE.x + 40} y={broken ? SAFE.y + 120 : SAFE.y + 80} width={100} height={8} rx={4} fill={ink} />
    </g>
  )
}

function figureGroundToast(broken: boolean) {
  return (
    <g>
      <rect x={SAFE.x} y={SAFE.y} width={SAFE.w} height={SAFE.h} rx={S.radius} fill={chromeFill} stroke={chrome} />
      <rect x={SAFE.x + 16} y={SAFE.y + 16} width={140} height={7} rx={3.5} fill={chrome} />
      <rect x={SAFE.x + 16} y={SAFE.y + 32} width={200} height={5} rx={2.5} fill={chrome} />
      <rect x={SAFE.x + 16} y={SAFE.y + 48} width={180} height={5} rx={2.5} fill={chrome} />
      <rect
        x={SAFE.x + 48}
        y={broken ? SAFE.y + 110 : SAFE.y + 96}
        width={196}
        height={40}
        rx={10}
        fill={paper}
        stroke={broken ? chrome : cue}
        strokeWidth={broken ? 1 : 2}
        style={{ transition: 'y 0.4s ease, stroke 0.4s ease' }}
      />
      <rect x={SAFE.x + 64} y={broken ? SAFE.y + 124 : SAFE.y + 110} width={120} height={7} rx={3.5} fill={ink} style={{ transition: 'y 0.4s ease' }} />
    </g>
  )
}

function figureGroundFab(broken: boolean) {
  return (
    <g>
      <rect x={SAFE.x} y={SAFE.y} width={SAFE.w} height={SAFE.h} rx={S.radius} fill={chromeFill} stroke={chrome} />
      <path
        d={`M ${SAFE.x + 20} ${SAFE.y + 100} L ${SAFE.x + 80} ${SAFE.y + 40} L ${SAFE.x + 160} ${SAFE.y + 70} L ${SAFE.x + 240} ${SAFE.y + 30} L ${SAFE.x + 280} ${SAFE.y + 90}`}
        fill="none"
        stroke={chrome}
        strokeWidth={2}
      />
      <circle
        cx={SAFE.x + SAFE.w - 36}
        cy={SAFE.y + SAFE.h - 36}
        r={broken ? 14 : 20}
        fill={broken ? chrome : cue}
        style={{ transition: 'r 0.4s ease, fill 0.4s ease' }}
      />
      <path
        d={`M ${SAFE.x + SAFE.w - 36} ${SAFE.y + SAFE.h - 44} v 16 M ${SAFE.x + SAFE.w - 44} ${SAFE.y + SAFE.h - 36} h 16`}
        stroke={paper}
        strokeWidth={2.5}
        strokeLinecap="round"
        opacity={broken ? 0.4 : 1}
      />
    </g>
  )
}

function figureGroundCard(broken: boolean) {
  return (
    <g>
      <rect x={SAFE.x} y={SAFE.y} width={SAFE.w} height={SAFE.h} rx={S.radius} fill={chromeFill} />
      <rect x={SAFE.x + 16} y={SAFE.y + 14} width={100} height={6} rx={3} fill={chrome} />
      <rect x={SAFE.x + 16} y={SAFE.y + 28} width={160} height={5} rx={2.5} fill={chrome} />
      <rect
        x={SAFE.x + 40}
        y={SAFE.y + 44}
        width={212}
        height={90}
        rx={10}
        fill={paper}
        stroke={broken ? chrome : cue}
        strokeWidth={broken ? 1 : 2}
        style={{
          filter: broken ? undefined : 'drop-shadow(0 6px 12px rgba(0,0,0,0.12))',
          transition: 'stroke 0.4s ease',
        }}
      />
      <rect x={SAFE.x + 56} y={SAFE.y + 60} width={90} height={8} rx={4} fill={ink} />
      <rect x={SAFE.x + 56} y={SAFE.y + 78} width={140} height={6} rx={3} fill={muted} />
      <rect x={SAFE.x + 56} y={SAFE.y + 100} width={56} height={14} rx={5} fill={cue} />
    </g>
  )
}

function figureGround(broken: boolean = false, demoIndex: number = 0) {
  switch (demoIndex) {
    case 1:
      return figureGroundSheet(broken)
    case 2:
      return figureGroundToast(broken)
    case 3:
      return figureGroundFab(broken)
    case 4:
      return figureGroundCard(broken)
    default:
      return figureGroundModal(broken)
  }
}

/* ---------- 07 Symmetry — 4 distinct UI patterns ---------- */

function symmetrySplit(broken: boolean, rowsN: number) {
  const panel = (x: number, w: number, h: number, y: number) => {
    const lines = Array.from({ length: Math.min(rowsN, 3) }, (_, i) => (
      <rect key={i} x={x + 14} y={y + 40 + i * 14} width={(w - 28) * (i === 2 ? 0.65 : 1)} height={6} rx={3} fill={i === 0 ? muted : chrome} />
    ))
    return (
      <g>
        <rect x={x} y={y} width={w} height={h} rx={S.radius} fill={paper} stroke={chrome} />
        <rect x={x + 14} y={y + 12} width={w - 28} height={22} rx={5} fill={chromeFill} />
        {lines}
      </g>
    )
  }
  const h = S.panel
  const y = SAFE.y + (SAFE.h - h) / 2
  const w = 110
  return (
    <g>
      {panel(SAFE.x + 20, w, h, y)}
      {broken ? panel(SAFE.x + 170, 88, 72, y + 14) : panel(SAFE.x + 162, w, h, y)}
      <line
        x1={SAFE.x + SAFE.w / 2}
        y1={SAFE.y + 8}
        x2={SAFE.x + SAFE.w / 2}
        y2={SAFE.y + SAFE.h - 8}
        stroke={cue}
        strokeWidth={1.5}
        strokeDasharray="3 4"
        opacity={broken ? 0.25 : 1}
        style={{ transition: 'opacity 0.4s ease' }}
      />
    </g>
  )
}

function symmetrySettings(broken: boolean) {
  const row = (y: number, mirror: boolean) => (
    <g>
      <rect x={SAFE.x + 24} y={y} width={SAFE.w - 48} height={28} rx={6} fill={paper} stroke={chrome} />
      <rect x={SAFE.x + 40} y={y + 10} width={80} height={7} rx={3.5} fill={muted} />
      <rect
        x={SAFE.x + SAFE.w - 72}
        y={y + 7}
        width={32}
        height={14}
        rx={7}
        fill={mirror && !broken ? cue : chrome}
        style={{ transition: 'fill 0.4s ease' }}
      />
    </g>
  )
  return (
    <g>
      {row(SAFE.y + 20, true)}
      {row(SAFE.y + 56, true)}
      {row(SAFE.y + 92, !broken)}
      {row(SAFE.y + 128, true)}
    </g>
  )
}

function symmetryBeforeAfter(broken: boolean) {
  const half = (SAFE.w - 16) / 2
  const h = 110
  const y = SAFE.y + (SAFE.h - h) / 2
  return (
    <g>
      <rect x={SAFE.x} y={y} width={half} height={h} rx={S.radius} fill={paper} stroke={chrome} />
      <rect x={SAFE.x + 12} y={y + 16} width={half - 24} height={50} rx={5} fill={chromeFill} />
      <rect x={SAFE.x + 12} y={y + 78} width={60} height={6} rx={3} fill={muted} />
      <rect
        x={SAFE.x + half + 16}
        y={broken ? y + 12 : y}
        width={broken ? half - 20 : half}
        height={broken ? h - 24 : h}
        rx={S.radius}
        fill={paper}
        stroke={chrome}
        style={{ transition: 'all 0.4s ease' }}
      />
      <rect x={SAFE.x + half + 28} y={broken ? y + 28 : y + 16} width={half - 40} height={50} rx={5} fill={chromeFill} />
      <line
        x1={SAFE.x + half + 8}
        y1={y}
        x2={SAFE.x + half + 8}
        y2={y + h}
        stroke={cue}
        strokeWidth={2}
        opacity={broken ? 0.25 : 1}
      />
    </g>
  )
}

function symmetryPricing(broken: boolean, rowsN: number) {
  const panel = (x: number, y: number, w: number, h: number) => {
    const ticks = Array.from({ length: Math.min(rowsN, 3) }, (_, i) => (
      <rect key={i} x={x + 12} y={y + h - 28 + i * 8} width={(w - 24) * (0.9 - i * 0.15)} height={5} rx={2.5} fill={i === 0 ? muted : chrome} />
    ))
    return (
      <g>
        <rect x={x} y={y} width={w} height={h} rx={S.radius} fill={paper} stroke={chrome} />
        <rect x={x + 12} y={y + 12} width={w - 24} height={h - 48} rx={5} fill={chromeFill} />
        {ticks}
      </g>
    )
  }
  return (
    <g>
      {panel(SAFE.x + 40, SAFE.y + 8, 212, 56)}
      {broken ? panel(SAFE.x + 56, SAFE.y + 88, 180, 44) : panel(SAFE.x + 40, SAFE.y + 80, 212, 56)}
      <line
        x1={SAFE.x + 20}
        y1={SAFE.y + SAFE.h / 2}
        x2={SAFE.x + SAFE.w - 20}
        y2={SAFE.y + SAFE.h / 2}
        stroke={cue}
        strokeWidth={1.5}
        strokeDasharray="3 4"
        opacity={broken ? 0.25 : 1}
      />
    </g>
  )
}

function symmetry(broken: boolean = false, demoIndex: number = 0) {
  const rowsN = symmetryRows[demoIndex] ?? 3
  switch (demoIndex) {
    case 1:
      return symmetrySettings(broken)
    case 2:
      return symmetryBeforeAfter(broken)
    case 3:
      return symmetryAxis[demoIndex] === 'h' ? symmetryPricing(broken, rowsN) : symmetrySplit(broken, rowsN)
    default:
      return symmetryAxis[demoIndex] === 'h' ? symmetryPricing(broken, rowsN) : symmetrySplit(broken, rowsN)
  }
}

/* ---------- 08 Common Region — 4 distinct UI patterns ---------- */

function commonRegionCards(broken: boolean, numGroups: number) {
  const gap = 14
  const w = (SAFE.w - gap * (numGroups - 1)) / numGroups
  const h = 100
  const top = SAFE.y + (SAFE.h - h) / 2
  return (
    <g>
      {Array.from({ length: numGroups }, (_, i) => {
        const x = SAFE.x + i * (w + gap)
        return (
          <g key={i}>
            <rect
              x={x}
              y={top}
              width={w}
              height={h}
              rx={S.radius}
              fill={broken ? 'none' : paper}
              stroke={broken ? 'none' : cue}
              strokeWidth={1.5}
              style={{ transition: 'fill 0.4s ease, stroke 0.4s ease' }}
            />
            <rect x={x + 12} y={top + 16} width={Math.min(48, w - 24)} height={7} rx={3.5} fill={ink} />
            <rect x={x + 12} y={top + 32} width={Math.min(36, w - 24)} height={5} rx={2.5} fill={muted} />
            <rect x={x + 12} y={top + h - 28} width={Math.min(48, w - 24)} height={12} rx={4} fill={chromeFill} />
          </g>
        )
      })}
    </g>
  )
}

function commonRegionSidebar(broken: boolean, numGroups: number) {
  const gap = 10
  const h = (SAFE.h - gap * (numGroups - 1)) / numGroups
  const sideW = 200
  const x = SAFE.x + (SAFE.w - sideW) / 2
  return (
    <g>
      {Array.from({ length: numGroups }, (_, i) => {
        const y = SAFE.y + i * (h + gap)
        return (
          <g key={i}>
            <rect
              x={x}
              y={y}
              width={sideW}
              height={h}
              rx={S.radius}
              fill={broken ? 'none' : paper}
              stroke={broken ? 'none' : cue}
              strokeWidth={1.5}
              style={{ transition: 'fill 0.4s ease, stroke 0.4s ease' }}
            />
            <rect x={x + 14} y={y + h / 2 - 3} width={80} height={6} rx={3} fill={ink} />
            <rect x={x + sideW - 36} y={y + h / 2 - 5} width={20} height={10} rx={5} fill={chromeFill} />
          </g>
        )
      })}
    </g>
  )
}

function commonRegionFilters(broken: boolean) {
  return (
    <g>
      <rect
        x={SAFE.x}
        y={SAFE.y + 20}
        width={SAFE.w}
        height={112}
        rx={S.radius}
        fill={broken ? 'none' : paper}
        stroke={broken ? 'none' : cue}
        strokeWidth={1.5}
        style={{ transition: 'fill 0.4s ease, stroke 0.4s ease' }}
      />
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={SAFE.x + 20 + (i % 2) * 130}
          y={SAFE.y + 40 + Math.floor(i / 2) * 36}
          width={100}
          height={24}
          rx={12}
          fill={chromeFill}
          stroke={chrome}
        />
      ))}
    </g>
  )
}

function commonRegionSettings(broken: boolean) {
  const section = (y: number, rows: number) => (
    <g>
      <rect
        x={SAFE.x + 24}
        y={y}
        width={SAFE.w - 48}
        height={16 + rows * 22}
        rx={S.radius}
        fill={broken ? 'none' : paper}
        stroke={broken ? 'none' : cue}
        strokeWidth={1.5}
        style={{ transition: 'fill 0.4s ease, stroke 0.4s ease' }}
      />
      {Array.from({ length: rows }, (_, i) => (
        <rect key={i} x={SAFE.x + 40} y={y + 10 + i * 22} width={140} height={8} rx={4} fill={muted} />
      ))}
    </g>
  )
  return (
    <g>
      {section(SAFE.y + 8, 2)}
      {section(SAFE.y + 72, 3)}
    </g>
  )
}

function commonRegion(broken: boolean = false, demoIndex: number = 0) {
  const numGroups = commonRegionGroups[demoIndex]?.length ?? 3
  switch (demoIndex) {
    case 1:
      return commonRegionSidebar(broken, numGroups)
    case 2:
      return commonRegionFilters(broken)
    case 3:
      return commonRegionSettings(broken)
    default:
      return commonRegionIsVertical[demoIndex]
        ? commonRegionSidebar(broken, numGroups)
        : commonRegionCards(broken, numGroups)
  }
}

/* ---------- 09 Connectedness — 4 distinct UI patterns ---------- */

function connectednessStepper(broken: boolean) {
  const cx = [SAFE.x + 28, SAFE.x + 100, SAFE.x + 172, SAFE.x + 244]
  const cy = SAFE.y + SAFE.h / 2
  return (
    <g>
      {!broken && (
        <>
          <line x1={cx[0]} y1={cy} x2={cx[3]} y2={cy} stroke={chrome} strokeWidth={3} />
          <line x1={cx[0]} y1={cy} x2={cx[1]} y2={cy} stroke={cue} strokeWidth={3} />
        </>
      )}
      {cx.map((x, i) => (
        <g key={i}>
          <circle cx={x} cy={cy} r={11} fill={i < 2 && !broken ? cue : paper} stroke={i < 2 && !broken ? cue : chrome} strokeWidth={2} />
          <rect x={x - 16} y={cy + 20} width={32} height={5} rx={2.5} fill={muted} />
        </g>
      ))}
    </g>
  )
}

function connectednessBreadcrumb(broken: boolean) {
  const xs = [SAFE.x + 36, SAFE.x + 110, SAFE.x + 184, SAFE.x + 258]
  const cy = SAFE.y + SAFE.h / 2
  return (
    <g>
      {xs.map((x, i) => (
        <g key={i}>
          <rect x={x - 24} y={cy - 10} width={48} height={20} rx={5} fill={i === xs.length - 1 ? ink : chromeFill} stroke={chrome} />
          {i < xs.length - 1 && !broken && (
            <line x1={x + 26} y1={cy} x2={xs[i + 1] - 26} y2={cy} stroke={cue} strokeWidth={2} />
          )}
        </g>
      ))}
    </g>
  )
}

function connectednessRows(broken: boolean) {
  const row = (y: number, linked: boolean) => (
    <g>
      <rect x={SAFE.x + 24} y={y} width={SAFE.w - 48} height={28} rx={6} fill={paper} stroke={chrome} />
      <circle cx={SAFE.x + 44} cy={y + 14} r={7} fill={linked && !broken ? cue : chrome} />
      <rect x={SAFE.x + 60} y={y + 10} width={120} height={7} rx={3.5} fill={muted} />
      {linked && !broken && (
        <line x1={SAFE.x + 44} y1={y + 28} x2={SAFE.x + 44} y2={y + 36} stroke={cue} strokeWidth={2} />
      )}
    </g>
  )
  return (
    <g>
      {row(SAFE.y + 16, true)}
      {row(SAFE.y + 52, true)}
      {row(SAFE.y + 88, false)}
      {row(SAFE.y + 124, false)}
    </g>
  )
}

function connectednessNodes(broken: boolean) {
  const dots: [number, number][] = [
    [SAFE.x + 40, SAFE.y + 40],
    [SAFE.x + 120, SAFE.y + 100],
    [SAFE.x + 170, SAFE.y + 40],
    [SAFE.x + 250, SAFE.y + 100],
    [SAFE.x + 280, SAFE.y + 40],
  ]
  const pairs: [number, number][] = [
    [0, 1],
    [2, 3],
    [3, 4],
  ]
  return (
    <g>
      {!broken &&
        pairs.map(([a, b], i) => (
          <line key={i} x1={dots[a][0]} y1={dots[a][1]} x2={dots[b][0]} y2={dots[b][1]} stroke={cue} strokeWidth={3} />
        ))}
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={9} fill={i % 2 === 0 ? ink : cue} />
      ))}
    </g>
  )
}

function connectedness(broken: boolean = false, demoIndex: number = 0) {
  switch (demoIndex) {
    case 1:
      return connectednessBreadcrumb(broken)
    case 2:
      return connectednessRows(broken)
    case 3:
      return connectednessNodes(broken)
    default:
      return connectednessStepper(broken)
  }
}

const registry: Record<string, (broken?: boolean, demoIndex?: number) => ReactElement> = {
  proximity,
  similarity,
  closure,
  continuation,
  'common-fate': commonFate,
  'figure-ground': figureGround,
  symmetry,
  'common-region': commonRegion,
  connectedness,
}

const annotations: Record<string, () => ReactElement> = {
  proximity: () => callout(SAFE.x + 4, SAFE.y + 48, 120, 56, 'Group 1', cue),
  similarity: () => callout(SAFE.x + 8, SAFE.y + 48, 100, 56, 'Same trait', cue),
  closure: () => callout(SAFE.x + 20, SAFE.y + 36, 100, 80, 'Mind closes gaps', cue),
  continuation: () => callout(SAFE.x + 4, SAFE.y + 20, SAFE.w - 8, SAFE.h - 40, 'Eye follows the path', cue),
  'common-fate': () => callout(SAFE.x + 12, SAFE.y + 4, SAFE.w - 24, 90, 'Moving together', cue),
  'figure-ground': () => (
    <g>
      {callout(SAFE.x + 52, SAFE.y + 32, 188, 88, 'Figure', cue)}
      <text x={SAFE.x + 24} y={SAFE.y + 18} fontSize={8} fontWeight={700} fill={paper} style={{ textTransform: 'uppercase', letterSpacing: '0.04em' }}>
        Ground
      </text>
    </g>
  ),
  symmetry: () => callout(SAFE.x + 12, SAFE.y + 16, SAFE.w - 24, SAFE.h - 32, 'Mirrored halves', cue),
  'common-region': () => callout(SAFE.x + 4, SAFE.y + 20, SAFE.w - 8, 112, 'Grouped by the border', cue),
  connectedness: () => callout(SAFE.x + 16, SAFE.y + SAFE.h / 2 - 20, SAFE.w - 32, 40, 'One connected path', cue),
}

export function Mock({
  slug,
  label,
  annotated = false,
  broken = false,
  demoIndex,
}: {
  slug: string
  label: string
  annotated?: boolean
  broken?: boolean
  demoIndex?: number
}) {
  const fn = registry[slug]
  if (!fn) return null
  const overlay = annotated ? annotations[slug]?.() : null
  return wrap(
    label,
    <>
      {fn(broken, demoIndex)}
      {overlay}
    </>,
  )
}