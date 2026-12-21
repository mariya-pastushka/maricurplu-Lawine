import {Scatter} from "../Figures";
import {Table} from "../../topic-2/Examples";

function label(value, language) {
  if (Array.isArray(value)) return value[language === "ru" ? 1 : 0];
  return typeof value === "number" ? value.toLocaleString(language, {useGrouping:false}) : value;
}

export default function Evidence({figures, language}) {
  return <div className="exercise-material">
    {figures.map((figure, i) => {
      const title = label(figure.title, language);
      if (figure.type === "scatter") return <div key={i} className="exercise-panel">
        <p className="exercise-caption">{title}</p>
        <Scatter points={figure.points} xticks={figure.xticks} yticks={figure.yticks}
          xTitle={label(figure.x,language)} yTitle={label(figure.y,language)} language={language}
          means={figure.means} selected={figure.selected} pointLabels={figure.labels}/>
      </div>;
      if (figure.type === "bars") {
        const max = Math.max(...figure.groups.map(group => group[1]));
        return <figure key={i} className="exercise-bars">
          <figcaption className="exercise-caption">{title}</figcaption>
          <dl>{figure.groups.map(([name, count]) => <div key={label(name, language)}>
            <dt>{label(name, language)}</dt><dd>
              <span className="exercise-bar-track" aria-hidden="true"><span style={{width: (100 * count / max) + "%"}}/></span>
              <strong>{label(count, language)}</strong>
            </dd>
          </div>)}</dl>
        </figure>;
      }
      return <figure key={i} className="exercise-data">
        <figcaption className="exercise-caption">{title}</figcaption>
        <Table headers={figure.headers.map(value => label(value,language))}
          rows={figure.rows.map(row => row.map(value => label(value,language)))}/>
      </figure>;
    })}
  </div>;
}
