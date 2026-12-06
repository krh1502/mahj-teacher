import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { isLessonUnlocked, useLessonProgress } from '@/hooks/useLessonProgress'

export default function LessonGate({ lesson, children }: { lesson: number; children: ReactNode }) {
  const { completed, loading } = useLessonProgress()

  if (loading) {
    return (
      <p role="status" className="text-center text-muted">
        Loading&hellip;
      </p>
    )
  }

  if (!isLessonUnlocked(lesson, completed)) {
    return <Navigate to="/lessons" replace />
  }

  return <>{children}</>
}
