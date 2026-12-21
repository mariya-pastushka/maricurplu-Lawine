"use client";

import {useId, useState} from "react";
import {Table} from "../topic-2/Examples";
import {countryStudies, clouds, describePairs, format, matrix, abilities} from "./data";
import a from "./figures/a.png";
import b from "./figures/b.png";
import c from "./figures/c.png";
import d from "./figures/d.png";
import e from "./figures/e.png";
import f from "./figures/f.png";

export function Scatter({points, xticks, yticks, xTitle, yTitle, selected, means, trend, language, pointLabels = []}) {
  const clip = useId();
  const left = 43, right = 448, top = 20, bottom = 221;
  const x = value => left + (value - xticks[0]) * (right-left) / (xticks.at(-1)-xticks[0]);
  const y = value => bottom - (value - yticks[0]) * (bottom-top) / (yticks.at(-1)-yticks[0]);
  const {meanX, meanY, slope} = describePairs(points);
  const trendY = v => meanY + slope * (v-meanX);
  const pointList = points.map(([px,py], i) => (pointLabels[i] || "") + "(" + format(px,language) + "; " + format(py,language) + ")").join(", ");
  return <figure className="topic-figure corr-plot">
    <figcaption>{yTitle}</figcaption>
    <svg viewBox="0 0 474 251" role="img" aria-label={xTitle + " × " + yTitle + ". " + pointList}>
      <defs><clipPath id={clip}><rect x={left} y={top} width={right-left} height={bottom-top}/></clipPath></defs>
      {xticks.map(v => <g key={v}><line x1={x(v)} x2={x(v)} y1={top} y2={bottom} stroke="#ccdae1"/>
        <text x={x(v)} y="242" textAnchor="middle">{format(v,language)}</text></g>)}
      {yticks.map(v => <g key={v}><line x1={left} x2={right} y1={y(v)} y2={y(v)} stroke="#ccdae1"/>
        <text x={left-6} y={y(v)+4} textAnchor="end">{format(v,language)}</text></g>)}
      {means && <g stroke="#ab526f" strokeWidth="1.8" strokeDasharray="5 4">
        <line x1={x(meanX)} x2={x(meanX)} y1={top} y2={bottom}/>
        <line x1={left} x2={right} y1={y(meanY)} y2={y(meanY)}/>
      </g>}
      {trend && <line clipPath={`url(#${clip})`} x1={left} x2={right} y1={y(trendY(xticks[0]))}
        y2={y(trendY(xticks.at(-1)))} stroke="#6b885e" strokeWidth="2.5"/>}
      {points.map(([px,py],i) => <circle key={i} cx={x(px)} cy={y(py)} r={selected===i ? 6.8 : 4.5}
        fill={selected===i ? "#aa486b" : "#446f8c"} stroke="#fff" strokeWidth=".8"/>)}
      {points.map(([px,py],i) => pointLabels[i] && <text key={i} x={x(px)+7} y={y(py)-6} fill="#71334d" fontWeight="bold">{pointLabels[i]}</text>)}
      {means && [["II",left+9,top+14],["I",right-12,top+14],["III",left+9,bottom-7],["IV",right-18,bottom-7]].map(([name,px,py])=>
        <text key={name} x={px} y={py} fill="#9e526e">{name}</text>)}
    </svg>
    <figcaption>{xTitle}</figcaption>
  </figure>;
}

export function CountryFigure({study, language}) {
  const [selected,setSelected] = useState(0);
  const [means,setMeans] = useState(false);
  const ds = countryStudies[study];
  const ru = language==="ru";
  const l = ru ? 1 : 0;
  const row = ds.rows[selected];
  const headers = [ru ? "Страна" : "Country",ds.x[l],ds.y[l]];
  return <div className="corr-tool">
    <div className="corr-options">
      <label className="topic-select">{ru ? "Выделить страну" : "Highlight country"}
        <select value={selected} onChange={ev=>setSelected(Number(ev.target.value))}>
          {ds.rows.map((r,i)=><option key={r[0]} value={i}>{r[l]}</option>)}
        </select>
      </label>
      <label><input type="checkbox" checked={means} onChange={ev=>setMeans(ev.target.checked)}/> {ru ? "Линии средних" : "Mean lines"}</label>
    </div>
    <Scatter points={ds.rows.map(r=>r.slice(2))} xticks={ds.xticks} yticks={ds.yticks} xTitle={ds.x[l]} yTitle={ds.y[l]}
      selected={selected} means={means} language={language}/>
    <p className="distribution-readout" aria-live="polite">{row[l]} · ({format(row[2],language)}; {format(row[3],language)})</p>
    <details className="corr-data"><summary>{ru ? "Таблица данных" : "Data table"} · n = {ds.rows.length}</summary>
      <Table headers={headers} rows={ds.rows.map(r=>[r[l],format(r[2],language),format(r[3],language)])}/>
    </details>
  </div>;
}

