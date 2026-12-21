import TopicTwo from "../../../../courses/psychology-statistics/topic-2/Lesson";
import course from "../../../../courses/psychology-statistics";
import {CoursePassword,hasCourseAccess} from "../../CourseAccess";

export const metadata = {
  title: "Topic 2 · Статистика в психологии",
  description: "Среднее, медиана и мода. Лекция и разобранные примеры по статистике в психологии."
};

export default async function TopicPage() {
  if (!(await hasCourseAccess(course.slug))) return <CoursePassword course={course}/>;
  return <TopicTwo/>;
}
