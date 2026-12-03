'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Circle, Clock3, FileText, LockKeyhole, Play } from 'lucide-react'
import type { Course } from '@/lib/courses'
import { CourseVideoPreview } from '@/components/course-video-preview'

type LessonState = 'in-progress' | 'overdue' | 'not-started' | 'assessment' | 'retake' | 'completed' | 'video-ended' | 'last-video-ended'

function getLessonState(course: Course, preview?: string): LessonState {
  const states: LessonState[] = ['in-progress', 'overdue', 'not-started', 'assessment', 'retake', 'completed', 'video-ended', 'last-video-ended']
  if (states.includes(preview as LessonState)) return preview as LessonState
  if (course.status === 'Assessment ready') return 'assessment'
  if (course.status === 'Retake needed') return 'retake'
  if (course.status === 'Completed') return 'completed'
  if (course.status === 'Not started') return 'not-started'
  return 'in-progress'
}

function getWatchedCount(course: Course, state: LessonState) {
  if (['assessment', 'retake', 'completed', 'last-video-ended'].includes(state)) return course.videos.length
  if (state === 'not-started') return 0
  const current = Number(course.detail.match(/Video (\d+) of \d+/)?.[1] ?? 1)
  return Math.min(course.videos.length, Math.max(0, current - 1 + Number(state === 'video-ended')))
}

export function CourseLessonPage({ course, slug, step, state: preview }: { course: Course; slug: string; step?: string; state?: string }) {
  const state = getLessonState(course, preview)
  const watched = getWatchedCount(course, state)
  const finished = state === 'video-ended' || state === 'last-video-ended'
  const initialVideo = finished ? Math.max(0, watched - 1) : step === 'review' && watched > 0 ? 0 : Math.min(watched, course.videos.length - 1)
  const [selected, setSelected] = useState(initialVideo)
  const [showFinished, setShowFinished] = useState(finished)
  const video = course.videos[selected]
  const allWatched = watched === course.videos.length
  const assessmentHref = `/courses/${slug}/assessment${preview ? `?state=${encodeURIComponent(preview)}` : ''}`
  const dueDate = course.dueDate ? new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(`${course.dueDate}T12:00:00Z`)) : null
  const isOverdue = state === 'overdue' || (!!course.dueDate && course.dueDate < '2026-11-30' && state !== 'completed')
  const action = selected < watched ? 'Review video' : watched > 0 ? 'Resume video' : 'Start video'

  function selectVideo(index: number) {
    setSelected(index)
    setShowFinished(false)
  }

  return <div className="lesson-page">
    <Link href="/courses" className="course-back"><ArrowLeft size={16} aria-hidden="true" /> My courses</Link>
    <header className="lesson-header">
      <div><span className="eyebrow">{course.department}</span><h1>{course.title}</h1></div>
      {dueDate && state !== 'completed' && <span className={`lesson-due ${isOverdue ? 'is-overdue' : ''}`}><Clock3 size={15} aria-hidden="true" />{isOverdue ? `Overdue · Due ${dueDate}` : `Due ${dueDate}`}</span>}
    </header>
    <div className="lesson-layout">
      <section className="lesson-main" aria-labelledby="current-video-title">
        <CourseVideoPreview key={selected} course={course} action={action} />
        <div className="lesson-current">
          <div><span className="lesson-overline">Video {selected + 1} of {course.videos.length} <span aria-hidden="true">·</span> {video.durationMinutes} min</span><h2 id="current-video-title">{video.title}</h2><p>{selected === watched && watched > 0 && (state === 'in-progress' || state === 'overdue') ? 'Partway through · Video preview' : 'Videos will play here.'}</p></div>
        </div>
        {showFinished && <div className="lesson-finished" role="status"><CheckCircle2 size={20} aria-hidden="true" /><div><strong>{allWatched ? 'All videos watched' : 'Video finished'}</strong><p>{allWatched ? 'Your assessment is ready.' : 'Continue with the next video.'}</p></div>{allWatched ? <Link className="primary-action" href={assessmentHref}>Start assessment <ArrowRight size={16} aria-hidden="true" /></Link> : <button className="primary-action" type="button" onClick={() => selectVideo(watched)}>Next video <ArrowRight size={16} aria-hidden="true" /></button>}</div>}
      </section>
      <aside className="lesson-sidebar" aria-label="Course content">
        <section className="lesson-content-card">
          <div className="lesson-progress"><div className="lesson-progress-heading"><h2>Course content</h2><span>{course.durationMinutes} min</span></div><div className="lesson-progress-label"><strong>{watched} of {course.videos.length} videos watched</strong><span>{Math.round(watched / course.videos.length * 100)}%</span></div><div className="course-progress-track" role="progressbar" aria-label="Videos watched" aria-valuemin={0} aria-valuemax={course.videos.length} aria-valuenow={watched}><span style={{ width: `${watched / course.videos.length * 100}%` }} /></div></div>
          <ol className="lesson-list">{course.videos.map((item, index) => {
            const isWatched = index < watched
            const isSelected = selected === index
            const available = isWatched || index === watched
            const label = isSelected ? 'Now playing' : isWatched ? 'Watched' : index === watched ? 'Next' : 'Locked'
            const Icon = isWatched ? Check : isSelected ? Play : available ? Circle : LockKeyhole
            return <li key={item.title}><button type="button" className={`lesson-row ${isSelected ? 'is-current' : ''}`} disabled={!available} aria-current={isSelected ? 'true' : undefined} onClick={() => selectVideo(index)}><span className={`lesson-row-icon ${isWatched ? 'is-watched' : ''}`}><Icon size={15} aria-hidden="true" /></span><span className="lesson-row-copy"><strong>{item.title}</strong><span>{label} <span aria-hidden="true">·</span> {item.durationMinutes} min</span></span><span className="lesson-row-number">{String(index + 1).padStart(2, '0')}</span></button></li>
          })}</ol>
          <div className={`lesson-assessment ${step === 'assessment' ? 'is-highlighted' : ''}`} id="assessment">
            <div className="lesson-assessment-heading"><span className="lesson-assessment-icon">{allWatched ? <FileText size={18} aria-hidden="true" /> : <LockKeyhole size={18} aria-hidden="true" />}</span><div><h3>Assessment</h3><span>{state === 'completed' ? 'Passed · 86%' : state === 'retake' ? 'Assessment score · 55%' : allWatched ? 'Assessment ready' : 'Locked'}</span></div></div>
            <p>{state === 'completed' ? 'You passed the assessment.' : state === 'retake' ? 'Pass mark is 70%. Review the videos, then try again.' : allWatched ? 'Your assessment is ready.' : 'Watch all videos to unlock the assessment.'}</p>
            {allWatched && state !== 'completed' && <Link className="primary-action lesson-assessment-action" href={assessmentHref}>{state === 'retake' ? 'Retake assessment' : 'Start assessment'} <ArrowRight size={16} aria-hidden="true" /></Link>}
            {state === 'completed' && <button type="button" className="lesson-review" onClick={() => selectVideo(0)}>Review videos <ArrowRight size={16} aria-hidden="true" /></button>}
          </div>
        </section>
      </aside>
    </div>
  </div>
}
