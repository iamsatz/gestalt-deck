import { CourseCatalog } from '@/components/course-catalog/course-catalog'
import { COURSES } from '@/lib/courses'

export default function Page() {
  return <CourseCatalog courses={COURSES} />
}
