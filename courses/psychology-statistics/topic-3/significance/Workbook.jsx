"use client";

import {useState} from "react";
import {WorkedExample} from "../../topic-2/Examples";
import nullSamples from "./figures/null-samples.png";
import tenA from "./figures/work-10-a.png";
import tenB from "./figures/work-10-b.png";
import twenty from "./figures/work-20.png";
import forty from "./figures/work-40.png";
import hundred from "./figures/work-100.png";
import moodOne from "./figures/mood-1.png";
import moodTwo from "./figures/mood-2.png";
import moodRepeat from "./figures/mood-repeat.png";

const copies = {
  chance: {
    en: ["250 samples", "The population correlation is zero. Draw 250 samples, each with 15 pairs of scores.", "Does every sample give r = 0?"],
    ru: ["250 выборок", "Корреляция в генеральной совокупности равна нулю. Из неё взяли 250 выборок по 15 пар измерений.", "Получится ли r = 0 в каждой выборке?"]
  },
  jobs: {
    en: ["Autonomy and job satisfaction", "Each dot is one employee. X shows freedom to make decisions at work. Y shows job satisfaction.", "Compare the first two samples. Then find the samples with p < .05."],
    ru: ["Самостоятельность и удовлетворённость работой", "Каждая точка — один сотрудник. По горизонтали — свобода принимать решения на работе. По вертикали — удовлетворённость работой.", "Сравни первые две выборки. Затем найди выборки, где p < 0,05."]
  },
  fixed: {
    en: ["Same r, more students", "The correlation between study time and test score is r = .40 in two groups. For 10 students, p ≈ .252. For 40 students, p ≈ .011.", "What changed when the group got bigger?"],
    ru: ["Та же связь, больше студентов", "В двух группах связь времени подготовки с баллом за тест одинакова, r = 0,40. У 10 студентов p ≈ 0,252, у 40 студентов p ≈ 0,011.", "Что изменилось в большей группе?"]
  },
  use: {
    en: ["Which result matters?", "Study A: N = 1,000, r = .10. Study B: N = 13, r = .44.", "Which sample shows the stronger correlation? Which result is statistically significant at .05?"],
    ru: ["Какой результат важнее?", "Исследование A: N = 1000, r = 0,10. Исследование B: N = 13, r = 0,44.", "В какой выборке связь сильнее? В каком исследовании результат статистически значим при пороге 0,05?"]
  },
  spss: {
    en: ["Read an SPSS table", "The variables are dispositional optimism and mood disturbance measured on two occasions. Higher disturbance scores mean more difficulty with mood.", "Find optimism and mood at Time 2. Read r, p and N for that pair in both samples."],
    ru: ["Читаем таблицу SPSS", "Измерили обычный для человека уровень оптимизма и дважды оценили трудности с настроением. Чем выше балл трудностей, тем хуже человек оценил своё состояние.", "Найди пару «оптимизм и настроение во второй замер». Прочитай её r, p и N в обеих выборках."]
  },
  write: {
    en: ["Working memory and IQ", "For 24 people, the workbook reports r = .45 and p = .029.", "Find df and write one sentence for the Results section."],
    ru: ["Рабочая память и IQ", "Для 24 человек в тетради указаны r = 0,45 и p = 0,029.", "Найди df и запиши результат одним предложением."]
  },
  report: {
    en: ["Optimism and mood", "The table contains two measures of optimism and two mood disturbance scores. The same 90 people provided all four scores.", "Which pair has the strongest association? What does a minus sign mean here?"],
    ru: ["Оптимизм и настроение", "В таблице два показателя оптимизма и две оценки трудностей с настроением. Все четыре результата получены у тех же 90 человек.", "Какая пара связана сильнее всего? Что означает минус в этой таблице?"]
  }
};

function Plot({image, alt, caption}) {
  return <figure className="sig-figure">
    <img src={image.src} width={image.width} height={image.height} alt={alt}/>
    <figcaption>{caption}</figcaption>
  </figure>;
}

function NullPlot({language}) {
  const ru = language === "ru";
  return <Plot image={nullSamples}
    alt={ru ? "Высокие столбцы около нуля, низкие у краёв с обеих сторон." : "Tall bars near zero and short bars at either end."}
    caption={ru ? "По горизонтали — выборочный r. По вертикали — сколько раз он попадал в данный интервал." : "Horizontal axis: sample r. Vertical axis: number of samples in each interval."}/>;
}

