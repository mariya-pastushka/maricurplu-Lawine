import "server-only";
import {cookies} from "next/headers";
import {Icon} from "../../components/Icons";
import CoursePasswordForm from "./CoursePasswordForm";

const credentials = new Map(Object.entries(JSON.parse(process.env.COURSE_ACCESS ?? "{}")));

export async function hasCourseAccess(slug) {
  const course = credentials.get(slug);
  return Boolean(course?.token && (await cookies()).get(`course-${slug}`)?.value === course.token);
}

async function unlockCourse(slug, previousState, formData) {
  "use server";

  const course = credentials.get(slug);
  if (!course?.token || formData.get("password") !== course.password) {
    return "Неверный пароль. Попробуйте ещё раз.";
  }

  (await cookies()).set(`course-${slug}`, course.token, {
    httpOnly: true,
    sameSite: "lax",
    path: `/courses/${slug}`
  });
  return null;
}

export function CoursePassword({course}) {
  return (
    <main id="main" className="course-page">
      <a className="back" href="/#catalog"><Icon name="prev" size={17}/> Все курсы</a>
      <section className="course-overview">
        <div>
          <h1>{course.title}</h1>
          <CoursePasswordForm unlock={unlockCourse.bind(null, course.slug)}/>
        </div>
        <img src={course.cover} alt={course.alt} width="500" height="230"/>
      </section>
    </main>
  );
}
