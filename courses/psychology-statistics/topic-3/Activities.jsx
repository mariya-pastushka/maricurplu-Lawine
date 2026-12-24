"use client";

import {useId, useState} from "react";
import {WorkedExample} from "../topic-2/Examples";
import {Fraction} from "../topic-2/Math";
import Evidence from "./practice/Evidence";
import {questions} from "./practice/correlation";
import {CountryFigure, MatrixFigure} from "./Figures";

const workbook = {
  design: {
    en: ["Three questions from psychology", "Does anxiety vary with the severity of depressive symptoms? Is a child’s extraversion related to their parent’s extraversion? Can the number of items recalled in a memory task help predict reading ability?", "For each question, identify a pair of measurements that belongs in one row."],
    ru: ["Три вопроса из психологии", "Связана ли тревога с выраженностью депрессивных симптомов? Связана ли экстраверсия ребёнка с экстраверсией его родителя? Можно ли по числу воспроизведённых элементов в задании на память предсказать результат теста по чтению?", "Какие два измерения нужно записать в одну строку в каждом случае?"]
  },
  recall: {
    en: ["From a list to a scatter plot", "Four students had 1, 2, 3 and 4 opportunities to review a word list. In that order, they recalled 4, 6, 5 and 8 words.", "Plot the pairs. Does the drop from 6 to 5 change the overall direction?"],
    ru: ["От списка к диаграмме", "Четверо студентов повторили список слов соответственно 1, 2, 3 и 4 раза. Они вспомнили 4, 6, 5 и 8 слов в том же порядке.", "Отметь пары на графике. Как снижение с 6 до 5 влияет на общее направление?"]
  },
  byhand: {
    en: ["Pearson’s r by hand", "Three participants have paired scores of (1, 1), (2, 3) and (3, 2) on two short tasks.", "Calculate Pearson’s r. Why is it positive even though the last participant’s second score is lower?"],
    ru: ["Коэффициент Пирсона вручную", "Трое участников получили в двух коротких заданиях пары баллов (1; 1), (2; 3) и (3; 2).", "Вычисли r Пирсона. Почему он положительный, хотя у последнего участника балл по второму заданию ниже, чем у предыдущего?"]
  },
  alcohol: {
    en: ["Example 1 · Fifteen countries", "Each country has two measurements: annual alcohol consumption per person and deaths from cirrhosis and alcoholism per 100,000 people.", "Read the point for France. What is the direction of the association across countries?"],
    ru: ["Пример 1 · Пятнадцать стран", "Для каждой страны даны годовое потребление алкоголя на человека и число смертей от цирроза и алкоголизма на 100 000 человек.", "Прочитай точку Франции. Какое направление связи видно при сравнении стран?"]
  },
  nutrition: {
    en: ["Example 2 · Twenty-nine countries", "This historical UN Population Studies dataset pairs daily calories per person with infant mortality per 1,000 live births.", "Describe the overall direction. Can two countries depart from that trend?"],
    ru: ["Пример 2 · Двадцать девять стран", "В историческом наборе UN Population Studies сопоставлены суточная калорийность рациона на человека и младенческая смертность на 1000 живорождений.", "Опиши общее направление. Могут ли отдельные страны отклоняться от тенденции?"]
  },
  matrix: {
    en: ["Reading a correlation matrix", "Parents rated seven abilities of their eldest child. Each cell is a correlation between two sets of ratings.", "Find maths–spatial, the strongest pair and the weakest pair of different abilities."],
    ru: ["Читаем корреляционную матрицу", "Родители оценивали семь способностей своего старшего ребёнка. Каждая ячейка показывает корреляцию между двумя наборами оценок.", "Найди связь математических и пространственных оценок. Какие две разные способности связаны сильнее всего, а какие слабее всего?"]
  }
};
const visuals = {
  alcohol: props => <CountryFigure study="alcohol" {...props}/>,
  nutrition: props => <CountryFigure study="nutrition" {...props}/>,
  matrix: MatrixFigure
};
export function WorkbookExample({name, children}) {
  return <WorkedExample fullLanguageButton copy={workbook[name]} Visual={visuals[name]}>{children}</WorkedExample>;
}

function Response({exercise, language}) {
  const id = useId();
  const [choice,setChoice] = useState(null);
  const [checked,setChecked] = useState(false);
  const [draft,setDraft] = useState("");
  const ru = language==="ru";
  if (!exercise.choices) return <label className="corr-draft">
    {ru ? "Твой ответ" : "Your answer"}
    <textarea rows="3" value={draft} onChange={e=>setDraft(e.target.value)}/>
  </label>;
  return <div className="corr-answer">
    <fieldset>
      <legend className="topic-sr">{ru ? "Варианты ответа" : "Answer choices"}</legend>
      {exercise.choices.map((labels,i)=><label key={i}>
        <input type="radio" name={id} checked={choice===i} onChange={()=>{setChoice(i);setChecked(false);}}/>
        {labels[ru?1:0]}
      </label>)}
    </fieldset>
    <button type="button" disabled={choice===null} onClick={()=>setChecked(true)}>{ru ? "Проверить" : "Check answer"}</button>
    <span role="status">{checked && (choice===exercise.correct ? (ru ? "Верно." : "Correct.") :
      (ru ? "Пока неверно. Можно выбрать ещё раз или открыть решение." : "Try another option or open the solution."))}</span>
  </div>;
}

export function Practice({items = questions, start = 1}) {
  return items.map((q, i) => <WorkedExample key={q.title[0]} fullLanguageButton collapsible taskBeforeVisual
    copy={{
      en: [(start+i) + ". " + q.title[0], q.context[0], q.task[0]],
      ru: [(start+i) + ". " + q.title[1], q.context[1], q.task[1]]
    }}
    Visual={({language}) => <Evidence figures={q.figures} language={language}/>}
    renderResponse={language => <Response exercise={q} language={language}/>}>
    <ol>{q.steps.map(step => <li key={step}>{step}</li>)}</ol>
    {q.division && <div className="topic-equation">
      <Fraction numerator={q.division[0]} denominator={q.division[1]}/> = {(q.division[0]/q.division[1]).toLocaleString("ru-RU")}
    </div>}
    {q.solutionFigures && <Evidence figures={q.solutionFigures} language="ru"/>}
    <p className="exercise-conclusion"><strong>Ответ.</strong> {q.answer}</p>
  </WorkedExample>);
}
