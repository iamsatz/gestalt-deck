/**
 * Curated Gestalt knowledge base — the grounding corpus for the local, in-app
 * tutor. Split into searchable sections (see lib/local-tutor.ts for the
 * matching logic that answers chat questions from this, with no external API).
 */

export type KnowledgeSection = {
  id: string
  heading: string
  keywords: string[]
  body: string
}

export const KNOWLEDGE_SECTIONS: KnowledgeSection[] = [
  {
    id: 'meaning',
    heading: 'What "Gestalt" means',
    keywords: ['gestalt', 'meaning', 'german', 'word', 'whole', 'parts', 'sum', 'configuration', 'shape', 'form'],
    body: `"Gestalt" is a German noun meaning "shape", "form", or "configuration". In psychology it names the idea that the mind perceives whole configurations rather than a mere collection of parts. The movement's motto, usually attributed to Kurt Koffka, is often paraphrased as "the whole is other than the sum of its parts" (frequently mis-quoted as "greater than"). The point is qualitative: a melody is not its individual notes; a face is not a list of features.`,
  },
  {
    id: 'history',
    heading: 'History and key figures',
    keywords: ['history', 'founder', 'founded', 'wertheimer', 'koffka', 'kohler', 'köhler', 'origin', 'when', 'started', 'germany', 'austria', 'phi', 'phenomenon'],
    body: `Gestalt psychology began in Germany/Austria in the early 20th century (around 1910–1912). Max Wertheimer is regarded as the founder. His 1912 study of the "phi phenomenon" (apparent motion — two lights flashing in sequence are seen as one moving light) showed perception adds organisation the stimulus does not contain. Kurt Koffka and Wolfgang Köhler were the other two principal founders; Köhler is also known for insight-learning studies with chimpanzees. The school reacted against structuralism (Wundt) and its atomistic "break perception into elementary sensations" approach, and against behaviourism's neglect of internal organisation. Wertheimer's 1923 paper (the "dot essay") laid out the classic grouping laws. Many figures emigrated to the United States in the 1930s, influencing cognitive and perceptual psychology.`,
  },
  {
    id: 'pragnanz',
    heading: 'The Law of Prägnanz (the master principle)',
    keywords: ['pragnanz', 'prägnanz', 'master', 'simplicity', 'good figure', 'overarching', 'simplest'],
    body: `Prägnanz (German for "conciseness/pithiness"), also called the Law of Good Figure or the Law of Simplicity, is the overarching principle: we tend to perceive ambiguous or complex images in the simplest, most stable, most regular form possible. Every one of the nine grouping principles is a specific expression of Prägnanz.`,
  },
  {
    id: 'strength',
    heading: 'Relative strength of grouping cues',
    keywords: ['strong', 'strongest', 'strength', 'override', 'beats', 'stronger', 'compare', 'versus', 'vs', 'conflict'],
    body: `Connectedness and Common Region are typically among the strongest cues and can override Proximity and Similarity. Motion (Common Fate) is powerful when present. Designers exploit conflicts deliberately: e.g. two far-apart items in the same coloured box (common region) still read as grouped despite the distance — defeating proximity.`,
  },
  {
    id: 'why-it-matters',
    heading: 'Why it matters in UI / UX design',
    keywords: ['why', 'matters', 'ux', 'ui', 'usability', 'cognitive load', 'design', 'bug', 'mistake'],
    body: `Grouping guides the eye and reduces cognitive load; users "parse" a screen before reading it. Whitespace (proximity) is a primary structuring tool — often better than lines or boxes. Consistency (similarity) teaches an interface's language: "things that look alike behave alike". Figure/ground governs focus, modality, and hierarchy. Misapplied grouping causes real usability bugs: a label placed equidistant between two fields (ambiguous proximity), a Save button that looks like a destructive one (bad similarity), or unrelated items sharing a card (false common region).`,
  },
  {
    id: 'misconceptions',
    heading: 'Common misconceptions',
    keywords: ['misconception', 'wrong', 'myth', 'greater', 'mistake', 'quote', 'misquote'],
    body: `"The whole is GREATER than the sum" is a common misquote — the more accurate translation is "OTHER than"; the whole is qualitatively different, not merely bigger. Gestalt "laws" are strong perceptual tendencies and heuristics, not rigid laws of physics — they can conflict and be overridden by context. Gestalt principles describe perception (bottom-up organisation); they are related to but distinct from Gestalt therapy (Fritz Perls), a different discipline that borrowed the name.`,
  },
  {
    id: 'related-laws',
    heading: 'Related / adjacent laws',
    keywords: ['related', 'adjacent', 'other laws', 'focal point', 'past experience', 'how many'],
    body: `Depending on the source you will also see: the Law of Prägnanz, the Law of Focal Point (the element that stands out draws attention first), the Law of Past Experience (familiarity shapes grouping), and the Law of Symmetry & Order. Different textbooks count between 5 and 10+ "principles"; the nine treated in this deck (Proximity, Similarity, Closure, Continuation, Common Fate, Figure/Ground, Symmetry & Order, Common Region, Connectedness) are a widely used practical set for designers.`,
  },
]
