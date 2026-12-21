import Distributions from "../../../../../courses/psychology-statistics/topic-2/Distributions";
import course from "../../../../../courses/psychology-statistics";
import {CoursePassword,hasCourseAccess} from "../../../CourseAccess";

export const metadata = {
  title: "Topic 2 · Графики и форма распределения",
  description: "От исходных наблюдений к частотам, гистограммам и совместным распределениям. Подробные разборы на русском с условиями EN/RU."
};

export default async function DistributionsPage() {
  if (!(await hasCourseAccess(course.slug))) return <CoursePassword course={course}/>;
  return <Distributions/>;
}
