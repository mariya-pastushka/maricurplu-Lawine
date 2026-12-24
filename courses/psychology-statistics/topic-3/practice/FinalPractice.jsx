import {Icon} from "../../../../components/Icons";
import PartNav from "../../topic-2/PartNav";
import {Practice} from "../Activities";
import {blocks} from "./finalTasks";
import "../../topic-2/topic.css";
import "../correlation.css";

export default function FinalPractice() {
  return <main id="main" className="topic-page corr-page">
    <div className="topic-hero">
      <a className="back" href="/courses/psychology-statistics/"><Icon name="prev" size={17}/> Статистика в психологии</a>
      <div className="topic-hero-grid"><div><PartNav topic={3} current={4}/>
        <h1>Практика по корреляции</h1>
        <p className="topic-lead">18 задач среднего уровня и два сложных разбора исследований. Выбери ответ или запиши свой расчёт. «На русском» переводит карточку, «Решение» можно открыть в любой момент.</p>
      </div></div>
    </div>
    <div className="topic-layout"><aside className="topic-sidebar"><nav aria-label="Блоки практики">
      <h2>Задания</h2><ul>{blocks.map(b=><li key={b.id}><a href={"#"+b.id}>{b.start}–{b.start+b.items.length-1} · {b.title}</a></li>)}</ul>
    </nav></aside><div className="topic-article">{blocks.map(b=><section className="topic-part" id={b.id} key={b.id} aria-labelledby={b.id+"-title"}>
      <h2 id={b.id+"-title"}>{b.title}</h2><Practice items={b.items} start={b.start}/>
    </section>)}</div></div>
  </main>;
}
