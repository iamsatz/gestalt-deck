'use client'

import { useState } from 'react'

/* ============================================================
   Parameterized interactive examples.
   Each principle exposes a small set of *distinct* variants —
   length matches the unique UI mock applications, not a padded 10.
   A variant renders SVG children given `broken` (cue removed).
   ============================================================ */

export type Variant = {
  prompt: string
  learn: string
  build: (broken: boolean) => React.ReactNode
}

const VB = '0 0 340 200'

const INK = 'var(--ink)'
const OCHRE = 'var(--ochre)'
const WASH2 = 'var(--wash-2)'
const MUTED = 'var(--muted)'

/* ---------- helpers ---------- */

// Row of dots split into groups. broken => even spacing. Gap sizes are
// computed from the available span so the pattern always fits inside the
// viewBox — a fixed pixel gap overflowed tall vertical layouts with 7-8 dots.
function proximityRow(groupSizes: number[], broken: boolean, y = 100, vertical = false) {
  const total = groupSizes.reduce((a, b) => a + b, 0)
  const span = vertical ? 140 : 280
  const start = vertical ? 30 : 30
  const nodes: React.ReactNode[] = []
  if (broken) {
    for (let i = 0; i < total; i++) {
      const t = total === 1 ? 0.5 : i / (total - 1)
      const p = start + t * span
      nodes.push(
        <circle
          key={i}
          cx={vertical ? y : p}
          cy={vertical ? p : y}
          r={8}
          fill={INK}
          style={{ transition: 'cx 0.45s ease, cy 0.45s ease' }}
        />,
      )
    }
    return nodes
  }
  // groupGap is 2x gap; solve for gap so the last dot lands exactly at
  // start + span regardless of dot count or orientation.
  const numGroups = groupSizes.length
  const totalUnits = total - 1 + (numGroups - 1)
  const gap = span / Math.max(1, totalUnits)
  const groupGap = gap * 2
  let x = start
  let idx = 0
  groupSizes.forEach((size, gi) => {
    for (let i = 0; i < size; i++) {
      const p = x
      nodes.push(
        <circle
          key={idx}
          cx={vertical ? y : p}
          cy={vertical ? p : y}
          r={8}
          fill={INK}
          style={{ transition: 'cx 0.45s ease, cy 0.45s ease' }}
        />,
      )
      x += gap
      idx++
    }
    if (gi < groupSizes.length - 1) x += groupGap - gap
  })
  return nodes
}

// Grid where a trait encodes columns/rows. broken => trait removed.
// axis 'row' marks alternating rows instead of alternating columns —
// similarity groups whichever axis shares the trait, not just columns.
function similarityGrid(
  broken: boolean,
  opts: { cols: number; rows: number; by: 'colour' | 'size' | 'fillMode'; axis?: 'col' | 'row' },
) {
  const { cols, rows, by, axis = 'col' } = opts
  const nodes: React.ReactNode[] = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = 40 + c * ((260) / (cols - 1 || 1))
      const y = 40 + r * ((120) / (rows - 1 || 1))
      const grouped = axis === 'row' ? r % 2 === 1 : c % 2 === 1
      const on = !broken && grouped
      const fill = by === 'colour' ? (on ? OCHRE : INK) : INK
      const rad = by === 'size' ? (on ? 11 : 6) : 8
      nodes.push(
        by === 'fillMode' ? (
          <circle
            key={`${r}-${c}`}
            cx={x}
            cy={y}
            r={8}
            fill={on ? 'none' : INK}
            stroke={INK}
            strokeWidth={2}
            style={{ transition: 'fill 0.4s ease' }}
          />
        ) : (
          <circle
            key={`${r}-${c}`}
            cx={x}
            cy={y}
            r={rad}
            fill={fill}
            style={{ transition: 'fill 0.4s ease, r 0.4s ease' }}
          />
        ),
      )
    }
  }
  return nodes
}

