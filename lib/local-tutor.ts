import { principles, type Principle } from '@/components/gestalt-deck/data'
import { KNOWLEDGE_SECTIONS } from './gestalt-knowledge'

/**
 * A fully local, retrieval-based tutor: no API, no key, no network call.
 * It answers from the curated knowledge sections and the per-principle
 * content already authored in components/gestalt-deck/data.ts.
 */

const STOPWORDS = new Set([
  'the', 'a', 'an', 'of', 'to', 'in', 'on', 'for', 'and', 'or', 'is', 'are', 'was', 'were',
  'what', 'how', 'do', 'does', 'i', 'you', 'your', 'my', 'me', 'with', 'this', 'that', 'it',
  'be', 'can', 'will', 'about', 'give', 'me', 'tell', 'like',
])

function tokens(s: string): string[] {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w && !STOPWORDS.has(w))
}

function overlapScore(queryTokens: string[], candidateTokens: string[]): number {
  const set = new Set(candidateTokens)
  let total = 0
  for (const t of queryTokens) if (set.has(t)) total++
  return total
}

type QAEntry = { question: string; keywords: string[]; answer: string }

const QA_BANK: QAEntry[] = [
  {
    question: 'What does "the whole is other than the sum of its parts" mean?',
    keywords: tokens('whole other than sum parts greater meaning quote qualitatively different'),
    answer:
      'It\'s the Gestalt movement\'s motto (usually attributed to Kurt Koffka). People often misquote it as "greater than" — the more accurate reading is "OTHER than": the whole is qualitatively different from its pieces, not just bigger. A melody isn\'t its individual notes; a face isn\'t a checklist of features. Your mind assembles a new, distinct thing out of the parts.',
  },
  {
    question: 'Explain Common Region vs. Proximity with a UI example.',
    keywords: tokens('common region proximity versus vs compare difference override'),
    answer:
      "Proximity groups by *distance* — items placed close together read as one set. Common Region groups by a *shared boundary* — a border, background tint, or card shape — and it's one of the strongest cues, often overriding proximity. Example: put two icons far apart but inside the same bordered card, and they'll still read as one group, defeating the distance between them. A profile card (avatar, name, button) uses common region; a form with tight label-to-field spacing and looser gaps between sections uses proximity.",
  },
  {
    question: 'Who founded Gestalt psychology and when?',
    keywords: tokens('who founded founder gestalt psychology when history started'),
    answer:
      'Max Wertheimer is regarded as the founder, starting around 1910–1912 in Germany/Austria, with his study of the "phi phenomenon" (apparent motion). Kurt Koffka and Wolfgang Köhler were the other two principal founders.',
  },
  {
    question: 'How do I use Figure/Ground to make a modal feel focused?',
    keywords: tokens('figure ground modal focused focus dim overlay dialog'),
    answer:
      'Dim or blur the page behind the modal — that demotes it to "ground", leaving the modal as the only clear "figure" for attention to land on. Add a subtle shadow or higher contrast on the modal itself to reinforce that it\'s closer/on top. This is why dimmed overlays behind dialogs work so well: they don\'t just decorate, they resolve which layer the eye should commit to.',
  },
]

/* Beyond literal principle names, these are the descriptive words people
   actually use when describing a screen out loud — "list", "split",
   "border" — so a query never has to say "similarity" to match Similarity. */
const LAYOUT_HINTS: { slug: string; keywords: string[] }[] = [
  { slug: 'similarity', keywords: tokens('list rows identical repeated same style icons alike matching items each') },
  { slug: 'proximity', keywords: tokens('close together gap spacing near apart grouped stacked huddle') },
  { slug: 'symmetry', keywords: tokens('split half mirrored balanced fifty sides centered side by side even') },
  { slug: 'common-region', keywords: tokens('border card boxed fenced enclosed background panel box outline around') },
  { slug: 'connectedness', keywords: tokens('connected line arrow linking joined path stepper wire') },
  { slug: 'continuation', keywords: tokens('scroll clipped edge carousel next chart trend curve flow') },
  { slug: 'closure', keywords: tokens('dashed incomplete broken dotted partial missing') },
  { slug: 'figure-ground', keywords: tokens('dim overlay modal background front behind top blur popup illustration') },
  { slug: 'common-fate', keywords: tokens('move together animate motion drag slide') },
]

/* Score every principle by how many of its own name-tokens AND its
   layout-hint tokens appear in the query, then return every principle that
   scored at all, best first — not just a single winner. A query can (and
   often does) touch more than one principle at once. */
