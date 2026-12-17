"use client";

import {DaysChart, DotPlot, FrequencyTable, KetchupTable, Table, WorkedExample} from "./Examples";
import {days, frequencyRows, orderedSample} from "./data";
import {records, twoVariables} from "./distributionData";
import {BinExplorer, ScatterPlot, ShapeExplorer} from "./DistributionCharts";

const copy = {
  raw: {
    en: ["One row, one participant", "These teaching data are similar to the example based on Dabbs et al. (1987). Two measurements were recorded for each of 15 prison inmates.", "Read row 2. Which entries are measurements, and which entry identifies the participant?"],
    ru: ["Одна строка — один участник", "В учебном примере по мотивам исследования Dabbs и соавт. (1987) у каждого из 15 заключённых записаны два показателя.", "Прочитай вторую строку. Какие числа обозначают результаты, а какое служит номером участника?"]
  },
  single: {
    en: ["From observations to frequencies", "The same 15 records are summarised separately for each variable.", "How often does a concentration of 4 ng/dl occur? How often was the punishment zero days? Find both answers in the tables and graphs."],
    ru: ["От наблюдений к частотам", "Те же 15 строк сведены в отдельное распределение для каждой переменной.", "Сколько раз встречается концентрация 4 нг/дл? Сколько раз наказание составило ноль дней? Найди оба ответа в таблицах и на графиках."]
  },
  percent: {
    en: ["Percentage or cumulative percentage?", "Use the table for the 15 concentration scores.", "What percentage scored exactly 6 ng/dl? What percentage scored 6 ng/dl or less?"],
    ru: ["Процент или накопленный процент?", "Используй таблицу концентрации для 15 измерений.", "У какого процента участников значение равно ровно 6 нг/дл? У какого процента оно не превышает 6 нг/дл?"]
  },
  fill: {
    en: ["Example 1 · A frequency distribution for 25 scores", "The frequency column has already been filled in.", "Complete the percentage and cumulative percentage columns."],
    ru: ["Пример 1 · Распределение 25 значений", "Столбец частот уже заполнен.", "Заполни столбцы процентов и накопленных процентов."]
  },
  stress: {
    en: ["Additional example · Stress rating", "Eight students rated their stress on an ordered scale from 1 to 5: 1, 2, 2, 3, 3, 3, 4, 5.", "What percentage scored below 3? What percentage scored 3 or below?"],
    ru: ["Дополнительный пример · Оценка стресса", "Восемь студентов оценили свой стресс по упорядоченной шкале от 1 до 5: 1, 2, 2, 3, 3, 3, 4, 5.", "У какого процента балл ниже 3? У какого процента он равен 3 или ниже?"]
  },
  categories: {
    en: ["Preferred ketchup", "Forty participants chose one of five types of ketchup.", "What percentage chose organic ketchup? Would a cumulative percentage for this category have a stable meaning?"],
    ru: ["Предпочитаемый кетчуп", "Сорок участников выбрали по одному из пяти видов кетчупа.", "Какой процент выбрал органический кетчуп? Имеет ли устойчивый смысл накопленный процент для этой категории?"]
  },
  hist: {
    en: ["Three histograms, one set of scores", "The same 40 illustrative concentration measurements are grouped three ways. The numbers above the bars are frequencies.", "Switch the bin boundaries. Why does the tallest bar change while the sample size stays the same?"],
    ru: ["Три гистограммы, один набор значений", "Одни и те же 40 учебных измерений концентрации сгруппированы тремя способами. Над столбиками указаны частоты.", "Переключи границы интервалов. Почему меняется высота самого высокого столбика при постоянном размере выборки?"]
  },
  scatter: {
    en: ["Two measurements per participant", "Each point represents a pair of measurements from the same participant.", "Find participants 2 and 7. What do their points have in common? What does the overall cloud suggest?"],
    ru: ["Два измерения у одного участника", "Каждая точка соответствует паре измерений одного человека.", "Найди участников 2 и 7. Что общего у их точек? Какую тенденцию видно по всему облаку?"]
  },
  joint: {
    en: ["Feeding method and ketchup preference", "The table cross-classifies 133 participants by infant feeding method and ketchup preference.", "How many bottle-fed participants preferred added vanilla? Compare the proportion who preferred vanilla within each feeding group."],
    ru: ["Тип вскармливания и предпочтение кетчупа", "В таблице 133 участника распределены по двум признакам: тип вскармливания в младенчестве и предпочтение кетчупа.", "Сколько участников на искусственном вскармливании выбрали кетчуп с ванилью? Сравни долю выбравших ваниль внутри каждой группы."]
  },
  peaks: {
    en: ["One major peak or two?", "Compare the six graphs. The frequencies illustrate the patterns in the lecture.", "Where do the observations cluster? Is there a clear valley between two clusters?"],
    ru: ["Одна крупная вершина или две?", "Сравни шесть графиков. Частоты подобраны, чтобы показать формы из лекции.", "Где сосредоточены наблюдения? Видна ли впадина между двумя скоплениями?"]
  },
  mirror: {
    en: ["Approximately symmetrical", "Compare chest circumference, IQ scores and height at age eight.", "Choose a central interval on each graph. How do the bars change as you move away from it on either side?"],
    ru: ["Приблизительная симметрия", "Сравни обхват грудной клетки, показатели IQ и рост в восемь лет.", "Выбери центральный интервал на каждом графике. Как меняются столбики при движении от центра влево и вправо?"]
  },
  tail: {
    en: ["Which way does the tail point?", "Compare the six illustrative distributions.", "For each graph, name the variable, locate the main cluster and decide whether the skew is negative or positive."],
    ru: ["Куда направлен хвост?", "Сравни шесть учебных распределений.", "Для каждого графика назови переменную, найди основное скопление и определи, отрицательная асимметрия или положительная."]
  },
  reaction: {
    en: ["Additional example · Reaction time", "The reaction times in milliseconds are 390, 400, 410, 420, 430, 440, 450 and 900.", "Compare the mean and median. Which side contains the tail, and which measure better describes a typical trial?"],
    ru: ["Дополнительный пример · Время реакции", "Зарегистрированы времена реакции в миллисекундах: 390, 400, 410, 420, 430, 440, 450 и 900.", "Сравни среднее и медиану. С какой стороны хвост и какая мера лучше описывает обычную попытку?"]
  }
};