// A shape drawn with gaps. broken => gaps widen past closure.
function closureShape(broken: boolean, kind: string) {
  const dash = broken ? '8 34' : '26 10'
  const common = {
    fill: 'none',
    stroke: INK,
    strokeWidth: 7,
    strokeLinecap: 'round' as const,
    strokeDasharray: dash,
    style: { transition: 'stroke-dasharray 0.45s ease' },
  }
  switch (kind) {
    case 'square':
      return <rect x={120} y={50} width={100} height={100} rx={6} {...common} />
    case 'triangle':
      return <path d="M 170 46 L 232 152 L 108 152 Z" {...common} />
    case 'diamond':
      return <path d="M 170 44 L 236 100 L 170 156 L 104 100 Z" {...common} />
    case 'pill':
      return <rect x={90} y={72} width={160} height={56} rx={28} {...common} />
    case 'heart':
      return (
        <path
          d="M 170 148 C 120 112 108 86 128 70 C 146 56 170 76 170 86 C 170 76 194 56 212 70 C 232 86 220 112 170 148 Z"
          {...common}
        />
      )
    case 'star':
      return (
        <path
          d="M170 46 L188 90 L236 94 L199 124 L211 170 L170 144 L129 170 L141 124 L104 94 L152 90 Z"
          {...common}
        />
      )
    case 'hex':
      return <path d="M170 46 L224 78 L224 142 L170 174 L116 142 L116 78 Z" {...common} />
    default: // circle
      return <circle cx={170} cy={100} r={48} {...common} />
  }
}

// A path the eye continues. broken => order scrambled.
function continuationPath(broken: boolean, pts: [number, number][]) {
  const order = broken ? scramble(pts.length) : pts.map((_, i) => i)
  const d = 'M ' + order.map((i) => `${pts[i][0]} ${pts[i][1]}`).join(' L ')
  return (
    <>
      <path
        d={d}
        fill="none"
        stroke={broken ? 'var(--bad)' : OCHRE}
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={broken ? '3 9' : undefined}
        style={{ transition: 'stroke 0.4s ease' }}
      />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={8} fill={INK} />
      ))}
    </>
  )
}

function scramble(n: number) {
  // fixed pseudo-scramble that is not monotonic
  const arr = Array.from({ length: n }, (_, i) => i)
  for (let i = 0; i < n; i += 2) {
    if (i + 1 < n) [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]]
  }
  return arr
}

// Flock: subset shares motion. broken => motion stops.
function commonFate(broken: boolean, dir: { dx: number; dy: number }, flockN: number) {
  const flock: [number, number][] = Array.from({ length: flockN }, (_, i) => [
    60 + (i % 3) * 26,
    60 + Math.floor(i / 3) * 30,
  ])
  const others: [number, number][] = [
    [210, 54],
    [268, 102],
    [300, 58],
    [244, 150],
    [200, 130],
    [300, 142],
  ]
  return (
    <>
      {others.map(([x, y], i) => (
        <circle key={`o-${i}`} cx={x} cy={y} r={8} fill={INK} opacity={0.45} />
      ))}
      {flock.map(([x, y], i) => (
        <circle
          key={`f-${i}`}
          cx={x}
          cy={y}
          r={8}
          fill={OCHRE}
          style={
            !broken
              ? ({
                  animation: `gd-drift 2.2s ease-in-out ${i * 0.06}s infinite`,
                  ['--dx' as string]: `${dir.dx}px`,
                  ['--dy' as string]: `${dir.dy}px`,
                } as React.CSSProperties)
              : undefined
          }
        />
      ))}
    </>
  )
}

// Figure/ground swap.
function figureGround(broken: boolean, kind: string) {
  const bg = broken ? INK : WASH2
  const fg = broken ? WASH2 : INK
  const shape =
    kind === 'circle'
      ? <circle cx={170} cy={100} r={46} fill={fg} style={{ transition: 'fill 0.4s ease' }} />
      : kind === 'square'
        ? <rect x={124} y={54} width={92} height={92} rx={8} fill={fg} style={{ transition: 'fill 0.4s ease' }} />
        : kind === 'triangle'
          ? <path d="M 170 50 L 226 148 L 114 148 Z" fill={fg} style={{ transition: 'fill 0.4s ease' }} />
          : (
            <path
              d="M 140 50 L 200 50 L 200 60 C 200 80 182 84 181 102 C 180 120 198 134 198 142 L 142 142 C 142 134 160 120 159 102 C 158 84 140 80 140 60 Z"
              fill={fg}
              style={{ transition: 'fill 0.4s ease' }}
            />
          )
  return (
    <>
      <rect x={80} y={40} width={180} height={120} rx={8} fill={bg} style={{ transition: 'fill 0.4s ease' }} />
      {shape}
    </>
  )
}