const jobs = [
  {n:10, r:".588", p:".074", fig:tenA, label:"10 (A)"},
  {n:10, r:".110", p:".762", fig:tenB, label:"10 (B)"},
  {n:20, r:".372", p:".106", fig:twenty, label:"20"},
  {n:40, r:".452", p:".003", fig:forty, label:"40"},
  {n:100, r:".339", p:".001", fig:hundred, label:"100"}
];

function decimal(value, ru) {
  return ru ? value.replace(".", "0,") : value;
}

function JobPlots({language}) {
  const ru = language === "ru";
  const [index, setIndex] = useState(0);
  const sample = jobs[index];
  return <div className="corr-tool">
    <label className="topic-select">{ru ? "Показать выборку" : "Show sample"}
      <select value={index} onChange={e => setIndex(Number(e.target.value))}>
        {jobs.map(({label}, i) => <option key={label} value={i}>N = {label}</option>)}
      </select>
    </label>
    <Plot image={sample.fig}
      alt={(ru ? "Самостоятельность и удовлетворённость работой, " : "Autonomy and job satisfaction, ") + "N = " + sample.n + ", r = " + decimal(sample.r, ru)}
      caption={"r(" + (sample.n - 2) + ") = " + decimal(sample.r, ru) + ", p = " + decimal(sample.p, ru)}/>
    <table className="topic-table sig-numbers"><caption>{ru ? "Все пять выборок" : "All five samples"}</caption>
      <thead><tr>{["N", "df", "r", "p"].map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
      <tbody>{jobs.map(sample => <tr key={sample.label}><th scope="row">{sample.label}</th><td>{sample.n-2}</td><td>{decimal(sample.r, ru)}</td><td>{decimal(sample.p, ru)}</td></tr>)}</tbody>
    </table>
  </div>;
}

const spssData = {
  15: [["−.232", ".405", ""], ["−.512", ".051", ""], [".645", ".009", "**"]],
  45: [["−.335", ".025", "*"], ["−.343", ".021", "*"], [".668", ".000", "**"]]
};
const varNames = {
  en:["Dispositional optimism", "Mood disturbance (Time 1)", "Mood disturbance (Time 2)"],
  ru:["Устойчивый оптимизм", "Трудности с настроением (замер 1)", "Трудности с настроением (замер 2)"]
};

function SpssTable({language}) {
  const ru = language === "ru";
  const names = varNames[language];
  const [n, setN] = useState(15);
  const [ot1, ot2, t12] = spssData[n];
  const pairs = [[null, ot1, ot2], [ot1, null, t12], [ot2, t12, null]];
  const shortNames = ru ? ["Оптимизм и замер 1", "Оптимизм и замер 2", "Замеры 1 и 2"] :
    ["Optimism and Time 1", "Optimism and Time 2", "Time 1 and Time 2"];
  return <div className="corr-tool">
    <label className="topic-select">{ru ? "Число участников" : "Number of participants"}
      <select value={n} onChange={e => setN(Number(e.target.value))}>
        <option value={15}>N = 15</option><option value={45}>N = 45</option>
      </select>
    </label>
    <table className="topic-table sig-pairs">
      <caption>{ru ? "Три пары показателей" : "Three pairs of scores"} · N = {n}</caption>
      <thead><tr><th scope="col">{ru ? "Пара" : "Pair"}</th><th scope="col">r</th><th scope="col">p</th></tr></thead>
      <tbody>{spssData[n].map(([r, p], index) => <tr key={index}>
        <th scope="row">{shortNames[index]}</th><td>{decimal(r, ru)}</td><td>{p === ".000" ? (ru ? "< 0,001" : "< .001") : decimal(p, ru)}</td>
      </tr>)}</tbody>
    </table>
    <details className="corr-data"><summary>{ru ? "Посмотреть полную таблицу SPSS" : "View the full SPSS table"}</summary>
    <p className="distribution-note sig-scroll-hint">{ru ? "Прокрути таблицу вправо до второго замера." : "Scroll the table to the right to see Time 2."}</p>
    <div className="corr-scroll" tabIndex={0} role="region" aria-label={ru ? "Таблица SPSS" : "SPSS table"}>
      <table className="topic-table sig-spss">
        <caption>{ru ? "Корреляции" : "Correlations"} · N = {n}</caption>
        <thead><tr><th scope="col">{ru ? "Переменная" : "Variable"}</th><th scope="col">{ru ? "Строка SPSS" : "SPSS row"}</th>{names.map(name => <th key={name} scope="col">{name}</th>)}</tr></thead>
        {names.map((name, i) => <tbody key={name}>
          <tr><th scope="rowgroup" rowSpan={3}>{name}</th><th scope="row">Pearson Correlation</th>
            {pairs[i].map((pair, j) => <td key={j}>{pair ? <>{decimal(pair[0],ru)}<sup>{pair[2]}</sup></> : "1"}</td>)}</tr>
          <tr><th scope="row">Sig. (2-tailed)</th>{pairs[i].map((pair, j) => <td key={j}>{pair ? decimal(pair[1],ru) : "—"}</td>)}</tr>
          <tr><th scope="row">N</th>{names.map(v => <td key={v}>{n}</td>)}</tr>
        </tbody>)}
      </table>
    </div>
    <p className="distribution-note">{ru ? "* p < 0,05. ** p < 0,01. Тире стоит там, где переменная сравнивается с собой." : "* p < .05. ** p < .01. A dash marks a variable paired with itself in the p-value row."}</p>
    </details>
  </div>;
}

function ReportMatrix({language}) {
  const ru = language === "ru";
  const names = ru ? ["Устойчивый оптимизм", "Оптимизм в ситуации", "Настроение (замер 2)", "Настроение (замер 1)"] :
    ["Dispositional optimism", "Situational optimism", "Mood disturbance (Time 2)", "Mood disturbance (Time 1)"];
  const rows = [[], [".30**"], ["−.33**", "−.39**"], ["−.25*", "−.28*", ".70**"]];
  return <div className="sig-report">
    <table className="topic-table sig-matrix">
      <caption>{ru ? "Таблица 1. Оптимизм и трудности с настроением" : "Table 1. Optimism and mood disturbance"} (df = 88)</caption>
      <thead><tr><th scope="col">{ru ? "Показатель" : "Variable"}</th>{names.map((name,j) => <th key={name} scope="col" title={name}>{j+1}</th>)}</tr></thead>
      <tbody>{names.map((name,i) => <tr key={name}><th scope="row">{i+1}. {name}</th>
        {names.map((key,j) => <td key={key}>{j<i ? decimal(rows[i][j],ru) : j===i ? "—" : ""}</td>)}</tr>)}</tbody>
    </table>
    <p className="distribution-note">{ru ? "* p < 0,05. ** p < 0,01. Номера столбцов соответствуют номерам строк." : "* p < .05. ** p < .01. Column numbers match the numbered rows."}</p>
  </div>;
}

const visuals = {chance: NullPlot, jobs: JobPlots, spss: SpssTable, report: ReportMatrix};

export function Example({name, children}) {
  return <WorkedExample fullLanguageButton copy={copies[name]} Visual={visuals[name]}>{children}</WorkedExample>;
}

const moodPlots = [
  [moodOne, "Оптимизм и настроение в первый замер", "Выше оптимизм — обычно ниже балл трудностей с настроением. Точки заметно разбросаны. В таблице это r = −0,25."],
  [moodTwo, "Оптимизм и настроение во второй замер", "Облако снова идёт вниз. Связь чуть сильнее, чем при первом замере. Сравни модули −0,33 и −0,25."],
  [moodRepeat, "Настроение в первый и второй замеры", "Облако поднимается. Люди с высокими баллами трудностей в первый раз часто получали высокие баллы и во второй. В таблице r = 0,70."]
];

export function MoodPlots() {
  const [index,setIndex] = useState(0);
  const [fig,title,caption] = moodPlots[index];
  return <div className="corr-tool">
    <label className="topic-select">Сравнить графики
      <select value={index} onChange={e => setIndex(Number(e.target.value))}>
        {moodPlots.map(([,name], i) => <option key={name} value={i}>{name}</option>)}
      </select>
    </label>
    <Plot image={fig} alt={title} caption={caption}/>
  </div>;
}
