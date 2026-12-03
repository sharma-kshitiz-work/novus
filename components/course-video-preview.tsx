'use client'

import { useState } from 'react'
import { Play } from 'lucide-react'
import type { Course } from '@/lib/courses'

export function CourseVideoPreview({ course, action }: { course: Course; action: string }) {
  const [notice, setNotice] = useState(false)

  return <div className={`lesson-player art-${course.color}`}>
    <div className="lesson-player-grid" aria-hidden="true" />
    <div className="lesson-player-art" aria-hidden="true"><span>{course.icon}</span></div>
    <div className="lesson-player-content">
      <span className="lesson-player-label">Video preview</span>
      <button type="button" className="lesson-player-play" onClick={() => setNotice(true)} aria-label={`${action} — video preview`}><Play size={22} fill="currentColor" aria-hidden="true" /></button>
      <span className="lesson-player-message" aria-live="polite">{notice ? 'Videos will play here.' : action}</span>
    </div>
  </div>
}