// Mirrored chevron pairs. broken => mismatched. axis 'h' mirrors across a
// horizontal line (top/bottom) instead of the default vertical line
// (left/right) — same balance rule, rotated 90°.
function symmetry(broken: boolean, rowsN: number, axis: 'v' | 'h' = 'v') {
  const arm = 18
  if (axis === 'h') {
    const cols = Array.from({ length: rowsN }, (_, i) => 60 + i * (220 / Math.max(1, rowsN - 1)))
    const ty = 60
    const by = 140
    return cols.map((x, i) => {
      const top = `M ${x - arm} ${ty - arm} L ${x} ${ty} L ${x + arm} ${ty - arm}`
      const bottom = broken
        ? `M ${x - arm} ${by - arm} L ${x} ${by} L ${x + arm} ${by - arm}`
        : `M ${x - arm} ${by + arm} L ${x} ${by} L ${x + arm} ${by + arm}`
      return (
        <g key={i}>
          <path d={top} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          <path
            d={bottom}
            fill="none"
            stroke={broken ? MUTED : OCHRE}
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ transition: 'stroke 0.4s ease' }}
          />
        </g>
      )
    })
  }
  const rows = Array.from({ length: rowsN }, (_, i) => 50 + i * (100 / Math.max(1, rowsN - 1)))
  return rows.map((y, i) => {
    const lx = 130
    const rx = 210
    const left = `M ${lx - arm} ${y - arm} L ${lx} ${y} L ${lx - arm} ${y + arm}`
    const right = broken
      ? `M ${rx - arm} ${y - arm} L ${rx} ${y} L ${rx - arm} ${y + arm}`
      : `M ${rx + arm} ${y - arm} L ${rx} ${y} L ${rx + arm} ${y + arm}`
    return (
      <g key={i}>
        <path d={left} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        <path
          d={right}
          fill="none"
          stroke={broken ? MUTED : OCHRE}
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ transition: 'stroke 0.4s ease' }}
        />
      </g>
    )
  })
}

// Enclosed regions. broken => borders removed. vertical => fences stack
// top-to-bottom instead of sitting side by side.
function commonRegion(broken: boolean, groups: number[], vertical: boolean = false) {
  const total = groups.reduce((a, b) => a + b, 0)
  const step = 112 / Math.max(1, total - 1)
  const xs = Array.from({ length: total }, (_, i) => 34 + i * step * (272 / 112))
  const ys = Array.from({ length: total }, (_, i) => 40 + i * step)
  const rects: React.ReactNode[] = []
  if (!broken) {
    let idx = 0
    groups.forEach((size, gi) => {
      const a = idx
      const b = idx + size - 1
      rects.push(
        vertical ? (
          <rect
            key={gi}
            x={130}
            y={ys[a] - 16}
            width={80}
            height={ys[b] - ys[a] + 32}
            rx={12}
            fill={WASH2}
            stroke={OCHRE}
            strokeWidth={2}
          />
        ) : (
          <rect
            key={gi}
            x={xs[a] - 16}
            y={74}
            width={xs[b] - xs[a] + 32}
            height={52}
            rx={12}
            fill={WASH2}
            stroke={OCHRE}
            strokeWidth={2}
          />
        ),
      )
      idx += size
    })
  }
  return (
    <>
      {rects}
      {Array.from({ length: total }, (_, i) =>
        vertical ? (
          <circle key={i} cx={170} cy={ys[i]} r={8} fill={INK} />
        ) : (
          <circle key={i} cx={xs[i]} cy={100} r={8} fill={INK} />
        ),
      )}
    </>
  )
}