function FrequencyGraphs({language}) {
  const ru = language === "ru";
  const freq = ru ? "Частота" : "Frequency";
  return <div className="topic-data-stack">
    <Table headers={[ru ? "Концентрация (нг/дл)" : "Concentration (ng/dl)", freq]} rows={frequencyRows}/>
    <DotPlot values={orderedSample} language={language}/>
    <Table headers={[ru ? "Число дней" : "Number of days", freq]} rows={days.map((f, x) => [x, f]).filter(([, f]) => f > 0)}/>
    <DaysChart language={language}/>
  </div>;
}

const visuals = {
  raw: ({language}) => <Table headers={language === "ru"
    ? ["№ участника", "Концентрация в слюне (нг/дл)", "Дни наказания за нарушение"]
    : ["Prison inmate", "Saliva testosterone (ng/dl)", "Days of punishment per infraction"]} rows={records}/>,
  single: FrequencyGraphs,
  percent: FrequencyTable,
  fill: ({language}) => <FrequencyTable language={language} second/>,
  categories: KetchupTable,
  hist: BinExplorer,
  scatter: ScatterPlot,
  joint: ({language}) => <Table headers={twoVariables[language]} rows={[
    [language === "ru" ? "Искусственное" : "Bottle-fed", 10, 20, 30],
    [language === "ru" ? "Грудное" : "Breast-fed", 73, 30, 103]
  ]} total={[language === "ru" ? "Всего" : "Combined", 83, 50, 133]}/>,
  peaks: ({language}) => <ShapeExplorer language={language} choices={["height", "exam", "concentration", "parking", "death", "response"]}/>,
  mirror: ({language}) => <ShapeExplorer language={language} choices={["chest", "iq", "height"]}/>,
  tail: ({language}) => <ShapeExplorer language={language} choices={["memory", "exam", "driving", "siblings", "concentrationShifted", "price"]}/>
};

export default function DistributionExample({name, children}) {
  return <WorkedExample copy={copy[name]} Visual={visuals[name]}>{children}</WorkedExample>;
}
