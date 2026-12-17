"use client";

import {DotPlot, FrequencyTable, Table, WorkedExample} from "./Examples";
import {orderedSample} from "./data";

const examples = {
  landmarks: {
    en: ["Example 1 · Key locations", "The table shows the frequency distribution of saliva testosterone concentration for 15 valid observations.", "Find the minimum, maximum and the 25th, 50th and 75th percentiles. Check them against the output."],
    ru: ["Пример 1 · Ключевые точки", "В таблице показано распределение концентрации тестостерона в слюне для 15 наблюдений без пропусков.", "Найди минимум, максимум и 25-й, 50-й и 75-й процентили. Сверь их с итоговой таблицей."]
  },
  range: {
    en: ["Example 2 · Two ways to report spread", "The tables summarise saliva testosterone concentration for 40 individuals.", "Find the range and interquartile range. Report each as a size and as an ordered pair."],
    ru: ["Пример 2 · Две записи разброса", "Таблицы обобщают измерения концентрации тестостерона в слюне у 40 участников.", "Найди размах и межквартильный размах. Запиши каждый как величину и как упорядоченную пару."]
  },
  boxes: {
    en: ["Reading the boxplots", "The boxplots summarise the data from Examples 1 and 2.", "Compare the medians, the ends of the whiskers and the heights of the boxes."],
    ru: ["Читаем диаграммы размаха", "Диаграммы обобщают данные из примеров 1 и 2.", "Сравни медианы, концы усов и высоту ящиков."]
  },
  sleep: {
    en: ["Additional example · Time to fall asleep", "Seven participants record how many minutes it takes them to fall asleep.", "Find the range and IQR for both sets. What changes when the largest observation increases?"],
    ru: ["Дополнительный пример · Время засыпания", "Семь участников записали, сколько минут им понадобилось, чтобы заснуть.", "Найди размах и межквартильный размах для обоих наборов. Что изменится при увеличении самого большого значения?"]
  },
  variance: {
    en: ["Example 3 · Sample variance", "Consider six scores: 7, 8, 9, 11, 14 and 17. Their mean is 11.", "Complete the deviation table. Find the sample variance and the sample standard deviation."],
    ru: ["Пример 3 · Выборочная дисперсия", "Даны шесть значений: 7, 8, 9, 11, 14 и 17. Их среднее равно 11.", "Заполни таблицу отклонений. Найди выборочную дисперсию и выборочное стандартное отклонение."]
  },
  deviation: {
    en: ["Example 4 · Sample standard deviation", "The observed scores are 2, 4, 4, 11 and 9.", "Find the sample standard deviation."],
    ru: ["Пример 4 · Выборочное стандартное отклонение", "Получены значения 2, 4, 4, 11 и 9.", "Найди выборочное стандартное отклонение."]
  },
  locations: {
    en: ["Locating individual scores", "These scores have a mean of 5.73 and a standard deviation of 2.89.", "Where would a score be one standard deviation above the mean? Where would it be one standard deviation below the mean?"],
    ru: ["Положение отдельных значений", "Среднее равно 5,73, стандартное отклонение — 2,89.", "Какое значение находится на одно стандартное отклонение выше среднего? А какое на одно стандартное отклонение ниже?"]
  },
  regions: {
    en: ["Finding regions of a distribution", "Use the same data, with a mean of 5.73 and a standard deviation of 2.89.", "Which scores are within one standard deviation of the mean? Which are more than 0.5 standard deviations above the mean?"],
    ru: ["Области распределения", "Возьми те же данные со средним 5,73 и стандартным отклонением 2,89.", "Какие значения лежат в пределах одного стандартного отклонения от среднего? Какие выше среднего более чем на 0,5 стандартного отклонения?"]
  },
  attention: {
    en: ["Additional example · Attention-task scores", "An attention task has a mean score of 50 points and a standard deviation of 8 points. Selected scores are 29, 34, 42, 50, 58, 62, 66, 70 and 71.", "Find the locations or select the scores described below."],
    ru: ["Дополнительный пример · Баллы в задании на внимание", "Средний результат равен 50 баллам, стандартное отклонение — 8 баллов. Отдельные результаты: 29, 34, 42, 50, 58, 62, 66, 70 и 71.", "Найди точки на шкале или выбери баллы, подходящие под описания ниже."]
  }
};