// Nodes joined by lines. broken => lines removed.
function connectedness(broken: boolean, pairs: [number, number][], dots: [number, number][]) {
  return (
    <>
      {!broken &&
        pairs.map(([a, b], i) => (
          <line key={i} x1={dots[a][0]} y1={dots[a][1]} x2={dots[b][0]} y2={dots[b][1]} stroke={INK} strokeWidth={4} />
        ))}
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={9} fill={i % 2 === 0 ? INK : OCHRE} />
      ))}
    </>
  )
}

/* ---------- per-principle variant tables (distinct scenarios only) ---------- */

export const proximityPatterns: number[][] = [
  [2, 2, 2], // chip groups
  [3, 3], // form clusters
  [1, 3], // nav / logo gap
  [2, 3, 2], // list sections
  [3, 3], // footer columns
]
export const proximityVertical = [false, true, false, true, false]
const proximityPrompts = [
  'Chip groups on a toolbar',
  'Form field clusters',
  'Logo pulled apart from nav links',
  'List sections split by gaps',
  'Footer columns with wide gutters',
]

export const similarityConfigs: { cols: number; rows: number; by: 'colour' | 'size' | 'fillMode'; axis?: 'col' | 'row' }[] = [
  { cols: 6, rows: 3, by: 'colour' },
  { cols: 5, rows: 3, by: 'size' },
  { cols: 4, rows: 4, by: 'fillMode', axis: 'row' },
  { cols: 5, rows: 3, by: 'colour', axis: 'row' },
  { cols: 6, rows: 3, by: 'fillMode' },
]
const similarityPrompts = [
  'Colour marks the tool sets',
  'Size marks the icons',
  'Filled vs hollow, by row',
  'Matching colour badges',
  'Hollow vs solid filter chips',
]

const closureKinds = ['circle', 'square', 'pill', 'diamond', 'triangle']
const closurePrompts = [
  'A gapped logo ring',
  'A dashed drop zone',
  'A progress ring with a gap',
  'A cropped avatar outline',
  'A map path with missing strokes',
]

export const continuationPaths: [number, number][][] = [
  [[30, 140], [95, 100], [160, 82], [225, 100], [300, 140]],
  [[170, 40], [135, 75], [185, 100], [135, 130], [170, 160]],
  [[40, 100], [100, 100], [160, 100], [220, 100], [300, 100]],
  [[40, 140], [100, 90], [160, 110], [220, 60], [300, 80]],
  [[40, 100], [100, 100], [160, 100], [220, 80], [300, 60]],
]
const continuationPrompts = [
  'A card carousel on a curve',
  'A vertical timeline',
  'A stepper on one path',
  'A chart line the eye rides',
  'A breadcrumb chain',
]

const commonFateDirs = [
  { dx: 90, dy: 16 },
  { dx: -80, dy: 20 },
  { dx: 60, dy: -30 },
  { dx: 40, dy: 40 },
]
const commonFatePrompts = [
  'Selected rows drag as one',
  'Cards slide in together',
  'Parallel CTAs lift as a set',
  'Hovered items light up together',
]

const figureGroundKinds = ['vase', 'circle', 'square', 'triangle', 'circle']
const figureGroundPrompts = [
  'Modal over a dimmed page',
  'Bottom sheet as the figure',
  'Toast floating above content',
  'FAB lifting off a map',
  'Elevated card on the page',
]

export const symmetryRows = [3, 2, 3, 4]
export const symmetryAxis: ('v' | 'h')[] = ['v', 'v', 'v', 'h']
const symmetryPrompts = [
  'Split signup, mirrored halves',
  'Mirrored settings toggles',
  'Before / after balanced split',
  'Pricing pair, top to bottom',
]

export const commonRegionGroups: number[][] = [
  [3, 2, 2],
  [2, 2, 2],
  [4, 3],
  [3, 3],
]
export const commonRegionVertical = [false, true, false, false]
const commonRegionPrompts = [
  'Stat cards fenced by borders',
  'Sidebar sections stacked',
  'Filter chips in one box',
  'Settings groups in cards',
]

