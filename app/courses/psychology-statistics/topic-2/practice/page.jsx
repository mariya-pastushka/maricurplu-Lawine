import Practice from "../../../../../courses/psychology-statistics/topic-2/Practice";
import course from "../../../../../courses/psychology-statistics";
import {CoursePassword,hasCourseAccess} from "../../../CourseAccess";

export const metadata = {
  title: "Topic 2 · Практика по частям 1 и 2",
  description: "Задачи по мерам центра и разброса с пошаговыми решениями."
};

export default async function PracticePage() {
  if (!(await hasCourseAccess(course.slug))) return <CoursePassword course={course}/>;
  return <Practice/>;
}
