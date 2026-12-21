"use client";

import {useId, useState} from "react";
import {WorkedExample} from "../topic-2/Examples";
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
  return <WorkedExample copy={workbook[name]} Visual={visuals[name]}>{children}</WorkedExample>;
}

const questions = [
  {
    en:"You plot reading scores against words recalled for 18 children. What does one dot represent?",
    ru:"Ты строишь график баллов за чтение и числа слов, которые запомнили 18 детей. Что означает одна точка?",
    choices:[["One child's two scores","Два результата одного ребёнка"],["Two different children","Двух разных детей"],["The mean reading score","Средний балл за чтение"]], correct:0,
    solution:["Возьми одного ребёнка и найди оба его результата. Первый задаёт координату по горизонтали, второй — по вертикали. Вместе они определяют одну точку.","При равных парах у разных детей точки могут наложиться. Даже в этом случае каждая исходная строка соответствует одному ребёнку."]
  },
  {
    en:"Draw a scatter plot for study sessions (X) and recalled items (Y): (1, 3), (2, 5), (3, 4), (4, 7). Give the direction in one sentence.",
    ru:"Построй диаграмму для числа занятий (X) и запомненных элементов (Y): (1; 3), (2; 5), (3; 4), (4; 7). Опиши направление одним предложением.",
    solution:["На оси X отметь 1–4, на оси Y — числа до 7. Из каждой отметки X поднимись до своего Y. Третья точка находится ниже второй, четвёртая — выше обеих.","В этой выборке при большем числе занятий в целом вспоминают больше элементов. Связь положительная, хотя результаты не растут строго на каждом шаге."],
    draw:true
  },
  {
    en:"In the historical nutrition dataset, countries with higher calorie intake generally had lower infant mortality. Which sign fits?",
    ru:"В исторической выборке стран более высокой калорийности обычно соответствовала меньшая младенческая смертность. Какой знак подходит?",
    choices:[["Positive","Положительный"],["Negative","Отрицательный"],["Zero","Ноль"]],correct:1,
    solution:["При движении вправо по оси калорийности облако в целом опускается. Одному высокому значению обычно соответствует низкое значение другой переменной. Поэтому знак отрицательный."]
  },
  {
    en:"The means are x̄ = 5 and ȳ = 20. Locate A(7, 14), B(3, 24) and C(5, 27) relative to the mean lines. Which points contribute a negative product of deviations?",
    ru:"Средние равны x̄ = 5 и ȳ = 20. Куда относительно линий средних попадут A(7; 14), B(3; 24) и C(5; 27)? У каких точек произведение отклонений отрицательное?",
    solution:["A правее и ниже центра — IV квадрант. Произведение равно (+2) × (−6) = −12. B левее и выше — II квадрант, (−2) × (+4) = −8.","C лежит на вертикальной линии среднего X. Она не попадает внутрь квадранта. Её произведение равно 0 × 7 = 0. Отрицательный вклад дают A и B."]
  },
  {
    en:"Which sample shows the strongest linear association: A (r = +0.55), B (r = −0.81) or C (r = +0.24)?",
    ru:"В какой выборке наиболее тесная линейная связь: A (r = +0,55), B (r = −0,81) или C (r = +0,24)?",
    choices:[["A","A"],["B","B"],["C","C"]],correct:1,
    solution:["Сравниваем модули: 0,55, 0,81 и 0,24. Максимум у B. Минус сообщает, что облако направлено вниз; по силе связи B опережает A и C."]
  },
  {
    en:"For X = 1, 2, 3 and paired Y = 3, 2, 1, calculate Pearson’s r using deviations from the means.",
    ru:"Для X = 1, 2, 3 и попарных Y = 3, 2, 1 найди r Пирсона через отклонения от средних.",
    solution:["Оба средних равны 2. Отклонения X: −1, 0, +1. Отклонения Y: +1, 0, −1. Сумма попарных произведений равна −1 + 0 − 1 = −2.","Суммы квадратов по X и по Y равны 2 и 2. Корень из их произведения равен 2. Делим −2 на 2 и получаем r = −1. Все три точки лежат на нисходящей прямой."]
  },
  {
    en:"Pearson’s r is zero for a U-shaped set of points. Which conclusion is justified?",
    ru:"У точек на U-образной кривой коэффициент Пирсона равен нулю. Какой вывод обоснован?",
    choices:[["X and Y must be independent","X и Y обязательно независимы"],["All Y values are equal","Все значения Y одинаковы"],["A nonlinear pattern can still be present","Нелинейная закономерность всё ещё возможна"]],correct:2,
    solution:["Коэффициент измеряет линейную тенденцию. На левой ветви U при росте X значения Y уменьшаются, на правой увеличиваются. В симметричном примере эти вклады компенсируются, хотя форма графика закономерна."]
  },
  {
    en:"In the workbook matrix, read verbal–music and maths–intrapersonal. Which pair is more strongly related, and whose judgements were measured?",
    ru:"Найди в матрице пары «вербальные — музыкальные» и «математические — внутриличностные». Какая связь сильнее и чьи оценки измерены?",
    solution:["На пересечении первой пары стоит 0,37, на пересечении второй — 0,51. Обе связи положительные. Модуль 0,51 больше, значит, теснее связана вторая пара.","Данные получены из родительских оценок способностей старшего ребёнка. Вывод относится к этим оценкам; результаты независимых тестов в таблице не представлены."]
  },
  {
    en:"How many distinct pairs of different variables are there in a 7 × 7 correlation matrix?",
    ru:"Сколько уникальных пар разных переменных содержит корреляционная матрица 7 × 7?",
    choices:[["49","49"],["42","42"],["21","21"]],correct:2,
    solution:["Семь диагональных ячеек — это связи переменных с собой. Из 49 ячеек остаются 42. Каждая пара записана дважды, по обе стороны диагонали. Половина от 42 — 21."]
  },
  {
    en:"A student writes: “The country-level correlation proves that an individual who drinks more will die of cirrhosis.” Rewrite the result using the available evidence.",
    ru:"Студент пишет: «Корреляция по странам доказывает, что человек, который больше пьёт, умрёт от цирроза». Как переписать вывод в рамках имеющихся данных?",
    solution:["Подходящий ответ: «В этой выборке стран более высокое среднее потребление алкоголя связано с более высоким показателем смертности от цирроза и алкоголизма».","Единица наблюдения — страна. Пары индивидуальных измерений здесь отсутствуют. Кроме того, наблюдаемая связь сама по себе не выделяет причинный эффект и не позволяет предсказать судьбу отдельного человека."]
  },
  {
    en:"The same reaction times are converted from seconds to milliseconds. The other variable is unchanged. What happens to r?",
    ru:"Время реакции перевели из секунд в миллисекунды, а вторую переменную оставили прежней. Что произойдёт с r?",
    choices:[["Its sign reverses","Его знак сменится"],["It stays the same","Он останется прежним"],["It increases a thousandfold","Он вырастет в тысячу раз"]],correct:1,
    solution:["Все отклонения времени умножаются на 1000. В формуле r и числитель, и знаменатель увеличиваются в 1000 раз. Этот множитель сокращается. Наклон прямой в числовых единицах может измениться, теснота и направление связи сохраняются."]
  },
  {
    en:"A researcher wants to examine anxiety and depressive symptoms. Specify the observation unit, the two measurements, a suitable plot and one conclusion that would go beyond that plot.",
    ru:"Исследователь хочет изучить тревогу и выраженность депрессивных симптомов. Назови единицу наблюдения, два измерения, подходящий график и один вывод, для которого графика недостаточно.",
    solution:["Одна строка — один участник. В один и тот же период у него получают балл тревоги и балл выраженности депрессивных симптомов. Эти два значения дают координаты точки на диаграмме рассеяния.","Если облако идёт вверх, можно описать положительную связь баллов в выборке. Вывод «тревога вызвала депрессивные симптомы» требует данных о причинности; из направления облака он не следует."]
  }
];

function PlotAnswer() {
  return <figure className="topic-figure corr-plot"><figcaption>Число запомненных элементов</figcaption>
    <svg viewBox="0 0 320 152" role="img" aria-label="Точки (1; 3), (2; 5), (3; 4), (4; 7)">
      {Array.from({length:8},(_,i)=><g key={i}><line x1="32" x2="302" y1={124-i*15} y2={124-i*15} stroke="#cbdce6"/><text x="21" y={128-i*15}>{i}</text></g>)}
      {[[1,3],[2,5],[3,4],[4,7]].map(([x,y])=><g key={x}><circle cx={x*60} cy={124-y*15} r="5" fill="#486f89"/><text x={x*60} y="146" textAnchor="middle">{x}</text></g>)}
    </svg><figcaption>Число занятий</figcaption></figure>;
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

export function Practice({items = questions}) {
  return items.map((q,i)=>
    <WorkedExample key={i} collapsible copy={{
      en:["Question " + (i+1), "", q.en], ru:["Задание " + (i+1), "", q.ru]
    }} renderResponse={lang=><Response exercise={q} language={lang}/>}>
      {q.solution.map(line=><p key={line}>{line}</p>)}
      {q.draw && <PlotAnswer/>}
    </WorkedExample>
  );
}
