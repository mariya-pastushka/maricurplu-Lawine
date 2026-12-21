import Variability from "../../../../../courses/psychology-statistics/topic-2/Variability";
import course from "../../../../../courses/psychology-statistics";
import {CoursePassword,hasCourseAccess} from "../../../CourseAccess";

export const metadata = {
  title: "Topic 2 · Меры разброса",
  description: "Квартили, размах, диаграммы размаха, выборочная дисперсия и стандартное отклонение."
};

export default async function VariabilityPage() {
  if (!(await hasCourseAccess(course.slug))) return <CoursePassword course={course}/>;
  return <Variability/>;
}
