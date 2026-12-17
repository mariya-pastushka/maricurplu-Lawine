import {Icon} from "../../../components/Icons";
import {WorkedExample} from "./Examples";
import PartNav from "./PartNav";
import {practiceSections} from "./practiceTasks";
import "./topic.css";

export default function Practice() {
  const total = practiceSections.reduce((sum, section) => sum + section.exercises.length, 0);
  let number = 0;
  return <main id="main" className="topic-page">
    <div className="topic-hero">
      <a className="back" href="../../"><Icon name="prev" size={17}/> Статистика в психологии</a>
      <div className="topic-hero-grid"><div>
        <PartNav current={4}/>
        <h1>Практика по частям 1 и 2</h1>
        <p className="topic-lead">{total} задачи на меры центра и разброса. Сначала запиши свой ответ, затем нажми «Решение», чтобы сверить ход расчёта.</p>
      </div></div>
    </div>
    <div className="topic-layout">
      <aside className="topic-sidebar">
        <nav aria-label="Разделы практики">
          <h2>Задачи по темам</h2>
          <ul>{practiceSections.map(({id, title}) => <li key={id}><a href={"#" + id}>{title}</a></li>)}</ul>
        </nav>
      </aside>
      <div className="topic-article">
        {practiceSections.map(({id, title, exercises}) => <section key={id} id={id} className="topic-part" aria-labelledby={id + "-title"}>
          <h2 id={id + "-title"}>{title}</h2>
          {exercises.map(({en, ru, solution, illustration}) => {
            number += 1;
            const copy = {en: ["Task " + number, ...en], ru: ["Задача " + number, ...ru]};
            return <WorkedExample key={number} copy={copy} illustration={illustration} collapsible>
              {solution}
            </WorkedExample>;
          })}
        </section>)}
      </div>
    </div>
  </main>;
}
