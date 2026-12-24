import course from "../../../../../courses/psychology-statistics";
import Lesson from "../../../../../courses/psychology-statistics/topic-3/ranks/Lesson";
import {CoursePassword, hasCourseAccess} from "../../../CourseAccess";

export const metadata = {title: "Topic 3 · Ранговая корреляция, выбросы и причинность"};
export default async function RanksPage() {
  if (!(await hasCourseAccess(course.slug))) return <CoursePassword course={course}/>;
  return <Lesson/>;
}
