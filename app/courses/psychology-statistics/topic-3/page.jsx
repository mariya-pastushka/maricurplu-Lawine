import Lecture from "../../../../courses/psychology-statistics/topic-3/Lecture";
import course from "../../../../courses/psychology-statistics";
import {CoursePassword, hasCourseAccess} from "../../CourseAccess";

export const metadata = {
  title: "Topic 3 · Корреляция",
  description: "Часть 1. Диаграммы рассеяния, коэффициент Пирсона, корреляционная матрица и практика."
};

export default async function TopicThreePage() {
  if (!(await hasCourseAccess(course.slug))) return <CoursePassword course={course}/>;
  return <Lecture/>;
}
