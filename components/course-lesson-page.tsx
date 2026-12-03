'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Check, Clock3, ClipboardCheck, LockKeyhole, Play } from 'lucide-react'
import { sampleAssessments, type Course } from '@/lib/courses'
import { CourseVideoPreview } from '@/components/course-video-preview'
import { AssessmentPage } from '@/components/assessment-page'

type LessonState = 'in-progress' | 'overdue' | 'not-started' | 'assessment' | 'retake' | 'completed'

function getLessonState(course: Course, preview?: string): LessonState {
  const states: LessonState[] = ['in-progress', 'overdue', 'not-started', 'assessment', 'retake', 'completed']
  if (states.includes(preview as LessonState)) return preview as LessonState
  if (course.status === 'Assessment ready') return 'assessment'
  if (course.status === 'Retake needed') return 'retake'
  if (course.status === 'Completed') return 'completed'
  if (course.status === 'Not started') return 'not-started'
  return 'in-progress'
}

function getWatchedCount(course: Course, state: LessonState) {
  if (['assessment', 'retake', 'completed'].includes(state)) return course.videos.length
  if (state === 'not-started') return 0
  const current = Number(course.detail.match(/Video (\d+) of \d+/)?.[1] ?? 2)
  return Math.min(course.videos.length, Math.max(0, current - 1))
}

export function CourseLessonPage({ course, step, state: preview }: { course: Course; slug: string; step?: string; state?: string }) {
  const state = getLessonState(course, preview)
  const watched = getWatchedCount(course, state)
  const allWatched = watched === course.videos.length
  const [selected, setSelected] = useState(step === 'review' ? 0 : Math.min(watched, course.videos.length - 1))
  const [showAssessment, setShowAssessment] = useState(step === 'assessment' && allWatched)
  const previousScore = course.latestAssessment?.score
  const initialScore = state === 'retake' ? (previousScore !== undefined && previousScore < 70 ? previousScore : 55) : state === 'completed' ? (previousScore !== undefined && previousScore >= 70 ? previousScore : 86) : null
  const [lastScore, setLastScore] = useState<number | null>(initialScore)
  const [passedScore, setPassedScore] = useState<number | null>(initialScore !== null && initialScore >= 70 ? initialScore : null)
  const passed = passedScore !== null
  const questions = sampleAssessments[course.title] ?? []
  const remainingMinutes = course.videos.slice(watched).reduce((total, video) => total + video.durationMinutes, 0)
  const dueDate = course.dueDate ? new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(`${course.dueDate}T12:00:00Z`)) : null
  const isOverdue = state === 'overdue' || (!!course.dueDate && course.dueDate < '2026-11-30' && state !== 'completed')
  const action = selected < watched ? 'Review video' : watched > 0 && selected === watched ? 'Resume video' : 'Start video'

  function selectVideo(index: number) {
    setSelected(index)
    setShowAssessment(false)
  }

  return <div className="lesson-page">
    <Link href="/courses" className="course-back"><ArrowLeft size={16} aria-hidden="true" /> My courses</Link>
    <header className="lesson-header">
      <div><span className="eyebrow">{course.department}</span><h1>{course.title}</h1></div>
      {dueDate && state !== 'completed' && <span className={`lesson-due ${isOverdue ? 'is-overdue' : ''}`}><Clock3 size={15} aria-hidden="true" />{isOverdue ? `Overdue · Due ${dueDate}` : `Due ${dueDate}`}</span>}
    </header>
    <div className="lesson-layout">
      <aside className="lesson-sidebar" aria-label="Course content">
        <section className="lesson-content-card">
          <div className="lesson-progress">
            <div className="lesson-progress-heading"><h2>Course content</h2><span>{course.durationMinutes} min</span></div>
            <p className="lesson-progress-label">{allWatched ? `All ${course.videos.length} videos watched` : `${watched} of ${course.videos.length} videos watched · ${remainingMinutes} min left`}</p>
            <div className="course-progress-track" role="progressbar" aria-label="Videos watched" aria-valuemin={0} aria-valuemax={course.videos.length} aria-valuenow={watched}><span style={{ width: `${watched / course.videos.length * 100}%` }} /></div>
          </div>
          <ol className="lesson-list">{course.videos.map((item, index) => {
            const isWatched = index < watched
            const isSelected = !showAssessment && selected === index
            return <li key={item.title}><button type="button" className={`lesson-row ${isSelected ? 'is-current' : ''}`} aria-current={isSelected ? 'true' : undefined} onClick={() => selectVideo(index)}><span className={`lesson-row-icon ${isWatched && !isSelected ? 'is-watched' : ''} ${isSelected ? 'is-playing' : ''}`}>{isSelected ? <Play size={12} fill="currentColor" aria-hidden="true" /> : isWatched ? <Check size={15} aria-hidden="true" /> : index + 1}</span><span className="lesson-row-title">{item.title}</span><span className="lesson-row-duration">{item.durationMinutes} min</span></button></li>
          })}</ol>
          <button type="button" className={`lesson-assessment ${showAssessment ? 'is-highlighted' : ''}`} disabled={!allWatched} aria-current={showAssessment ? 'true' : undefined} onClick={() => setShowAssessment(true)}>
            <span className={`lesson-assessment-icon ${!allWatched ? 'is-locked' : passed ? 'is-passed' : lastScore !== null ? 'is-retake' : ''}`}>{allWatched ? <ClipboardCheck size={17} aria-hidden="true" /> : <LockKeyhole size={17} aria-hidden="true" />}</span>
            <span className="lesson-assessment-copy"><strong>Assessment</strong><span className={passed ? 'is-passed' : lastScore !== null ? 'is-retake' : ''}>{!allWatched ? `Opens after all ${course.videos.length} videos` : passed ? `Passed · ${passedScore}%` : lastScore !== null ? `Your score ${lastScore}% · pass mark 70%` : questions.length ? `${questions.length} questions` : 'Questions not available yet'}</span></span>
            {allWatched && lastScore === null && !showAssessment && <span className="lesson-assessment-open">Open</span>}
          </button>
        </section>
      </aside>
      <section className="lesson-main" aria-label={showAssessment ? 'Assessment' : 'Video preview'}>
        {showAssessment ? <AssessmentPage questions={questions} lastScore={lastScore} passedScore={passedScore} onResult={(score) => { setLastScore(score); if (score >= 70) setPassedScore(score) }} onReview={() => selectVideo(0)} /> : <CourseVideoPreview key={selected} course={course} action={action} />}
      </section>
      {!showAssessment && <section className="course-overview"><h2>Course overview</h2><p>{course.description}</p></section>}
    </div>
  </div>
}
