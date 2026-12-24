import {Fragment} from "react";

const parts = {
  2: ["", "variability/", "distributions/", "practice/"],
  3: ["", "significance/", "ranks/", "practice/"]
};

export default function PartNav({current, topic = 2}) {
  const root = "/courses/psychology-statistics/topic-" + topic + "/";
  return <nav className="topic-kicker" aria-label={"Части Topic " + topic}>
    <span lang="en">Topic {topic}</span>
    {parts[topic].map((path, i) => <Fragment key={path}>
      <span aria-hidden="true">·</span>
      {current === i + 1
        ? <span aria-current="page">Часть {i + 1}</span>
        : <a className="topic-source" href={root + path}>Часть {i + 1}</a>}
    </Fragment>)}
  </nav>;
}
