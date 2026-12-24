import course from "../../../../../courses/psychology-statistics";
import FinalPractice from "../../../../../courses/psychology-statistics/topic-3/practice/FinalPractice";
import {CoursePassword, hasCourseAccess} from "../../../CourseAccess";

export const metadata = {title: "Topic 3 · Итоговая практика по корреляции"};
export default async function PracticePage() {
  if (!(await hasCourseAccess(course.slug))) return <CoursePassword course={course}/>;
  return <FinalPractice/>;
}
