export function Ratio({numerator, denominator}) {
  return <mfrac>
    {typeof numerator === "number" ? <mn>{numerator}</mn> : numerator}
    {typeof denominator === "number" ? <mn>{denominator}</mn> : denominator}
  </mfrac>;
}

export function Formula({children}) {
  return <math className="topic-fraction">{children}</math>;
}

export function Fraction(props) {
  return <Formula><Ratio {...props}/></Formula>;
}
