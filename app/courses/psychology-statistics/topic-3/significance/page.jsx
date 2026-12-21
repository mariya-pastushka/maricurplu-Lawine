import course from "../../../../../courses/psychology-statistics";
import SignificanceLesson from "../../../../../courses/psychology-statistics/topic-3/significance/Lesson";
import {CoursePassword, hasCourseAccess} from "../../../CourseAccess";

export const metadata = {
  title: "Topic 3 · Значимость корреляции",
  description: "Часть 2. Как читать p-значение, разбирать таблицы SPSS и записывать вывод о корреляции."
};

export default async function SignificancePage() {
  if (!(await hasCourseAccess(course.slug))) return <CoursePassword course={course}/>;
  return <SignificanceLesson/>;
}
