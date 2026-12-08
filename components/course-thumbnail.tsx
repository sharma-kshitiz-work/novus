import type { Course } from '@/lib/courses'

export function CourseThumbnail({ course, time }: { course: Course; time?: string }) {
  return <div className="course-thumbnail"><img src={course.thumbnail} alt="" />{time && <span className="media-tag">{time}</span>}</div>
}
