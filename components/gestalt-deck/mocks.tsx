import type { ReactElement } from 'react'

const wrap = (label: string, children: ReactElement) => (
  <svg
    role="img"
    aria-label={label}
    viewBox="0 0 340 200"
    className="w-full"
    style={{ display: 'block' }}
  >
    {children}
  </svg>
)

const ink = 'var(--ink)'
const ochre = 'var(--ochre)'
const wash = 'var(--wash)'
const wash2 = 'var(--wash-2)'
const line = 'var(--line)'
const muted = 'var(--muted)'
const paper = 'var(--paper)'
const good = 'var(--good)'

/* A small numbered tag sitting *outside* the mock's card, with a thin tick
   leading back to it — points at a group without drawing on top of the
   "real" screen itself. Used for annotated view only. */
function marginTag(y: number, n: number, edgeX: number = 270) {
  const tickX2 = edgeX + 14
  const cx = edgeX + 24
  return (
    <g>
      <line x1={edgeX} y1={y} x2={tickX2} y2={y} stroke={ochre} strokeWidth={1.5} />
      <circle cx={cx} cy={y} r={9} fill={paper} stroke={ochre} strokeWidth={1.5} />
      <text
        x={cx}
        y={y}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={10}
        fontWeight={700}
        fill={ochre}
      >
        {n}
      </text>
    </g>
  )
}

/* A dashed highlight box + small caption, used to call out exactly which
   elements demonstrate a principle (annotated view only). */
function callout(
  x: number,
  y: number,
  w: number,
  h: number,
  label: string,
  color: string = ochre,
  rx = 10,
) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={rx}
        fill="none"
        stroke={color}
        strokeWidth={2}
        strokeDasharray="5 4"
      />
      <text
        x={x + w / 2}
        y={y - 8}
        textAnchor="middle"
        fontSize={9}
        fontWeight={700}
        fill={color}
        style={{ textTransform: 'uppercase', letterSpacing: '0.04em' }}
      >
        {label}
      </text>
    </g>
  )
}

/* 01 Proximity — login form with a gap between groups.
   broken = true removes the extra gap: every row sits the same
   distance apart, so the two field-groups fuse into one blur. */
function proximity(broken: boolean = false) {
  const pwLabelY = broken ? 73 : 98
  const pwFieldY = broken ? 85 : 110
  const buttonY = broken ? 117 : 150
  return (
    <g>
      <rect x={70} y={12} width={200} height={176} rx={10} fill={paper} stroke={line} />
      {/* email group */}
      <rect x={90} y={34} width={40} height={7} rx={3.5} fill={muted} style={{ transition: 'y 0.4s ease' }} />
      <rect x={90} y={46} width={160} height={22} rx={5} fill={wash} stroke={line} style={{ transition: 'y 0.4s ease' }} />
      {/* gap here, unless broken */}
      {/* password group */}
      <rect x={90} y={pwLabelY} width={62} height={7} rx={3.5} fill={muted} style={{ transition: 'y 0.4s ease' }} />
      <rect x={90} y={pwFieldY} width={160} height={22} rx={5} fill={wash} stroke={line} style={{ transition: 'y 0.4s ease' }} />
      {/* button */}
      <rect x={90} y={buttonY} width={160} height={24} rx={6} fill={ink} style={{ transition: 'y 0.4s ease' }} />
    </g>
  )
}

/* 02 Similarity — toolbar, colour-grouped tool sets.
   broken = every button turns the same colour, so the two tool
   sets stop reading as separate groups. */
function similarity(broken: boolean = false) {
  const btn = (x: number, fill: string) => (
    <rect x={x} y={86} width={28} height={28} rx={6} fill={fill} style={{ transition: 'fill 0.4s ease' }} />
  )
  return (
    <g>
      <rect x={30} y={70} width={280} height={60} rx={12} fill={paper} stroke={line} />
      {btn(48, broken ? ink : ochre)}
      {btn(84, broken ? ink : ochre)}
      {btn(120, broken ? ink : ochre)}
      <line x1={166} y1={82} x2={166} y2={118} stroke={line} strokeWidth={2} />
      {btn(184, ink)}
      {btn(220, ink)}
      {btn(256, ink)}
    </g>
  )
}

/* 03 Closure — gapped ring logomark + wordmark.
   broken = the gaps widen past the point closure can bridge, so it
   reads as scattered arcs instead of one ring. */
