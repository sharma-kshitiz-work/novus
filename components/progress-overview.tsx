import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { courseData, type Course } from '@/lib/courses'
import type { PreviewState } from '@/components/empower-dashboard'

type Week = { date: string; minutes: number }
type Result = Course & { latestAssessment: NonNullable<Course['latestAssessment']> }

const passMark = 70
const weeklyGoal = 45

// Sample-only results for the further-along preview; usual course data stays unchanged.
const furtherResults: Record<string, { score: number; date: string }> = {
  'Lockout/Tagout Essentials': { score: 92, date: '2026-11-29' },
  'Machine Guarding Basics': { score: 64, date: '2026-11-28' },
  'Fire Safety and Evacuation': { score: 55, date: '2026-11-27' },
  'Root Cause Analysis with 5 Whys': { score: 78, date: '2026-11-26' },
  'Reading SPC Charts': { score: 82, date: '2026-11-25' },
  '5S on the Shop Floor': { score: 86, date: '2026-11-23' },
}

function getCourses(state: PreviewState): Course[] {
  if (state === 'new') return courseData.map(course => ({ ...course, status: 'Not started', progress: 0, latestAssessment: undefined }))
  if (state === 'further-along') return courseData.map(course => {
    const result = furtherResults[course.title]
    return result ? { ...course, status: result.score >= passMark ? 'Completed' : 'Retake needed', progress: 100, latestAssessment: result } : course
  })
  return courseData
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`))
}

function CourseOverview({ courses }: { courses: Course[] }) {
  const groups = [
    { label: 'Completed', count: courses.filter(course => course.status === 'Completed').length, color: 'done' },
    { label: 'In progress', count: courses.filter(course => !['Completed', 'Not started'].includes(course.status)).length, color: 'active' },
    { label: 'Not started', count: courses.filter(course => course.status === 'Not started').length, color: 'not-started' },
  ]
  let previous = 0
  return <section className="panel progress-overview-card progress-courses-card" aria-labelledby="progress-courses-title">
    <div className="progress-section-heading"><h2 id="progress-courses-title">Courses</h2><p>See where your courses stand.</p></div>
    <figure className="progress-course-figure">
      <div className="progress-donut" aria-hidden="true">
        <svg viewBox="0 0 120 120"><circle className="progress-donut-track" cx="60" cy="60" r="48" />{groups.map(group => {
          const offset = previous
          previous += group.count / courses.length * 100
          return <circle key={group.label} className={`progress-donut-${group.color}`} cx="60" cy="60" r="48" pathLength="100" strokeDasharray={`${group.count / courses.length * 100} ${100 - group.count / courses.length * 100}`} strokeDashoffset={-offset} />
        })}</svg>
        <div className="progress-donut-center"><strong>{courses.length}</strong><span>courses</span></div>
      </div>
      <figcaption><ul className="progress-course-key">{groups.map(group => <li key={group.label}><span className={`progress-key-dot progress-key-${group.color}`} aria-hidden="true" /><span>{group.label}</span><strong>{group.count}</strong></li>)}</ul></figcaption>
    </figure>
    <Link className="text-link progress-view-courses" href="/courses">View courses <ArrowRight size={15} aria-hidden="true" /></Link>
  </section>
}

function AssessmentResults({ courses }: { courses: Course[] }) {
  const results = courses.filter((course): course is Result => !!course.latestAssessment).sort((a, b) => b.latestAssessment.date.localeCompare(a.latestAssessment.date))
  const retake = results.find(course => course.latestAssessment.score < passMark)
  const average = results.length ? Number((results.reduce((sum, course) => sum + course.latestAssessment.score, 0) / results.length).toFixed(1)) : 0
  return <section className="panel progress-overview-card progress-results-card" aria-labelledby="progress-results-title">
    <div className="progress-section-heading"><h2 id="progress-results-title">Assessment results</h2><p>Your latest score for each course.</p></div>
    {results.length ? <>
      <div className="progress-result-summary"><strong>Average score: {average}%</strong><span>Pass mark: {passMark}%</span></div>
      <figure className="progress-result-figure" aria-label={`Latest assessment scores, with a ${passMark}% pass mark`}>
        <div className="progress-score-scale" aria-hidden="true"><span>0%</span><span>100%</span></div>
        <ul className="progress-score-list">{results.map(course => <li key={course.title}>
          <div className="progress-score-label"><strong>{course.title}</strong><span className={course.latestAssessment.score >= passMark ? 'progress-passed' : 'progress-retake'}>{course.latestAssessment.score}% · {course.latestAssessment.score >= passMark ? 'Passed' : 'Retake needed'}</span></div>
          <div className="progress-score-track" aria-hidden="true"><span className={course.latestAssessment.score >= passMark ? 'progress-score-fill' : 'progress-score-fill is-retake'} style={{ width: `${course.latestAssessment.score}%` }} /><i /></div>
        </li>)}</ul>
      </figure>
      <details className="progress-data"><summary>View chart data</summary><ul>{results.map(course => <li key={course.title}>{course.title}: {course.latestAssessment.score}%, {course.latestAssessment.score >= passMark ? 'Passed' : 'Retake needed'}, {formatDate(course.latestAssessment.date)}</li>)}</ul></details>
      {retake && <Link className="primary-action progress-retake-action" href={`/courses/${retake.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}/assessment`}>Retake assessment <ArrowRight size={16} aria-hidden="true" /></Link>}
    </> : <p className="progress-empty">No assessment results yet. Your scores will appear here after you take an assessment.</p>}
  </section>
}

function LearningTime({ weeks }: { weeks: Week[] }) {
  const fullWeeks = weeks.slice(0, -1)
  const currentWeek = weeks[weeks.length - 1]
  const met = fullWeeks.filter(week => week.minutes >= weeklyGoal).length
  const maxMinutes = Math.max(70, ...weeks.map(week => week.minutes))
  return <section className="panel progress-overview-card progress-time-card" aria-labelledby="progress-time-title">
    <div className="progress-time-heading"><div className="progress-section-heading"><h2 id="progress-time-title">Learning time</h2><p>Your minutes each week for the last 12 weeks.</p></div><span className="progress-goal-label">Weekly goal: {weeklyGoal} min</span></div>
    {weeks.length ? <>
      <div className="progress-time-summary"><strong>{met} of {fullWeeks.length} full weeks met your goal.</strong><span>This week: {currentWeek.minutes} min.{currentWeek.minutes >= weeklyGoal ? ' Goal reached.' : ''}</span></div>
      <figure className="progress-week-figure" aria-label={`Weekly learning time for the last 12 weeks. Weekly goal: ${weeklyGoal} minutes.`}>
        <div className="progress-week-chart" style={{ '--goal-position': `${weeklyGoal / maxMinutes * 100}%` } as React.CSSProperties} aria-hidden="true">
          {weeks.map((week, index) => <div className={`progress-week-column ${index === weeks.length - 1 ? 'is-current' : ''}`} key={week.date}><span className="progress-week-date">{week.date}</span><div className="progress-week-plot"><span className="progress-week-bar" style={{ '--week-size': `${week.minutes / maxMinutes * 100}%` } as React.CSSProperties} /><i /></div><span className="progress-week-minutes">{week.minutes} min</span></div>)}
        </div>
      </figure>
      <details className="progress-data"><summary>View chart data</summary><ul>{weeks.map((week, index) => <li key={week.date}>Week of {week.date}: {week.minutes} min{index === weeks.length - 1 ? ' (this week)' : ''}{week.minutes >= weeklyGoal ? ', goal reached' : ''}</li>)}</ul></details>
    </> : <p className="progress-empty">Your learning time will appear here when you start a course.</p>}
  </section>
}

export function ProgressOverview({ state, weekly }: { state: PreviewState; weekly: Week[] }) {
  const courses = getCourses(state)
  const weeks = state === 'new' ? [] : weekly.map((week, index) => index === weekly.length - 1 && state === 'goal-met' ? { ...week, minutes: 52 } : week)
  return <div className="progress-overview"><div className="progress-overview-grid"><CourseOverview courses={courses} /><AssessmentResults courses={courses} /></div><LearningTime weeks={weeks} /></div>
}