const connectednessSets: { dots: [number, number][]; pairs: [number, number][] }[] = [
  { dots: [[50, 70], [120, 130], [170, 70], [250, 130], [290, 70], [90, 130]], pairs: [[0, 1], [2, 3], [4, 5]] },
  { dots: [[40, 100], [110, 100], [180, 100], [250, 100], [300, 100]], pairs: [[0, 1], [1, 2], [2, 3], [3, 4]] },
  { dots: [[60, 60], [60, 140], [170, 60], [170, 140], [280, 60], [280, 140]], pairs: [[0, 1], [2, 3], [4, 5]] },
  { dots: [[50, 70], [130, 60], [130, 120], [210, 100], [290, 60], [290, 120]], pairs: [[0, 1], [0, 2], [3, 4], [3, 5]] },
]
const connectednessPrompts = [
  'A stepper linked by a line',
  'A breadcrumb chain',
  'List rows linked vertically',
  'Node pairs joined by lines',
]

/* ---------- what to notice, per variant ---------- */

const proximityLearn = [
  'Three chip clusters. The wide gaps between them are the only cue turning one toolbar into three tool sets.',
  'Two form clumps stacked — spacing alone, no borders, tells you which fields belong together.',
  'A logo sits alone, then a gap, then the links. Distance is what pulls the brand mark out of the nav.',
  'List rows clump into sections wherever the vertical gap widens. Same rule as chips, rotated 90°.',
  'Three footer columns with wide gutters read as three groups — gutters do the sorting.',
]

const similarityLearn = [
  'Matching colour on the left tools binds them as one set; the right set shares a different colour.',
  'Bigger icons clump together and smaller ones clump together — size alone sorts the toolbar.',
  'Hollow vs filled icons split the menu into two teams, even when every row shares the same layout.',
  'Same-colour badges read as one family of roles, even when they sit far apart.',
  'Solid chips and outline chips split the filter bar into two groups at a glance.',
]

const closureLearn = [
  'Gaps in the ring do not stop you seeing a whole logo mark — your brain closes them.',
  'A dashed drop-zone still reads as one rectangle. Break it and the dashes fall apart into noise.',
  'A progress arc with a gap still feels like a full ring until the gap gets too wide.',
  'A cropped avatar outline is enough — you complete the face from the partial strokes.',
  'A broken map path still reads as one route; widen the gaps and it becomes scattered marks.',
]

const continuationLearn = [
  'Your eye rides the curve of the card rail and expects more just past the clip.',
  'The timeline spine pulls you top to bottom — one continuous path, not four separate events.',
  'The stepper line orders the dots into one journey. Break it and they become lonely circles.',
  'A chart line with a dip still reads as one trend — the eye smooths the path.',
  'Breadcrumb chevrons make a single path across the bar; remove the links and the crumbs scatter.',
]

const commonFateLearn = [
  'Selected rows that drag together feel like one bundle — shared motion is the glue.',
  'Cards that slide in as a set read as one arriving group, not four unrelated tiles.',
  'Parallel CTAs that lift together feel like one action set. Stop the motion and they split.',
  'Items that light up together on hover read as one related group, even without moving far.',
]

const figureGroundLearn = [
  'Dim the page and the modal becomes the figure — everything behind settles into ground.',
  'A sheet rising from the bottom claims figure status; without the dim, it fights the page.',
  'A toast floats as a clear layer on top. Drop the lift and it collapses into the page noise.',
  'A FAB pops as figure against the map ground. Shrink it and the map starts competing again.',
  'An elevated card casts itself as figure; flatten it and figure/ground blur together.',
]

const symmetryLearn = [
  'Two mirrored panels read as one balanced whole. Mismatch one side and the unit splits.',
  'Matching toggles on mirrored rows feel finished; break the mirror and they look accidental.',
  'A before/after split works because the two halves balance. Uneven panels feel broken.',
  'Top and bottom pricing blocks mirror each other into one composed set.',
]

const commonRegionLearn = [
  'Each card border fences a group, even when numbers inside sit at even spacing.',
  'Stacked sidebar sections are groups because of the boxes — not how close the rows sit.',
  'One shared box around filter chips makes them one toolkit; remove the fence and they scatter.',
  'Settings cards group related rows by enclosure. Drop the borders and proximity alone is weaker.',
]

