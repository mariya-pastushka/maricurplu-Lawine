"use client";

import {WorkedExample, Table} from "../../topic-2/Examples";
import falling from "./figures/decreasing.png";
import rising from "./figures/increasing.png";
import age1 from "./figures/age1.png";
import age2 from "./figures/age2.png";
import age3 from "./figures/age3.png";
import left from "./figures/outlier1.png";
import right from "./figures/outlier2.png";

const examples = {
  order: {
    en: ["Same order, different distances", "Read the points from left to right.", "Does the direction ever reverse? Would all the points fit on one straight line?"],
    ru: ["Порядок и расстояния", "Рассмотри точки слева направо.", "Меняется ли направление хотя бы раз? Получится ли провести одну прямую через все точки?"],
    plots: [[falling,"A · r = −0.95","A · r = −0,95"],[rising,"B · r = +0.97","B · r = +0,97"]]
  },
  age: {
    en: ["One child’s test score changes", "X is age in years. Y is test score. Follow the dot for the child aged about six.", "At which step does the child overtake others? At which step does only the distance change?"],
    ru: ["У одного ребёнка меняется балл", "По горизонтали — возраст в годах, по вертикали — балл теста. Проследи за точкой ребёнка примерно шести лет.", "На каком шаге ребёнок обгоняет других по баллам? На каком меняется только расстояние?"],
    plots:[[age1,"1 · Original","1 · Исходные баллы"],[age2,"2 · Higher score","2 · Балл выше"],[age3,"3 · Higher again","3 · Балл ещё выше"]]
  },
  outliers: {
    en:["Two plots, the same r", "Pearson’s r is +.66 in both plots. Look at the group of points and then at the isolated point.", "In which plot does the isolated observation create most of the upward trend?"],
    ru:["Два графика с одинаковым r", "На обоих графиках r Пирсона равен +0,66. Посмотри сначала на основную группу точек, затем на отдельную точку.", "На каком рисунке восходящий наклон возникает главным образом благодаря отдельному наблюдению?"],
    plots:[[left,"A · r = +.66","A · r = +0,66"],[right,"B · r = +.66","B · r = +0,66"]]
  }
};

export default function Workbook({name,children}) {
  const example = examples[name];
  return <WorkedExample fullLanguageButton copy={example} taskBeforeVisual Visual={({language}) => {
    const ru = language === "ru";
    return <>
      <div className="rank-plots">{example.plots.map(([img,enTitle,ruTitle]) =>
        <figure key={enTitle}><figcaption>{ru ? ruTitle : enTitle}</figcaption>
          <img width={img.width} height={img.height} src={img.src} alt={(ru ? "Диаграмма рассеяния " : "Scatter plot ") + (ru ? ruTitle : enTitle)}/>
        </figure>)}</div>
      {name === "age" && <Table headers={[ru ? "График" : "Plot","r","ρ","τ"]} rows={
        [[1,.93,.93,.81],[2,.58,.53,.54],[3,.22,.53,.54]].map(row=>row.map(v=>v.toLocaleString(language)))
      }/>}
    </>;
  }}>{children}</WorkedExample>;
}
