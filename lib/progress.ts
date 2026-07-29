'use client'

import { useCallback, useEffect, useState } from 'react'

function storageKey(courseSlug: string) {
  return `gd:progress:${courseSlug}`
}

function load(courseSlug: string): Set<string> {
  try {
    const raw = localStorage.getItem(storageKey(courseSlug))
    return raw ? new Set(JSON.parse(raw)) : new Set()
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
  const [completed, setCompleted] = useState<Set<string>>(() => new Set())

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
  const completed = load(courseSlug)
  const total = lessonSlugs.length
  const done = lessonSlugs.filter((s) => completed.has(s)).length
  return { done, total, percent: total ? Math.round((done / total) * 100) : 0 }
}
