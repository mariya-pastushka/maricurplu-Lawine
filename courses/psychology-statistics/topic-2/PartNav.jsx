import {Fragment} from "react";

const root = "/courses/psychology-statistics/topic-2/";
const paths = [root, root + "variability/", root + "distributions/", root + "practice/"];

export default function PartNav({current}) {
  return <nav className="topic-kicker" aria-label="Части Topic 2">
    <span lang="en">Topic 2</span>
    {paths.map((href, i) => <Fragment key={href}>
      <span aria-hidden="true">·</span>
      {current === i + 1
        ? <span aria-current="page">Часть {i + 1}</span>
        : <a className="topic-source" href={href}>Часть {i + 1}</a>}
    </Fragment>)}
  </nav>;
}
