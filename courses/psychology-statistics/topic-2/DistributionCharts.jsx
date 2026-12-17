"use client";

import {useState} from "react";
import {binCounts, groupings, histogramFrequencies, records, shapes} from "./distributionData";

const ink = "#395469";
const rose = "#a54667";

function Histogram({start, width, counts, caption, language, color = "#5586a1", scale, yStep, ceiling, annotate = false}) {
  const end = start + width * counts.length;
  const [minX, maxX] = scale ?? [start, end];
  const x = value => 36 + (value - minX) * 382 / (maxX - minX);
  const step = yStep ?? Math.max(1, Math.ceil(Math.max(...counts) / 4));
  const maxY = ceiling ?? Math.ceil(Math.max(...counts) / step) * step;
  const y = value => 156 - value / maxY * 133;
  const ticks = Array.from({length: counts.length + 1}, (_, i) => start + width * i);
  const frequency = language === "ru" ? "Частота" : "Frequency";
  const intervals = counts.map((count, i) => "[" + ticks[i] + ", " + ticks[i + 1] + "): " + count);

  return <figure className="topic-figure distribution-chart">
    <figcaption>{frequency}</figcaption>
    <svg viewBox="0 0 440 186" role="img" aria-label={caption + ". " + frequency + ". " + intervals.join("; ")}>
      {Array.from({length: maxY / step + 1}, (_, i) => i * step).map(value => <g key={value}>
        <line x1="36" x2="418" y1={y(value)} y2={y(value)} stroke="#c8d8e1"/>
        <text x="28" y={y(value) + 4} textAnchor="end" fill={ink}>{value}</text>
      </g>)}
      {counts.map((count, i) => <g key={ticks[i]}>
        <rect x={x(ticks[i])} y={y(count)} width={x(ticks[i+1]) - x(ticks[i])} height={156 - y(count)}
          fill={color} stroke="#f6fbfc" strokeWidth="1">
          <title>{intervals[i]}</title>
        </rect>
        {annotate && <text x={x(ticks[i] + width / 2)} y={y(count) - 4} textAnchor="middle" fill={ink}>{count}</text>}
      </g>)}
      {ticks.map((value, i) => (ticks.length <= 9 || i % 2 === 0 || i === ticks.length - 1) &&
        <text key={value} x={x(value)} y="177" textAnchor="middle" fill={ink}>{value}</text>)}
    </svg>
    <figcaption>{caption}</figcaption>
  </figure>;
}

export function BinExplorer({language}) {
  const [index, setIndex] = useState(0);
  const ru = language === "ru";
  const grouping = groupings[index];
  return <>
    <label className="topic-select">
      <span>{ru ? "Границы интервалов" : "Bin boundaries"}</span>
      <select value={index} onChange={event => setIndex(Number(event.target.value))}>
        {groupings.map(({start, width}, i) => <option key={i} value={i}>
          {ru ? "Шаг " + width + ", начало " + start : "Width " + width + ", start at " + start}
        </option>)}
      </select>
    </label>
    <Histogram {...grouping} counts={binCounts(histogramFrequencies, grouping)} language={language} scale={[0, 13]}
      yStep={5} ceiling={25} annotate caption={ru ? "Концентрация тестостерона (нг/дл)" : "Saliva testosterone (ng/dl)"}/>
  </>;
}

export function ScatterPlot({language}) {
  const ru = language === "ru";
  const [id, setId] = useState(2);
  const [, selectedX, selectedY] = records[id - 1];
  const x = value => 34 + value * 31;
  const y = value => 197 - value * 15;
  const xLabel = ru ? "Концентрация тестостерона (нг/дл)" : "Saliva testosterone (ng/dl)";
  const yLabel = ru ? "Дни наказания за нарушение" : "Days of punishment per infraction";
  return <>
    <label className="topic-select">{ru ? "Выделить участника" : "Highlight participant"}
      <select value={id} onChange={event => setId(Number(event.target.value))}>
        {records.map(([id]) => <option value={id} key={id}>№ {id}</option>)}
      </select>
    </label>
    <figure className="topic-figure distribution-chart">
      <figcaption>{yLabel}</figcaption>
      <svg viewBox="0 0 440 227" role="img" aria-label={xLabel + " × " + yLabel + ". " + records.map(row => row.slice(1).join(", ")).join("; ")}>
        {Array.from({length: 7}, (_, i) => 2 * i).map(value => <g key={value}>
          <path d={`M${x(value)} 17V197M34 ${y(value)}H406`} stroke="#c8d8e1" fill="none"/>
          <text x={x(value)} y="217" textAnchor="middle" fill={ink}>{value}</text>
          <text x="25" y={y(value) + 4} textAnchor="end" fill={ink}>{value}</text>
        </g>)}
        <path d={`M34 ${y(selectedY)}H${x(selectedX)}V197`} stroke={rose} fill="none" strokeWidth="2" strokeDasharray="4 4"/>
        {records.map(([person, a, b]) => <circle key={person} cx={x(a)} cy={y(b)} r={person === id ? 6.8 : 4.8}
          fill={person === id ? rose : "#517e98"}><title>{`№ ${person}: (${a}, ${b})`}</title></circle>)}
      </svg>
      <figcaption>{xLabel}</figcaption>
    </figure>
    <p className="distribution-readout" aria-live="polite">№ {id} → ({selectedX}; {selectedY})</p>
  </>;
}

export function ShapeExplorer({language, choices}) {
  const [index, setIndex] = useState(0);
  const shape = shapes[choices[index]];
  const ru = language === "ru";
  return <>
    <label className="topic-select">
      <span>{ru ? "График" : "Graph"}</span>
      <select value={index} onChange={event => setIndex(Number(event.target.value))}>
        {choices.map((key, i) => <option key={key} value={i}>{shapes[key][language]}</option>)}
      </select>
    </label>
    <Histogram {...shape} language={language} caption={shape[language]}/>
    <p className="distribution-note">{ru ? "Учебные частоты для разбора формы." : "Illustrative frequencies for comparing shapes."}</p>
  </>;
}