function closure(broken: boolean = false) {
  return (
    <g>
      <circle
        cx={110}
        cy={100}
        r={46}
        fill="none"
        stroke={ochre}
        strokeWidth={12}
        strokeLinecap="round"
        strokeDasharray={broken ? '16 58' : '52 26'}
        transform="rotate(-20 110 100)"
        style={{ transition: 'stroke-dasharray 0.4s ease' }}
      />
      <rect x={182} y={86} width={110} height={12} rx={6} fill={ink} />
      <rect x={182} y={106} width={70} height={8} rx={4} fill={muted} />
    </g>
  )
}

/* 04 Continuation — card rail clipped at the edge.
   broken = cards jump off the shared baseline, so the eye can't
   glide along a smooth line from one to the next. */
function continuation(broken: boolean = false) {
  const card = (x: number, dy: number) => (
    <g style={{ transform: `translateY(${dy}px)`, transition: 'transform 0.4s ease' }}>
      <rect x={x} y={50} width={80} height={100} rx={10} fill={wash} stroke={line} />
      <rect x={x + 12} y={62} width={56} height={40} rx={6} fill={wash2} />
      <rect x={x + 12} y={112} width={44} height={8} rx={4} fill={muted} />
      <rect x={x + 12} y={126} width={30} height={8} rx={4} fill={line} />
    </g>
  )
  const offsets = broken ? [-16, 10, -8, 14] : [0, 0, 0, 0]
  return (
    <g>
      <clipPath id="rail-clip">
        <rect x={20} y={30} width={300} height={140} />
      </clipPath>
      <g clipPath="url(#rail-clip)">
        {card(30, offsets[0])}
        {card(130, offsets[1])}
        {card(230, offsets[2])}
        {card(330, offsets[3])}
      </g>
    </g>
  )
}

/* 05 Common Fate — multi-select rows dragging together.
   broken = the "moving together" highlight turns off, so all five
   rows look like ordinary, unrelated rows again. */
