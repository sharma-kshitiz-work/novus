import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, FileText } from 'lucide-react'
import { notFound } from 'next/navigation'
import { courseData } from '@/lib/courses'

export const metadata: Metadata = { title: 'Assessment | EmpowerOne' }

export default async function AssessmentPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ state?: string }> }) {
  const [{ slug }, { state }] = await Promise.all([params, searchParams])
  const course = courseData.find(item => item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') === slug)
  if (!course) notFound()
  const backHref = `/courses/${slug}${state ? `?state=${encodeURIComponent(state)}&step=assessment` : '?step=assessment'}`
  return <main className="assessment-placeholder"><Link className="course-back" href={backHref}><ArrowLeft size={16} aria-hidden="true" /> Back to course</Link><div className="assessment-placeholder-card"><span className="lesson-assessment-icon"><FileText size={22} aria-hidden="true" /></span><span className="eyebrow">{course.title}</span><h1>Assessment</h1><p>The assessment will be available here.</p><Link className="primary-action" href={backHref}>Back to course</Link></div></main>
}
