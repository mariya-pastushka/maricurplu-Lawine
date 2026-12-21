"use client";

import {useId, useState} from "react";
import {days, examples, frequencyRows, ketchup, orderedSample, sample, secondSample} from "./data";

const chartInk = "#526f81";
const accent = "#a54667";
const number = (value, language, digits = 1) =>
  value.toLocaleString(language === "ru" ? "ru-RU" : "en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits
  });

export function Table({headers, rows, total}) {
  return (
    <table className="topic-table">
      <thead><tr>{headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr></thead>
      <tbody>{rows.map(([label, ...values], row) => (
        <tr key={row}><th scope="row">{label}</th>{values.map((value, i) => <td key={i}>{value}</td>)}</tr>
      ))}</tbody>
      {total && <tfoot><tr><th scope="row">{total[0]}</th>{total.slice(1).map((value, i) => <td key={i}>{value}</td>)}</tr></tfoot>}
    </table>
  );
}

export function FrequencyTable({language, second = false, entries = frequencyRows}) {
  const ru = language === "ru";
  const labels = ru ? ["Концентрация (нг/дл)", "Частота", "Процент", "Накопленный %"] :
    ["Saliva testosterone (ng/dl)", "Frequency", "Percentage", "Cumulative percentage"];
  if (second) {
    return <Table headers={labels.slice(0, 2)} rows={secondSample} total={[ru ? "Итого" : "Total", 25]}/>;
  }
  const size = entries.reduce((sum, [, count]) => sum + count, 0);
  let cumulative = 0;
  const rows = entries.map(([score, count]) => {
    cumulative += count;
    return [score, count, number(count / size * 100, language), number(cumulative / size * 100, language)];
  });
  return <Table headers={labels} rows={rows} total={[ru ? "Итого" : "Total", size, number(100, language), "—"]}/>;
}

export function KetchupTable({language}) {
  const ru = language === "ru";
  return <Table
    headers={ru ? ["Код", "Предпочитаемый вид", "Частота", "%"] : ["Code", "Preferred ketchup", "Frequency", "%"]}
    rows={ketchup.map(([en, translated, count], i) => [i + 1, ru ? translated : en, count, number(count / 40 * 100, language)])}
    total={[ru ? "Итого" : "Total", "—", 40, number(100, language)]}
  />;
}

export function DaysChart({language}) {
  const ru = language === "ru";
  const caption = ru ? "Число дней наказания за нарушение" : "Number of days punishment per infraction";
  const frequency = ru ? "Частота" : "Frequency";
  const description = days.map((count, i) => i + " → " + count).join(", ");

  return <figure className="topic-figure">
    <figcaption>{frequency}</figcaption>
    <svg viewBox="0 0 440 152" role="img" aria-label={caption + ". " + frequency + ": " + description}>
      {[0, 1, 2, 3].map((count) => {
        const y = 125 - count * 34;
        return <g key={count}><path d={`M23 ${y}H431`} stroke="#ccdce5"/><text x="11" y={y + 4} textAnchor="middle" fill={chartInk}>{count}</text></g>;
      })}
      {days.map((count, i) => {
        const x = 46 + i * 36;
        return <g key={i}>
          <rect x={x - 12} y={125 - count * 34} width="24" height={count * 34} rx="2" fill={i === 5 ? accent : "#5283a0"}/>
          <text x={x} y="145" textAnchor="middle" fill={chartInk}>{i}</text>
        </g>;
      })}
    </svg>
    <figcaption>{caption}</figcaption>
  </figure>;
}

export function DotPlot({values, language, marker, label}) {
  const counts = Array.from({length: values.at(-1) + 1}, () => 0);
  for (const value of values) counts[value]++;
  const max = Math.max(12, values.at(-1));
  const x = (value) => 23 + value * 394 / max;
  const caption = language === "ru" ? "Концентрация тестостерона в слюне (нг/дл)" : "Saliva testosterone concentration (ng/dl)";

  return <figure className="topic-figure">
    <svg viewBox="0 0 440 112" role="img" aria-label={caption + ": " + values.join(", ") + (label ? ". " + label : "")}>
      <path d="M23 86H417" stroke="#93abbc"/>
      {marker != null && <>
        <path d={`M${x(marker)} 27V86`} stroke={accent} strokeWidth="2" strokeDasharray="4 4"/>
        <text x={x(marker)} y="18" textAnchor="middle" fill={accent} fontWeight="600">{label}</text>
      </>}
      {Array.from({length: max + 1}, (_, value) => (
        <g key={value}>
          {Array.from({length: counts[value] ?? 0}, (_, i) => (
            <circle key={i} cx={x(value)} cy={78 - i * 14} r="5.4" fill={value === marker ? accent : "#5283a0"}/>
          ))}
          {(max <= 12 || value % 2 === 0) && <text x={x(value)} y="104" textAnchor="middle" fill={chartInk}>{value}</text>}
        </g>
      ))}
    </svg>
    <figcaption>{caption}</figcaption>
  </figure>;
}

function ChangingPlot({language}) {
  const [scenario, setScenario] = useState("original");
  const ru = language === "ru";
  const values = orderedSample
    .map(value => scenario === "max" && value === 11 ? 20 : scenario === "middle" && value === 5 ? 9 : value)
    .sort((a, b) => a - b);
  const median = values[7];
  const label = (ru ? "Медиана" : "Median") + " = " + median;
  return <>
    <label className="topic-select">
      <span>{ru ? "Покажи на графике" : "Show on the plot"}</span>
      <select value={scenario} onChange={event => setScenario(event.target.value)}>
        <option value="original">{ru ? "Исходная выборка" : "Original sample"}</option>
        <option value="max">{ru ? "Замена: 11 → 20" : "Replace 11 with 20"}</option>
        <option value="middle">{ru ? "Замена: 5 → 9" : "Replace 5 with 9"}</option>
      </select>
    </label>
    <DotPlot values={values} language={language} marker={median} label={label}/>
    <span className="topic-sr" role="status">{label}</span>
  </>;
}

const visuals = {
  raw: () => <ul className="topic-values">{sample.map((value, i) => <li key={i}>{value}</li>)}</ul>,
  frequency: FrequencyTable,
  second: (props) => <FrequencyTable {...props} second/>,
  days: DaysChart,
  ketchup: KetchupTable,
  changing: ChangingPlot,
  balance: ({language}) => <DotPlot values={orderedSample} language={language} marker={86 / 15}
    label={(language === "ru" ? "Среднее" : "Mean") + " ≈ " + number(86 / 15, language, 2)}/>
};

export default function Example({name, children}) {
  return <WorkedExample copy={examples[name]} Visual={visuals[name]}>{children}</WorkedExample>;
}

export function WorkedExample({copy, Visual, illustration, renderResponse, collapsible = false, fullLanguageButton = false, taskBeforeVisual = false, children}) {
  const [language, setLanguage] = useState("en");
  const id = useId();
  const ru = language === "ru";
  const [title, question, task] = copy[language];
  return (
    <article className="topic-example" aria-labelledby={id}>
      <div className="topic-prompt">
        <div className="topic-prompt-heading">
          <h3 id={id} lang={language}>{title}</h3>
          <button type="button" className={fullLanguageButton ? "topic-translate topic-translate-full" : "topic-translate"} aria-controls={id + "-prompt"}
            aria-label={fullLanguageButton ? undefined : (ru ? "Вернуть английское условие" : "Перевести условие на русский")}
            onClick={() => setLanguage(ru ? "en" : "ru")}>
            {fullLanguageButton ? (ru ? "На английском" : "На русском") : (ru ? "EN" : "RU")}
          </button>
        </div>
        <div id={id + "-prompt"} lang={language}>
          <p>{question}</p>
          {taskBeforeVisual && <p className="topic-task">{task}</p>}
          {Visual && <Visual language={language}/>}
          {illustration}
          {!taskBeforeVisual && <p className="topic-task">{task}</p>}
          {renderResponse?.(language)}
        </div>
      </div>
      {collapsible ? <details className="practice-solution">
        <summary>Решение</summary>
        <div className="topic-solution">{children}</div>
      </details> : <div className="topic-solution">
        <h4>Разбор</h4>
        {children}
      </div>}
    </article>
  );
}
