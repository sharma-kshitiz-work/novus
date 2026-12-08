'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Check, Clock, Play } from '@untitledui/icons'
import { CourseThumbnail } from '@/components/course-thumbnail'
import { GoalRing, HomeLearningProgress } from '@/components/home-charts'
import type { PreviewState } from '@/components/empower-dashboard'
import { courseData, type Course } from '@/lib/courses'

const courseHref = (course: Course) => `/courses/${course.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

function ContinueCard({ state }: { state: PreviewState }) {
  const course = state === 'retake' ? courseData[4] : state === 'assessment' ? courseData[3] : courseData[0]
  const assessment = state === 'assessment' || state === 'retake'
  const action = state === 'new' ? 'Start first video' : state === 'assessment' ? 'Start assessment' : state === 'retake' ? 'Retake assessment' : 'Resume video'
  const progress = state === 'new' ? 0 : state === 'assessment' ? 100 : state === 'retake' ? 55 : 62
  const href = `${courseHref(course)}${assessment ? `?state=${state}&step=assessment` : state === 'new' ? '?state=not-started' : ''}`
  return <Link href={href} className="continue-card home-continue"><div className="continue-main"><div className="continue-copy"><span className="continue-dept">{course.department}</span><h2>{course.title}</h2><p>{state === 'new' ? 'Start with a short first video.' : state === 'assessment' ? 'Your videos are complete. Take the assessment when you’re ready.' : state === 'retake' ? 'Pass mark is 70%. Review the videos, then try again.' : 'Video 5 of 6 · Verifying zero energy'}</p></div><div className="continue-bottom"><div className="continue-progress"><div className="progress-label"><span>{state === 'new' ? 'A short first step' : state === 'assessment' ? 'Videos complete' : state === 'retake' ? 'Assessment score' : 'Course progress'}</span>{state !== 'new' && <strong>{progress}%</strong>}</div><div className="progress-track"><span style={{ width: `${progress}%` }} /></div></div><span className="primary-action">{action}<Play size={15} aria-hidden="true" /></span></div></div><CourseThumbnail course={course} time={state === 'new' ? '12 min' : assessment ? '10 min' : '7 min left'} /></Link>
}

function WeeklyCheckin({ state }: { state: PreviewState }) {
  const isNew = state === 'new'; const met = state === 'goal-met'; const minutes = isNew ? 0 : met ? 52 : 32
  const completedCourses = courseData.filter(course => course.status === 'Completed').length
  return <section className={`panel weekly-panel ${met ? 'goal-met-panel' : ''}`}><div className="goal-header"><div><h2>This week&apos;s goal</h2><p>45 minutes a week · starts again every Monday</p></div><Link className="text-link" href="/progress">View progress <ArrowRight size={15} aria-hidden="true" /></Link></div><div className="goal-main"><GoalRing minutes={minutes} met={met} /><div className="goal-copy"><strong>{isNew ? 'Start your week' : met ? 'Goal reached' : '13 min to go'}</strong><span>{isNew ? 'Watch any video to start counting.' : met ? 'Well done. A new week starts on Monday.' : 'A new week starts on Monday.'}</span></div></div><div className="goal-footer"><span className="goal-achievement">{isNew ? <><span className="achievement-play" aria-hidden="true"><Play size={14} /></span><span><b>0 videos</b> watched this week</span></> : <><span className="achievement-check" aria-hidden="true"><Check size={14} /></span><span><b>{completedCourses} {completedCourses === 1 ? 'course' : 'courses'}</b> completed so far</span></>}</span></div></section>
}

function DeadlinesPanel() {
  const items = courseData.filter(course => course.status !== 'Completed' && course.dueDate).sort((a, b) => (a.dueDate ?? '').localeCompare(b.dueDate ?? '')).slice(0, 3)
  return <section className="panel deadlines-panel"><div className="deadline-heading"><h2>Deadlines</h2><Link href="/courses" className="text-link">View all <ArrowRight size={15} aria-hidden="true" /></Link></div><div className="deadline-list">{items.map(course => { const overdue = course.dueDate! < '2026-11-30'; const date = new Date(`${course.dueDate}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' }); const overdueDays = Math.floor((Date.parse('2026-11-30T12:00:00Z') - Date.parse(`${course.dueDate}T12:00:00Z`)) / 86400000); return <Link href={courseHref(course)} className={`deadline-item ${overdue ? 'is-overdue' : ''}`} key={course.title}>{!overdue && <span className="deadline-icon due-icon"><Clock size={17} aria-hidden="true" /></span>}<span className="deadline-info"><strong>{course.title}</strong><span className={overdue ? 'overdue-copy' : ''}>{overdue ? `Overdue by ${overdueDays} ${overdueDays === 1 ? 'day' : 'days'}` : course.department}</span></span><time className="deadline-time" dateTime={course.dueDate}>{date}</time></Link> })}</div></section>
}

function LiveSession() {
  const [showDetails, setShowDetails] = useState(false)
  return <section className="sessions-panel"><button className="home-session-button" type="button" onClick={() => setShowDetails(!showDetails)} aria-expanded={showDetails}><span className="sessions-topline">Live Doubt Session<time dateTime="2026-12-10">Thu <strong>10 Dec</strong></time></span><span className="session-feature"><span className="home-session-title">Ask an expert: Cutting changeover time</span><span className="expert-row"><span className="expert-avatar">SI</span><span className="home-expert-copy"><strong>Suresh Iyer</strong><span>Manufacturing improvement lead</span></span></span></span><span className="session-bottom"><span><Clock size={14} aria-hidden="true" />4:00 PM · 60 min</span><span className="home-session-action">View session <ArrowRight size={15} aria-hidden="true" /></span></span>{showDetails && <span className="home-session-unavailable">Session link not available yet.</span>}</button></section>
}

function AssignedCourses() {
  const assigned = courseData.filter(course => course.status !== 'Completed' && course.dueDate).sort((a, b) => (a.dueDate ?? '').localeCompare(b.dueDate ?? ''))
  return <section className="courses-section"><div className="courses-heading"><h2>Assigned courses</h2><Link href="/courses" className="text-link courses-view">View all courses <ArrowRight size={15} aria-hidden="true" /></Link></div><div className="assigned-course-row">{assigned.slice(0, 4).map(course => <Link key={course.title} href={courseHref(course)} className="assigned-course-card"><CourseThumbnail course={course} time={`${course.durationMinutes} min`} /><div className="assigned-card-body"><span>{course.department}</span><strong>{course.title}</strong></div></Link>)}</div></section>
}

export function HomePage({ state }: { state: PreviewState }) {
  const isNew = state === 'new'
  return <div className="home-dashboard"><div className="welcome-row"><div><span className="eyebrow">MONDAY, 30 NOVEMBER 2026</span><h1>{isNew ? 'Welcome, Riya.' : 'Good morning, Riya.'}</h1><p>{isNew ? 'Your first course is ready when you are.' : state === 'goal-met' ? "You reached this week's goal. Well done." : 'A few minutes of learning today keeps you on track.'}</p></div></div><div className="primary-grid"><ContinueCard state={state} /><WeeklyCheckin state={state} /></div><div className="secondary-grid"><DeadlinesPanel /><LiveSession /></div><HomeLearningProgress state={state} /><AssignedCourses /></div>
}
