'use client'

import { useState } from 'react'

/* ============================================================
   Parameterized interactive examples.
   Each principle exposes 10 variants. A variant renders SVG
   children given `broken` (true = grouping cue removed).
   ============================================================ */

export type Variant = {
  prompt: string
  learn: string
  build: (broken: boolean) => React.ReactNode
}

const VB = '0 0 340 160'

const INK = 'var(--ink)'
const OCHRE = 'var(--ochre)'
const WASH2 = 'var(--wash-2)'
const MUTED = 'var(--muted)'

/* ---------- helpers ---------- */

// Row of dots split into groups. broken => even spacing.
function proximityRow(groupSizes: number[], broken: boolean, y = 80, vertical = false) {
  const total = groupSizes.reduce((a, b) => a + b, 0)
  const span = vertical ? 130 : 300
  const start = vertical ? 20 : 20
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
  const gap = 22
  const groupGap = 46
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
function similarityGrid(
  broken: boolean,
  opts: { cols: number; rows: number; by: 'colour' | 'size' | 'fillMode' },
) {
  const { cols, rows, by } = opts
  const nodes: React.ReactNode[] = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = 40 + c * ((260) / (cols - 1 || 1))
      const y = 30 + r * ((100) / (rows - 1 || 1))
      const grouped = c % 2 === 1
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
      return <rect x={120} y={30} width={100} height={100} rx={6} {...common} />
    case 'triangle':
      return <path d="M 170 26 L 232 132 L 108 132 Z" {...common} />
    case 'diamond':
      return <path d="M 170 24 L 236 80 L 170 136 L 104 80 Z" {...common} />
    case 'pill':
      return <rect x={90} y={52} width={160} height={56} rx={28} {...common} />
    case 'heart':
      return (
        <path
          d="M 170 128 C 120 92 108 66 128 50 C 146 36 170 56 170 66 C 170 56 194 36 212 50 C 232 66 220 92 170 128 Z"
          {...common}
        />
      )
    case 'star':
      return (
        <path
          d="M170 26 L188 70 L236 74 L199 104 L211 150 L170 124 L129 150 L141 104 L104 74 L152 70 Z"
          {...common}
        />
      )
    case 'hex':
      return <path d="M170 26 L224 58 L224 122 L170 154 L116 122 L116 58 Z" {...common} />
    default: // circle
      return <circle cx={170} cy={80} r={54} {...common} />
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
    50 + Math.floor(i / 3) * 30,
  ])
  const others: [number, number][] = [
    [210, 44],
    [268, 92],
    [300, 48],
    [244, 140],
    [200, 120],
    [300, 132],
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
      ? <circle cx={170} cy={80} r={46} fill={fg} style={{ transition: 'fill 0.4s ease' }} />
      : kind === 'square'
        ? <rect x={124} y={34} width={92} height={92} rx={8} fill={fg} style={{ transition: 'fill 0.4s ease' }} />
        : kind === 'triangle'
          ? <path d="M 170 30 L 226 128 L 114 128 Z" fill={fg} style={{ transition: 'fill 0.4s ease' }} />
          : (
            <path
              d="M 140 30 L 200 30 L 200 40 C 200 60 182 64 181 82 C 180 100 198 114 198 122 L 142 122 C 142 114 160 100 159 82 C 158 64 140 60 140 40 Z"
              fill={fg}
              style={{ transition: 'fill 0.4s ease' }}
            />
          )
  return (
    <>
      <rect x={80} y={20} width={180} height={120} rx={8} fill={bg} style={{ transition: 'fill 0.4s ease' }} />
      {shape}
    </>
  )
}

