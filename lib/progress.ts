'use client'

import { useCallback, useEffect, useState } from 'react'

function storageKey(courseSlug: string) {
  return `gd:progress:${courseSlug}`
}

function load(courseSlug: string): Set<string> {
  try {
    if (typeof window === 'undefined') return new Set()
    const raw = localStorage.getItem(storageKey(courseSlug))
    if (!raw) return new Set()
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed) || !parsed.every((s) => typeof s === 'string')) return new Set()
    return new Set(parsed)
  } catch {
    return new Set()
  }
}

function save(courseSlug: string, completed: Set<string>) {
  try {
    localStorage.setItem(storageKey(courseSlug), JSON.stringify([...completed]))
  } catch {
    // localStorage unavailable (private mode, etc.) — progress just won't persist
  }
}

export function useCourseProgress(courseSlug: string, lessonSlugs: string[]) {
  // Lazy-init from localStorage so the bar doesn't flash 0/N on every visit.
  const [completed, setCompleted] = useState<Set<string>>(() => load(courseSlug))

  useEffect(() => {
    setCompleted(load(courseSlug))
  }, [courseSlug])

  const toggle = useCallback(
    (slug: string) => {
      setCompleted((prev) => {
        const next = new Set(prev)
        if (next.has(slug)) next.delete(slug)
        else next.add(slug)
        save(courseSlug, next)
        return next
      })
    },
    [courseSlug],
  )

  const markComplete = useCallback(
    (slug: string) => {
      setCompleted((prev) => {
        if (prev.has(slug)) return prev
        const next = new Set(prev).add(slug)
        save(courseSlug, next)
        return next
      })
    },
    [courseSlug],
  )

  const resetAll = useCallback(() => {
    const empty = new Set<string>()
    setCompleted(empty)
    save(courseSlug, empty)
  }, [courseSlug])

  const total = lessonSlugs.length
  const done = lessonSlugs.filter((s) => completed.has(s)).length
  const percent = total ? Math.round((done / total) * 100) : 0

  return { completed, toggle, markComplete, resetAll, done, total, percent }
}

/** Read-only snapshot for places that just need a percentage (e.g. catalog cards). */
export function readCourseProgress(courseSlug: string, lessonSlugs: string[]) {
  if (typeof window === 'undefined') {
    return { done: 0, total: lessonSlugs.length, percent: 0 }
  }
  const completed = load(courseSlug)
  const total = lessonSlugs.length
  const done = lessonSlugs.filter((s) => completed.has(s)).length
  return { done, total, percent: total ? Math.round((done / total) * 100) : 0 }
}
