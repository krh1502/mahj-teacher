import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { getAllProgress, saveLessonProgress } from '@/lib/progress'

export const TOTAL_LESSONS = 5

/** Lesson N is unlocked if N === 1 or lesson N-1 is completed. */
export function isLessonUnlocked(lessonNumber: number, completed: Set<string>) {
  return lessonNumber <= 1 || completed.has(String(lessonNumber - 1))
}

export function useLessonProgress() {
  const { user } = useAuth()
  const [completed, setCompleted] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    if (!user) {
      setCompleted(new Set())
      setLoading(false)
      return
    }
    setLoading(true)
    getAllProgress(user.uid)
      .then((all) => {
        if (!cancelled) setCompleted(new Set(all.filter((p) => p.completed).map((p) => p.lessonId)))
      })
      .catch((error) => console.error('Failed to load progress', error))
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [user])

  return { completed, loading }
}

/** Returns a stable function that marks a lesson complete for the current user. */
export function useMarkLessonComplete(lessonId: string) {
  const { user } = useAuth()
  const uid = user?.uid
  return useCallback(() => {
    if (!uid) return
    saveLessonProgress(uid, lessonId, { completed: true }).catch((error) =>
      console.error('Failed to save progress', error),
    )
  }, [uid, lessonId])
}