const phrases = [
  ["Two standard deviations above the mean", "На два стандартных отклонения выше среднего"],
  ["0.5 standard deviations below the mean", "На 0,5 стандартного отклонения ниже среднего"],
  ["Within one standard deviation of the mean", "В пределах одного стандартного отклонения от среднего"],
  ["More than two standard deviations below the mean", "Более чем на два стандартных отклонения ниже среднего"],
  ["At least 1.5 standard deviations above the mean", "По меньшей мере на 1,5 стандартного отклонения выше среднего"],
  ["More than 2.5 standard deviations from the mean", "Дальше чем на 2,5 стандартного отклонения от среднего"]
];

const groupTwoFrequencies = [[3, 6], [4, 11], [5, 6], [6, 6], [7, 1], [8, 3], [10, 4], [11, 3]];

function OutputTable({language, second = false}) {
  const ru = language === "ru";
  return <Table
    headers={ru ? ["Показатель", "Значение"] : ["Statistic", "Value"]}
    rows={[
      [ru ? "Корректные наблюдения" : "N — Valid", second ? 40 : 15],
      [ru ? "Пропуски" : "N — Missing", second ? 0 : 25],
      [ru ? "Минимум" : "Minimum", second ? 3 : 2],
      [ru ? "Максимум" : "Maximum", 11],
      [ru ? "25-й процентиль" : "25th percentile", second ? 4 : 3],
      [ru ? "50-й процентиль" : "50th percentile", 5],
      [ru ? "75-й процентиль" : "75th percentile", second ? (ru ? "7,75" : "7.75") : 8]
    ]}
  />;
}

function Landmarks({language}) {
  return <div className="topic-data-stack">
    <FrequencyTable language={language}/>
    <OutputTable language={language}/>
    <DotPlot values={orderedSample} language={language}/>
  </div>;
}

function RangeTables({language}) {
  return <div className="topic-data-stack">
    <OutputTable language={language} second/>
    <FrequencyTable language={language} entries={groupTwoFrequencies}/>
  </div>;
}

function BoxPlots({language}) {
  const ru = language === "ru";
  const labels = ru ? ["Пример 1", "Пример 2"] : ["Example 1", "Example 2"];
  const caption = ru ? "Концентрация тестостерона (нг/дл)" : "Saliva testosterone concentration (ng/dl)";
  const y = value => 191 - value * 14;
  return <figure className="topic-figure">
    <svg viewBox="0 0 430 225" role="img" aria-label={caption + ". " + labels[0] + ": 2, 3.5, 5, 7.5, 11. " + labels[1] + ": 3, 4, 5, 7.5, 11."}>
      {Array.from({length: 13}, (_, i) => <g key={i}>
        <line x1="37" x2="411" y1={y(i)} y2={y(i)} stroke="#cfdee7"/>
        <text x="28" y={y(i) + 4} textAnchor="end" fill="#526f81">{i}</text>
      </g>)}
      {[[2, 3.5, 5, 7.5, 11], [3, 4, 5, 7.5, 11]].map(([min, lower, median, upper, max], i) => {
        const x = 145 + 158 * i;
        return <g key={labels[i]} stroke="#3b6883" strokeWidth="1.6">
          <line x1={x} x2={x} y1={y(min)} y2={y(max)}/>
          <line x1={x - 16} x2={x + 16} y1={y(min)} y2={y(min)}/>
          <line x1={x - 16} x2={x + 16} y1={y(max)} y2={y(max)}/>
          <rect x={x - 32} y={y(upper)} width="64" height={y(lower) - y(upper)} fill={i ? "#f1d6dd" : "#b4d6e9"}/>
          <line x1={x - 32} x2={x + 32} y1={y(median)} y2={y(median)} stroke="#304d63" strokeWidth="2.4"/>
          <text x={x} y="214" textAnchor="middle" stroke="none" fill="#405d72">{labels[i]}</text>
        </g>;
      })}
    </svg>
    <figcaption>{caption}</figcaption>
  </figure>;
}

const visuals = {
  landmarks: Landmarks,
  range: RangeTables,
  boxes: BoxPlots,
  sleep: ({language}) => <Table headers={[language === "ru" ? "Набор" : "Set", language === "ru" ? "Минуты" : "Minutes"]}
    rows={[["A", "2, 4, 6, 8, 10, 12, 14"], ["B", "2, 4, 6, 8, 10, 12, 30"]]}/>,
  locations: ({language}) => <DotPlot values={orderedSample} language={language}/>,
  regions: ({language}) => <DotPlot values={orderedSample} language={language}/>,
  attention: ({language}) => <ol className="topic-phrases">{phrases.map(([en, ru]) => <li key={en}>{language === "ru" ? ru : en}</li>)}</ol>
};

export default function SpreadExample({name, children}) {
  return <WorkedExample copy={examples[name]} Visual={visuals[name]}>{children}</WorkedExample>;
}