// Mirrored chevron pairs. broken => mismatched.
function symmetry(broken: boolean, rowsN: number) {
  const rows = Array.from({ length: rowsN }, (_, i) => 40 + i * (90 / Math.max(1, rowsN - 1)))
  const arm = 18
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

// Enclosed regions. broken => borders removed.
function commonRegion(broken: boolean, groups: number[]) {
  const total = groups.reduce((a, b) => a + b, 0)
  const xs = Array.from({ length: total }, (_, i) => 34 + i * (272 / Math.max(1, total - 1)))
  const rects: React.ReactNode[] = []
  if (!broken) {
    let idx = 0
    groups.forEach((size, gi) => {
      const a = idx
      const b = idx + size - 1
      rects.push(
        <rect
          key={gi}
          x={xs[a] - 16}
          y={54}
          width={xs[b] - xs[a] + 32}
          height={52}
          rx={12}
          fill={WASH2}
          stroke={OCHRE}
          strokeWidth={2}
        />,
      )
      idx += size
    })
  }
  return (
    <>
      {rects}
      {xs.map((x, i) => (
        <circle key={i} cx={x} cy={80} r={8} fill={INK} />
      ))}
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

/* ---------- per-principle variant tables ---------- */

const proximityPatterns: number[][] = [
  [2, 2, 2, 2],
  [3, 3],
  [4, 4],
  [2, 3, 2],
  [1, 4, 1],
  [3, 2, 3],
  [2, 2, 2],
  [5, 3],
  [2, 4, 2],
  [3, 3, 2],
]
const proximityPrompts = [
  'Eight dots — four pairs',
  'Six dots — two trios',
  'Eight dots — two quads',
  'A trio flanked by pairs',
  'One-four-one clusters',
  'Two threes around a pair',
  'Three clean pairs',
  'A five and a three',
  'A wide middle group',
  'Two threes and a pair',
]

const similarityConfigs: { cols: number; rows: number; by: 'colour' | 'size' | 'fillMode' }[] = [
  { cols: 6, rows: 4, by: 'colour' },
  { cols: 5, rows: 4, by: 'colour' },
  { cols: 6, rows: 3, by: 'size' },
  { cols: 4, rows: 4, by: 'size' },
  { cols: 6, rows: 4, by: 'fillMode' },
  { cols: 5, rows: 3, by: 'fillMode' },
  { cols: 7, rows: 3, by: 'colour' },
  { cols: 4, rows: 3, by: 'size' },
  { cols: 6, rows: 4, by: 'fillMode' },
  { cols: 5, rows: 4, by: 'colour' },
]
const similarityPrompts = [
  'Colour marks the columns',
  'Alternating colour bands',
  'Size marks the columns',
  'Big vs small groups',
  'Filled vs hollow',
  'Outline splits the grid',
  'Wide colour grid',
  'Small size clusters',
  'Hollow column pattern',
  'Two-tone reading',
]

const closureKinds = ['circle', 'square', 'triangle', 'diamond', 'pill', 'heart', 'star', 'hex', 'circle', 'square']
const closurePrompts = [
  'A ring with gaps',
  'A gapped square',
  'A broken triangle',
  'A dashed diamond',
  'A split pill',
  'A dotted heart',
  'A fractured star',
  'A gapped hexagon',
  'Wide-gap ring',
  'Corner-only square',
]

const continuationPaths: [number, number][][] = [
  [[30, 120], [95, 80], [160, 62], [225, 80], [300, 120]],
  [[30, 60], [100, 90], [170, 100], [240, 90], [300, 60]],
  [[30, 130], [90, 100], [150, 78], [220, 60], [300, 44]],
  [[30, 40], [90, 70], [160, 96], [230, 116], [300, 130]],
  [[40, 80], [100, 50], [160, 96], [220, 50], [300, 84]],
  [[30, 100], [100, 60], [170, 100], [240, 60], [300, 100]],
  [[30, 80], [110, 80], [190, 80], [260, 60], [300, 40]],
  [[30, 120], [80, 80], [150, 66], [230, 74], [300, 110]],
  [[40, 60], [110, 100], [180, 70], [250, 110], [300, 70]],
  [[30, 90], [100, 70], [170, 90], [240, 70], [300, 90]],
]
const continuationPrompts = [
  'A gentle arc',
  'A shallow valley',
  'A steady climb',
  'A steady descent',
  'A rolling wave',
  'A double bump',
  'A rising tail',
  'A soft dip',
  'A zig you smooth out',
  'A ripple line',
]

const commonFateDirs = [
  { dx: 90, dy: 16 },
  { dx: -80, dy: 20 },
  { dx: 60, dy: -30 },
  { dx: 40, dy: 40 },
  { dx: 100, dy: 0 },
  { dx: -60, dy: -20 },
  { dx: 70, dy: 30 },
  { dx: 0, dy: 40 },
  { dx: 80, dy: -20 },
  { dx: -70, dy: 10 },
]
const commonFatePrompts = [
  'A flock drifts right',
  'A flock drifts left',
  'Rising together',
  'Falling together',
  'A straight sweep',
  'Up and away',
  'Diagonal glide',
  'Dropping as one',
  'Lifting to the right',
  'Sliding back left',
]

const figureGroundKinds = ['vase', 'circle', 'square', 'triangle', 'vase', 'circle', 'square', 'triangle', 'vase', 'circle']
const figureGroundPrompts = [
  'Goblet or two faces',
  'Disc or hole',
  'Tile or window',
  'Arrow or gap',
  'Vase, flipped',
  'Moon or void',
  'Card or cut-out',
  'Peak or valley',
  'Silhouette swap',
  'Spotlight flip',
]

const symmetryRows = [3, 2, 4, 3, 2, 4, 3, 2, 3, 4]
const symmetryPrompts = [
  'Three mirrored pairs',
  'Two mirrored pairs',
  'Four mirrored pairs',
  'A balanced trio',
  'A tidy duo',
  'A tall mirror stack',
  'Three-row balance',
  'A simple mirror',
  'Even three rows',
  'Full four-row mirror',
]

const commonRegionGroups: number[][] = [
  [3, 2, 2],
  [2, 2, 2],
  [4, 3],
  [2, 3, 2],
  [3, 3],
  [1, 3, 3],
  [2, 2, 3],
  [3, 4],
  [2, 4, 1],
  [3, 2, 2],
]
const commonRegionPrompts = [
  'Three fenced groups',
  'Three tidy pairs',
  'A four and a three',
  'Two-three-two regions',
  'Two equal pens',
  'One, then two threes',
  'Growing regions',
  'A three and a four',
  'Uneven enclosures',
  'Balanced fences',
]

const connectednessSets: { dots: [number, number][]; pairs: [number, number][] }[] = [
  { dots: [[50, 50], [120, 110], [170, 50], [250, 110], [290, 50], [90, 110]], pairs: [[0, 1], [2, 3], [4, 5]] },
  { dots: [[40, 80], [110, 80], [180, 80], [250, 80], [300, 80]], pairs: [[0, 1], [1, 2], [2, 3], [3, 4]] },
  { dots: [[60, 40], [60, 120], [170, 40], [170, 120], [280, 40], [280, 120]], pairs: [[0, 1], [2, 3], [4, 5]] },
  { dots: [[40, 60], [120, 60], [120, 120], [220, 60], [300, 60], [300, 120]], pairs: [[0, 1], [1, 2], [3, 4], [4, 5]] },
  { dots: [[50, 80], [130, 50], [130, 110], [210, 80], [290, 50], [290, 110]], pairs: [[0, 1], [0, 2], [3, 4], [3, 5]] },
  { dots: [[40, 80], [110, 80], [180, 80], [250, 80], [300, 80], [180, 130]], pairs: [[0, 1], [2, 5], [3, 4]] },
  { dots: [[50, 50], [50, 120], [160, 85], [270, 50], [270, 120]], pairs: [[0, 2], [1, 2], [2, 3], [2, 4]] },
  { dots: [[40, 80], [110, 50], [110, 110], [200, 80], [280, 50], [280, 110]], pairs: [[0, 1], [0, 2], [3, 4], [3, 5]] },
  { dots: [[50, 80], [120, 80], [190, 80], [260, 80], [300, 80], [50, 130]], pairs: [[0, 1], [1, 2], [3, 4], [0, 5]] },
  { dots: [[60, 60], [140, 60], [220, 60], [300, 60], [180, 120]], pairs: [[0, 1], [1, 2], [2, 3], [4, 1]] },
]
const connectednessPrompts = [
  'Lines cross the colours',
  'A single chain',
  'Three vertical links',
  'A branching path',
  'Two little forks',
  'One odd link out',
  'A hub and spokes',
  'Twin forks',
  'A chain plus a tag',
  'A path with a branch',
]

/* ---------- what to notice, per variant ---------- */

const proximityLearn = [
  'Four tight pairs. The wide gaps between them are the only thing turning eight dots into four little teams.',
  'Two clumps of three. Nothing is coloured or labelled — the empty middle does all the grouping.',
  'One big gap in the centre turns eight dots into two clear groups of four.',
  'Different group sizes, same rule: wherever the space is widest, that is where one group ends.',
  'A crowd in the middle with a loner on each side — spacing alone makes three groups of different sizes.',
  'Three groups appear purely from the gaps. Break it and the counting instinct disappears.',
  'Even pairs with even gaps — the tidiest way to read “three sets of two.”',
  'An uneven split still reads instantly: your eye finds the one big gap and cuts there.',
  'The fattest cluster sits in the centre; the size of each gap decides where the groups break.',
  'Break it and all eight dots space out evenly — suddenly you cannot tell the groups apart.',
]

const similarityLearn = [
  'The ochre columns pop out as one set even though every dot sits on the same neat grid. Colour does the grouping.',
  'Your eye reads vertical stripes by colour, not by rows — matching beats position.',
  'The big dots band together and the small dots band together; size alone sorts them.',
  'Two sizes, two teams. Remove the size difference and the teams melt into one grid.',
  'Solid dots and hollow dots split into two sets, even though they share shape and spot.',
  'Just filled-versus-outline is enough to make your eye see separate columns.',
  'Even across a big grid, same-colour dots still clump into columns at a glance.',
  'The tiny dots cluster as their own group amid the larger ones.',
  'The hollow columns line up as one set; break it and every dot fills in the same, so the grouping vanishes.',
  'Two colours read as two groups — the simplest “same look = same team.”',
]

const closureLearn = [
  'Even with chunks missing, you see a full circle — your brain closes the gaps for you.',
  'Four broken corners still read as one solid square.',
  'Three dashed edges, yet a whole triangle appears in your mind.',
  'The dashes do not stop you seeing one complete diamond.',
  'A rounded rectangle reads whole despite the breaks in its outline.',
  'Dotted edges still make a clear heart — you fill in the shape.',
  'Even a star with broken points snaps into one whole star.',
  'Six broken sides, one obvious hexagon — closure at work.',
  'Push the gaps wider and it is still a ring — until they get too big and it falls apart.',
  'Only the corners are drawn, yet you clearly see a square. Break it and the corners scatter into stray marks.',
]

const continuationLearn = [
  'Your eye sweeps along the smooth arc from end to end without stopping.',
  'You glide down and back up the dip as one continuous path.',
  'The dots read as one rising line — your eye follows the direction.',
  'A smooth downhill path; your eye rides it straight down.',
  'Up-down-up reads as one flowing wave, not separate bumps.',
  'Two humps, one path — your eye connects them smoothly.',
  'The line flows along, then lifts at the end; you follow the curve.',
  'A gentle sag that your eye smooths into a single line.',
  'Break it and the order scrambles into a sharp zigzag; put it back and your eye glides again.',
  'Small ripples still read as one continuous path from left to right.',
]

const commonFateLearn = [
  'The ochre dots move together to the right and read as one flock; the still dots stay separate.',
  'Shared leftward motion binds them into a group, whatever their positions.',
  'Moving up as one makes them a team, even when scattered.',
  'Dropping in sync reads as one falling group.',
  'A clean shared slide groups them instantly.',
  'Same direction, same time — one moving unit.',
  'A shared diagonal path ties them together.',
  'Synchronised downward motion equals one group.',
  'They rise and drift together as a single shape.',
  'Break it and the motion stops; without shared movement they fall back into loose, separate dots.',
]

const figureGroundLearn = [
  'See a goblet, or flip it and see two faces — same picture, different “main thing.”',
  'Is the circle a solid disc on top, or a hole punched through? Your brain picks one.',
  'The square can be a tile in front or a window cut into the back.',
  'Read the shape as an arrow, or read the empty space around it instead.',
  'Swap the colours and the figure and the ground trade places.',
  'A bright moon, or a hole in a dark sky — figure and ground flip.',
  'A card on top, or a card-shaped hole beneath it.',
  'The triangle reads as a peak in front or a notch behind.',
  'Whichever colour you treat as “the thing” becomes the figure.',
  'Break it and the colours invert, so what was the figure becomes the background.',
]

const symmetryLearn = [
  'Each pair mirrors around the centre, so you grab all three as one balanced set.',
  'Two tidy mirror pairs read as one calm, complete unit.',
  'A tall stack of mirror pairs still reads as a single balanced whole.',
  'Three matched rows feel finished and stable.',
  'A simple mirror pair — the most basic “balanced equals one thing.”',
  'Height does not break it; the mirror keeps it feeling like one unit.',
  'Even spacing plus mirroring makes a neat, single shape.',
  'Two arrows facing in — instantly read as a matched pair.',
  'Balanced and evenly spaced, so it reads as one tidy block.',
  'Break it and one side stops mirroring — the balance snaps and it feels like loose, unrelated marks.',
]

const commonRegionLearn = [
  'Each fence (box) makes a group, even though the dots are evenly spaced inside.',
  'Three boxes equal three pairs, purely from the enclosures.',
  'Two fences of different sizes still read as exactly two groups.',
  'The boxes decide the groups, not how close the dots sit.',
  'Two fences split the row into two clear halves.',
  'A lone fenced dot plus two grouped fences — the borders do the sorting.',
  'Boxes of growing size each claim their own group.',
  'Two enclosures make two groups regardless of spacing.',
  'Different-sized fences still read as separate groups.',
  'Break it and the boxes vanish; now only spacing is left, and the tidy groups blur.',
]

const connectednessLearn = [
  'The lines pair the dots even across different colours — connection beats colour.',
  'One line threads all the dots into a single chain.',
  'Three separate lines make three clear pairs.',
  'The lines show one path that splits — you follow the links.',
  'Two small forked groups, defined purely by their links.',
  'Most dots link up; the one long link still ties its pair together.',
  'Every line runs to the centre, so all the dots read as one connected star.',
  'Two matching forks, each a little connected group.',
  'A chain with one extra dot tagged on by a line.',
  'Break it and the lines disappear; the dots become lonely again, proving the line was the glue.',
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
  proximity: make(proximityPrompts, proximityLearn, (b, i) => proximityRow(proximityPatterns[i], b)),
  similarity: make(similarityPrompts, similarityLearn, (b, i) => similarityGrid(b, similarityConfigs[i])),
  closure: make(closurePrompts, closureLearn, (b, i) => closureShape(b, closureKinds[i])),
  continuation: make(continuationPrompts, continuationLearn, (b, i) =>
    continuationPath(b, continuationPaths[i]),
  ),
  'common-fate': make(commonFatePrompts, commonFateLearn, (b, i) => commonFate(b, commonFateDirs[i], 5)),
  'figure-ground': make(figureGroundPrompts, figureGroundLearn, (b, i) =>
    figureGround(b, figureGroundKinds[i]),
  ),
  symmetry: make(symmetryPrompts, symmetryLearn, (b, i) => symmetry(b, symmetryRows[i])),
  'common-region': make(commonRegionPrompts, commonRegionLearn, (b, i) =>
    commonRegion(b, commonRegionGroups[i]),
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
