import {notFound} from "next/navigation";
import {courses} from "../../../courses";
import {Icon} from "../../../components/Icons";
import {telegram} from "../../../components/Shell";
import {CoursePassword,hasCourseAccess} from "../CourseAccess";
export function generateStaticParams(){return courses.map(({slug})=>({slug}));}
export const dynamicParams=false;
export async function generateMetadata({params}){const {slug}=await params;return {title:courses.find(course=>course.slug===slug)?.title};}
export default async function CoursePage({params}){
  const {slug}=await params;
  const course=courses.find(item=>item.slug===slug);
  if(!course) notFound();
  if (!(await hasCourseAccess(slug))) return <CoursePassword course={course}/>;
  return <main id="main" className="course-page">
    <a className="back" href="/#catalog"><Icon name="prev" size={17}/> Все курсы</a>
    <section className="course-overview">
      <div>
        {!course.lessons && <p className="eyebrow">{course.category}</p>}
        <h1>{course.title}</h1>
        {course.lessons ? (
          <nav aria-label="Темы курса" className="course-topic-links">
            {course.lessons.map(lesson => <a key={lesson.href} className="course-contact" href={lesson.href} lang="en">{lesson.label} <Icon name="next" size={17}/></a>)}
          </nav>
        ) : (
          <>
            <p>{course.intro}</p>
            <a className="course-contact" href={telegram} target="_blank" rel="noopener noreferrer">Обсудить курс <Icon name="telegram" size={17}/></a>
          </>
        )}
      </div>
      <img src={course.cover} alt={course.alt} width="500" height="230"/>
    </section>
  </main>
}
