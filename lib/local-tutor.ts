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

function findPrinciple(queryTokens: string[]): Principle | null {
  let best: Principle | null = null
  let bestScore = 0
  for (const p of principles) {
    const nameTokens = tokens(`${p.name} ${p.slug.replace(/-/g, ' ')}`)
    const s = overlapScore(queryTokens, nameTokens)
    if (s > bestScore) {
      bestScore = s
      best = p
    }
  }
  return bestScore > 0 ? best : null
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

  const principle = findPrinciple(qTokens)
  if (principle) return principleAnswer(principle, qTokens)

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
