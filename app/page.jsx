import Gallery from "../components/Gallery";
import {courses} from "../courses";
export default function Home(){
  return <main id="main"><section className="hero" aria-labelledby="hero-title">
    <div className="hero-copy"><div className="eyebrow"><span className="little-star" aria-hidden="true">✦</span> Учебная платформа</div>
    <h1 id="hero-title">Сложное<br/><em>сложится<span>.</span></em></h1>
    <p>Выбирай курс и разбирайся в своём темпе.</p></div>
    <div className="hero-art"><img src="/art/lawine.svg" alt="Заснеженный альпийский хребет с флагом на вершине в утреннем свете" width="560" height="335"/></div>
  </section><Gallery courses={courses}/></main>
}
