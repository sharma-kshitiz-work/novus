import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { courseData, sampleAssessments } from '@/lib/courses'
import { AssessmentPage } from '@/components/assessment-page'

export const metadata: Metadata = { title: 'Assessment | EmpowerOne' }

export default async function Page({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ state?: string }> }) {
  const [{ slug }, { state }] = await Promise.all([params, searchParams])
  const course = courseData.find(item => item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') === slug)
  if (!course) notFound()
  return <AssessmentPage course={course} slug={slug} questions={sampleAssessments[course.title] ?? []} preview={state} />
}
