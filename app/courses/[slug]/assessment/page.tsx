import { redirect } from 'next/navigation'

export default async function Page({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ state?: string }> }) {
  const [{ slug }, { state }] = await Promise.all([params, searchParams])
  const query = new URLSearchParams({ step: 'assessment' })
  if (state) query.set('state', state)
  redirect(`/courses/${encodeURIComponent(slug)}?${query.toString()}`)
}
