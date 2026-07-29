import type { ComponentType } from 'react'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { GestaltDeck } from '@/components/gestalt-deck/gestalt-deck'
import { getCourse } from '@/lib/courses'

const COURSE_COMPONENTS: Record<string, ComponentType> = {
  'gestalt-deck': GestaltDeck,
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const course = getCourse(slug)
  if (!course) return {}
  return { title: course.title, description: course.description }
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const course = getCourse(slug)
  const Component = course ? COURSE_COMPONENTS[course.slug] : undefined
  if (!course || !Component) notFound()

  return <Component />
}