function commonFate(broken: boolean = false) {
  const row = (y: number, chosenWhenIntact: boolean) => {
    const chosen = chosenWhenIntact && !broken
    return (
      <g>
        <rect
          x={40}
          y={y}
          width={230}
          height={26}
          rx={6}
          fill={chosen ? wash2 : paper}
          stroke={chosen ? ochre : line}
          style={{ transition: 'fill 0.4s ease, stroke 0.4s ease' }}
        />
        <circle cx={56} cy={y + 13} r={7} fill={chosen ? ochre : line} style={{ transition: 'fill 0.4s ease' }} />
        <rect x={72} y={y + 9} width={110} height={8} rx={4} fill={chosen ? ink : muted} style={{ transition: 'fill 0.4s ease' }} />
        {chosen && (
          <path
            d={`M 250 ${y + 8} l 8 5 l -8 5`}
            fill="none"
            stroke={ochre}
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </g>
    )
  }
  return (
    <g>
      {row(20, true)}
      {row(52, true)}
      {row(84, true)}
      {row(128, false)}
      {row(160, false)}
    </g>
  )
}

/* 06 Figure / Ground — modal over a dimmed page.
   broken = the dimming turns off, so the modal and the page behind
   it carry equal weight and neither reads as clearly "on top". */
function figureGround(broken: boolean = false) {
  return (
    <g>
      {/* dimmed page */}
      <rect x={20} y={16} width={300} height={168} rx={10} fill={wash2} />
      <rect x={40} y={36} width={120} height={9} rx={4} fill={line} />
      <rect x={40} y={54} width={200} height={7} rx={3.5} fill={line} />
      <rect x={40} y={68} width={180} height={7} rx={3.5} fill={line} />
      <rect
        x={20}
        y={16}
        width={300}
        height={168}
        rx={10}
        fill={ink}
        opacity={broken ? 0 : 0.45}
        style={{ transition: 'opacity 0.4s ease' }}
      />
      {/* modal figure */}
      <rect x={82} y={64} width={176} height={80} rx={12} fill={paper} stroke={line} />
      <rect x={100} y={82} width={90} height={10} rx={5} fill={ink} />
      <rect x={100} y={100} width={140} height={7} rx={3.5} fill={muted} />
      <rect x={100} y={120} width={64} height={16} rx={5} fill={ochre} />
    </g>
  )
}

/* 07 Symmetry — mirrored two-panel layout.
   broken = the right panel shrinks and drops out of alignment, so
   the two sides stop reading as one balanced, mirrored whole. */
function symmetry(broken: boolean = false) {
  const panel = (x: number, y: number, w: number, h: number) => (
    <g style={{ transition: 'transform 0.4s ease' }}>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={wash} stroke={line} />
      <rect x={x + 20} y={y + 18} width={w - 40} height={44} rx={6} fill={wash2} />
      <rect x={x + 20} y={y + 72} width={w - 40} height={8} rx={4} fill={muted} />
      <rect x={x + 20} y={y + 88} width={(w - 40) * 0.7} height={8} rx={4} fill={line} />
    </g>
  )
  return (
    <g>
      {panel(30, 40, 120, 120)}
      {broken ? panel(196, 66, 96, 78) : panel(190, 40, 120, 120)}
      <line
        x1={170}
        y1={30}
        x2={170}
        y2={170}
        stroke={ochre}
        strokeWidth={2}
        strokeDasharray="4 5"
        opacity={broken ? 0.3 : 1}
        style={{ transition: 'opacity 0.4s ease' }}
      />
    </g>
  )
}

/* 08 Common Region — bordered profile card.
   broken = the fence (border + fill) disappears, so the avatar,
   name and button are just three things floating near each other. */
function commonRegion(broken: boolean = false) {
  return (
    <g>
      <rect
        x={70}
        y={36}
        width={200}
        height={128}
        rx={14}
        fill={broken ? 'none' : paper}
        stroke={broken ? 'none' : ochre}
        strokeWidth={2}
        style={{ transition: 'fill 0.4s ease, stroke 0.4s ease' }}
      />
      <circle cx={170} cy={78} r={24} fill={wash2} stroke={line} />
      <path d="M 158 82 a 12 12 0 0 1 24 0" fill={muted} />
      <circle cx={170} cy={70} r={8} fill={muted} />
      <rect x={130} y={114} width={80} height={9} rx={4.5} fill={ink} />
      <rect x={122} y={132} width={96} height={20} rx={6} fill={ochre} />
    </g>
  )
}

/* 09 Connectedness — 4-node stepper joined by a line.
   broken = the connecting lines disappear, leaving four lonely,
   unrelated circles. */
function connectedness(broken: boolean = false) {
  const cx = [55, 135, 215, 295]
  const cy = 90
  return (
    <g>
      {!broken && (
        <>
          <line x1={cx[0]} y1={cy} x2={cx[3]} y2={cy} stroke={line} strokeWidth={4} />
          <line x1={cx[0]} y1={cy} x2={cx[1]} y2={cy} stroke={ochre} strokeWidth={4} />
        </>
      )}
      {cx.map((x, i) => (
        <g key={i}>
          <circle cx={x} cy={cy} r={13} fill={i === 0 ? ochre : i === 1 ? ochre : paper} stroke={i < 2 ? ochre : line} strokeWidth={2} />
          {i < 1 && (
            <path d={`M ${x - 4} ${cy} l 3 3 l 6 -7`} fill="none" stroke={paper} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
          )}
          <rect x={x - 22} y={cy + 24} width={44} height={7} rx={3.5} fill={muted} />
        </g>
      ))}
    </g>
  )
}

const registry: Record<string, (broken?: boolean) => ReactElement> = {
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

/* Highlight overlays — one per principle, pointing at exactly which
   elements are demonstrating the grouping. Only rendered when annotated. */
const annotations: Record<string, () => ReactElement> = {
  proximity: () => (
    <g>
      {marginTag(51, 1)}
      {marginTag(115, 2)}
    </g>
  ),
  similarity: () => (
    <g>
      {callout(40, 78, 116, 44, 'Text tools', ochre)}
      {callout(176, 78, 116, 44, 'Align tools', good)}
    </g>
  ),
  closure: () => callout(52, 44, 116, 112, 'Eye fills the gaps', ochre, 58),
  continuation: () => callout(292, 44, 34, 112, 'Keeps going →', ochre, 8),
  'common-fate': () => callout(32, 14, 246, 102, 'Moves together', ochre),
  'figure-ground': () => (
    <g>
      {callout(76, 58, 188, 92, 'Figure', ochre, 14)}
      <text x={40} y={28} fontSize={9} fontWeight={700} fill={paper} style={{ textTransform: 'uppercase', letterSpacing: '0.04em' }}>
        Ground
      </text>
    </g>
  ),
  symmetry: () => callout(20, 32, 290, 136, 'Mirrored halves read as one', ochre, 16),
  'common-region': () => callout(60, 26, 220, 148, 'Grouped by the border', ochre, 20),
  connectedness: () => callout(38, 78, 274, 24, 'One connected path', ochre, 12),
}

export function Mock({
  slug,
  label,
  annotated = false,
  broken = false,
}: {
  slug: string
  label: string
  annotated?: boolean
  broken?: boolean
}) {
  const fn = registry[slug]
  if (!fn) return null
  const overlay = annotated ? annotations[slug]?.() : null
  return wrap(
    label,
    <>
      {fn(broken)}
      {overlay}
    </>,
  )
}