const connectednessLearn = [
  'The stepper line beats spacing and colour — connection is the strongest glue.',
  'Breadcrumb links turn crumbs into one path. Remove the lines and they become loose labels.',
  'A vertical link between rows assigns ownership more clearly than matching colour ever could.',
  'Lines pair the nodes even across different colours — connection overrides looks.',
]

/* ---------- build the registry ---------- */

function make(
  prompts: string[],
  learns: string[],
  builder: (broken: boolean, i: number) => React.ReactNode,
): Variant[] {
  return prompts.map((prompt, i) => ({
    prompt,
    learn: learns[i] ?? '',
    build: (broken: boolean) => builder(broken, i),
  }))
}

export const INTERACTIVE: Record<string, Variant[]> = {
  proximity: make(proximityPrompts, proximityLearn, (b, i) =>
    proximityRow(proximityPatterns[i], b, proximityVertical[i] ? 170 : 100, proximityVertical[i]),
  ),
  similarity: make(similarityPrompts, similarityLearn, (b, i) => similarityGrid(b, similarityConfigs[i])),
  closure: make(closurePrompts, closureLearn, (b, i) => closureShape(b, closureKinds[i])),
  continuation: make(continuationPrompts, continuationLearn, (b, i) =>
    continuationPath(b, continuationPaths[i]),
  ),
  'common-fate': make(commonFatePrompts, commonFateLearn, (b, i) => commonFate(b, commonFateDirs[i], 5)),
  'figure-ground': make(figureGroundPrompts, figureGroundLearn, (b, i) =>
    figureGround(b, figureGroundKinds[i]),
  ),
  symmetry: make(symmetryPrompts, symmetryLearn, (b, i) => symmetry(b, symmetryRows[i], symmetryAxis[i])),
  'common-region': make(commonRegionPrompts, commonRegionLearn, (b, i) =>
    commonRegion(b, commonRegionGroups[i], commonRegionVertical[i]),
  ),
  connectedness: make(connectednessPrompts, connectednessLearn, (b, i) =>
    connectedness(b, connectednessSets[i].pairs, connectednessSets[i].dots),
  ),
}

/* ---------- single interactive card ---------- */

export function InteractiveCard({
  variant,
  index,
  slug,
}: {
  variant: Variant
  index: number
  slug: string
}) {
  const [broken, setBroken] = useState(false)
  return (
    <figure
      className="flex flex-col rounded-xl border p-4"
      style={{ borderColor: 'var(--line)', backgroundColor: 'var(--paper)' }}
    >
      <figcaption className="mb-1 flex items-center justify-between">
        <span className="gd-eyebrow">{String(index + 1).padStart(2, '0')}</span>
        <span className="text-[12px] font-medium" style={{ color: 'var(--muted)' }}>
          {variant.prompt}
        </span>
      </figcaption>
      <div className="flex flex-1 items-center justify-center">
        <svg
          role="img"
          aria-label={`${slug} interactive example ${index + 1}: ${variant.prompt}. ${broken ? 'Grouping cue removed.' : 'Grouping cue applied.'}`}
          viewBox={VB}
          className="w-full"
          style={{ display: 'block' }}
        >
          {variant.build(broken)}
        </svg>
      </div>
      <button
        type="button"
        onClick={() => setBroken((v) => !v)}
        aria-pressed={broken}
        className="gd-focus mt-3 inline-flex items-center justify-center gap-2 self-start rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition-colors"
        style={{
          borderColor: broken ? 'var(--line)' : 'var(--ochre)',
          backgroundColor: broken ? 'var(--paper)' : 'var(--wash-2)',
          color: 'var(--ink)',
        }}
      >
        <span
          aria-hidden
          className="inline-block h-2 w-2 rounded-full"
          style={{ backgroundColor: broken ? 'var(--muted)' : 'var(--ochre)' }}
        />
        {broken ? 'Put it back' : 'Break it'}
      </button>
    </figure>
  )
}

/* ---------- playground grid (used inside the practice tab) ---------- */

export function InteractivePlayground({ slug }: { slug: string }) {
  const variants = INTERACTIVE[slug] ?? []
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {variants.map((v, i) => (
        <InteractiveCard key={i} variant={v} index={i} slug={slug} />
      ))}
    </div>
  )
}