function findPrinciples(queryTokens: string[]): { p: Principle; score: number }[] {
  const scored: { p: Principle; score: number }[] = []
  for (const p of principles) {
    const nameTokens = tokens(`${p.name} ${p.slug.replace(/-/g, ' ')}`)
    const nameScore = overlapScore(queryTokens, nameTokens) * 2
    const hint = LAYOUT_HINTS.find((h) => h.slug === p.slug)
    const hintScore = hint ? overlapScore(queryTokens, hint.keywords) : 0
    const total = nameScore + hintScore
    if (total > 0) scored.push({ p, score: total })
  }
  return scored.sort((a, b) => b.score - a.score)
}

function findPrinciple(queryTokens: string[]): Principle | null {
  const matches = findPrinciples(queryTokens)
  return matches[0]?.p ?? null
}

/* When a query describes a whole screen rather than asking a direct
   question, and it touches 2+ principles, blend a short note per principle
   instead of picking one and dumping its canned UI-example list — that's
   what actually happened before and it ignored most of what was described. */
function looksDescriptive(queryTokens: string[]): boolean {
  const cues = ['screen', 'page', 'layout', 'see', 'looks', 'describe', 'here']
  return queryTokens.length >= 12 || queryTokens.some((t) => cues.includes(t))
}

function blendedAnswer(matches: { p: Principle; score: number }[]): string {
  const top = matches.slice(0, 3)
  const parts = top.map(
    ({ p }) => `**${p.name}** — ${p.definition}\nLook for: ${p.uiDesign[0].toLowerCase()}`,
  )
  return (
    `That sounds like more than one principle at once — here's what stands out from how you described it:\n\n${parts.join('\n\n')}\n\n` +
    `I'm matching this from the words in your message, not actually looking at the screen, so treat it as a starting point — tell me which one part you're least sure about and I'll go deeper on just that.`
  )
}

function principleAnswer(p: Principle, queryTokens: string[]): string {
  const wantsUI = queryTokens.some((t) => ['ui', 'design', 'interface', 'app', 'screen', 'product'].includes(t))
  const wantsReal = !wantsUI && queryTokens.some((t) => ['real', 'life', 'everyday', 'world', 'example', 'examples'].includes(t))
  const wantsSimple = queryTokens.some((t) => ['simple', 'simply', 'eli10', 'kid', 'beginner', 'explain'].includes(t))

  if (wantsUI) {
    return `**${p.name} in UI design**\n\n${p.uiDesign.slice(0, 5).map((x) => `- ${x}`).join('\n')}`
  }
  if (wantsReal) {
    return `**${p.name} in everyday life**\n\n${p.realLife.slice(0, 5).map((x) => `- ${x}`).join('\n')}`
  }
  if (wantsSimple) {
    return `**${p.name}, simply**\n\n${p.eli10.definition}\n\n${p.eli10.story}`
  }
  return `**${p.name}**\n\n${p.definition}\n\nYour eye asks: "${p.eyeAsks}"\n\nSeen in UI: ${p.uiDesign[0]}`
}

export function answerLocally(query: string): string {
  const qTokens = tokens(query)
  if (qTokens.length === 0) {
    return 'Ask me about any of the nine principles, their history, or how to use them in a UI.'
  }

  let bestQA: QAEntry | null = null
  let bestQAScore = 0
  for (const qa of QA_BANK) {
    const s = overlapScore(qTokens, qa.keywords)
    if (s > bestQAScore) {
      bestQAScore = s
      bestQA = qa
    }
  }
  if (bestQA && bestQAScore >= 2) return bestQA.answer

  const matches = findPrinciples(qTokens)
  if (matches.length >= 2 && looksDescriptive(qTokens)) return blendedAnswer(matches)
  if (matches.length > 0) return principleAnswer(matches[0].p, qTokens)

  if (bestQA && bestQAScore > 0) return bestQA.answer

  let bestSection: (typeof KNOWLEDGE_SECTIONS)[number] | null = null
  let bestSectionScore = 0
  for (const section of KNOWLEDGE_SECTIONS) {
    const s = overlapScore(qTokens, tokens(`${section.heading} ${section.keywords.join(' ')}`))
    if (s > bestSectionScore) {
      bestSectionScore = s
      bestSection = section
    }
  }
  if (bestSection && bestSectionScore > 0) return bestSection.body

  return "I don't have that in my notes yet — try asking about one of the nine principles (Proximity, Similarity, Closure, Continuation, Common Fate, Figure/Ground, Symmetry & Order, Common Region, Connectedness), their history, or how to spot one in a UI."
}
