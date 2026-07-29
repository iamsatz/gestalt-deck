import { principles } from '@/components/gestalt-deck/data'

export type CourseMeta = {
  slug: string
  title: string
  tagline: string
  description: string
  cover: string
  lessonSlugs: string[]
}

export const COURSES: CourseMeta[] = [
  {
    slug: 'gestalt-deck',
    title: 'The Gestalt Deck',
    tagline: 'Nine ways your eye groups',
    description:
      'An interactive reference to the nine Gestalt principles of visual perception. Break each rule with a control, then put it back.',
    cover: '/gestalt-hero.png',
    lessonSlugs: principles.map((p) => p.slug),
  },
]

export function getCourse(slug: string): CourseMeta | undefined {
  return COURSES.find((c) => c.slug === slug)
}