export function CloudExplorer() {
  const [index,setIndex] = useState(0);
  const [means,setMeans] = useState(true);
  const [trend,setTrend] = useState(false);
  const cloud = clouds[index];
  const stats = describePairs(cloud.points);
  return <div className="corr-tool">
    <label className="topic-select">Учебное облако
      <select value={index} onChange={ev=>setIndex(Number(ev.target.value))}>
        {clouds.map((c,i)=><option key={c.label} value={i}>{c.label}</option>)}
      </select>
    </label>
    <div className="corr-options">
      <label><input type="checkbox" checked={means} onChange={ev=>setMeans(ev.target.checked)}/> Линии средних</label>
      <label><input type="checkbox" checked={trend} onChange={ev=>setTrend(ev.target.checked)}/> Прямая тенденции</label>
    </div>
    <Scatter points={cloud.points} xticks={[0,2,4,6,8,10,12,14]} yticks={[0,5,10,15,20]} xTitle="Значение X" yTitle="Значение Y"
      means={means} trend={trend} language="ru"/>
    <p className="distribution-readout" aria-live="polite">r = {format(stats.r)} · x̄ = {format(stats.meanX)} · ȳ = {format(stats.meanY)}</p>
  </div>;
}

const panels = [
  [a,"X и Y","Почти все точки лежат вдоль нисходящей прямой. Это очень сильная отрицательная связь. Небольшой разброс вокруг прямой сохраняется, поэтому по рисунку не стоит приписывать ей точное значение −1."],
  [b,"Калорийность и младенческая смертность","Это 29 стран из примера 2. Вниз направлено всё облако, хотя Чили и Япония заметно отклоняются от общего хода. По таблице получаем r ≈ −0,81."],
  [c,"Средние оценки групп A и B","Объекты с высокими средними оценками группы A обычно высоко оценивает и группа B. Связь положительная и довольно тесная. Совпадение порядка оценок ещё не гарантирует совпадения самих баллов."],
  [d,"Социальная адаптация и тяжесть заболевания","Слева и справа встречаются и низкие, и высокие оценки тяжести. Если восходящая тенденция и прослеживается, то слабо. Точный коэффициент по такому рисунку не определить."],
  [e,"Потребление алкоголя и смертность","Это 15 стран из примера 1. Связь сильная положительная, r ≈ 0,94. Крайняя правая точка Франции заметно влияет на вид облака; при чтении графика полезно рассмотреть и основную группу стран."],
  [f,"X и Y","Средний ход облака направлен вверх, но вертикальный разброс довольно велик. В конспекте это пример умеренной положительной связи. При одном и том же приблизительном X возможны разные Y."]
];
export function WorkbookPanels() {
  const [index,setIndex] = useState(0);
  const [img,title,explanation] = panels[index];
  return <div className="corr-tool">
    <label className="topic-select">График на странице 8
      <select value={index} onChange={ev=>setIndex(Number(ev.target.value))}>
        {panels.map(([,t],i)=><option key={i} value={i}>{String.fromCharCode(97+i)} · {t}</option>)}
      </select>
    </label>
    <figure className="corr-original"><img src={img.src} width={img.width} height={img.height} alt={title + ". " + explanation}/></figure>
    <p aria-live="polite"><strong>{title}.</strong> {explanation}</p>
  </div>;
}

export function MatrixFigure({language}) {
  const [selected,setSelected] = useState([0,1]);
  const ru=language==="ru", col=ru ? 1 : 0;
  const [a,b]=selected;
  return <div className="corr-tool">
    <div className="corr-scroll" tabIndex={0} role="region" aria-label={ru ? "Матрица оценок" : "Ratings matrix"}>
      <table className="topic-table corr-matrix">
        <thead><tr><th scope="col">{ru ? "Способность" : "Ability"}</th>{abilities.map(v=><th key={v[0]} scope="col">{v[col]}</th>)}</tr></thead>
        <tbody>{matrix.map((row,i)=><tr key={i}><th scope="row">{abilities[i][col]}</th>
          {row.map((v,j)=><td key={j}><button type="button" onClick={()=>setSelected([i,j])} aria-pressed={a===i && b===j}
            aria-label={abilities[i][col]+", "+abilities[j][col]+": "+format(v,language)}>{format(v,language)}</button></td>)}
        </tr>)}</tbody>
      </table>
    </div>
    <p className="distribution-readout" aria-live="polite">{abilities[a][col]} × {abilities[b][col]} · r = {format(matrix[a][b],language)}</p>
  </div>;
}
