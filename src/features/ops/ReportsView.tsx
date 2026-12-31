import type { CSSProperties } from 'react';

const areas = [
  ['Santa Monica', 6, 3],
  ['Pomona', 4, 5],
  ['Torrance', 3, 1],
  ['Pasadena', 1, 2],
  ['Glendale', 1, 1],
] as const;
const numbers = [
  ['94', 'cases staffed', '11 more than November'],
  ['1 h 10', 'to the first yes', '25 minutes faster'],
  ['6', 'cases lost', '4 fewer than November'],
] as const;

export function ReportsView() {
  return (
    <div className="ops-reports">
      <ul className="ops-reports__numbers">
        {numbers.map(([value, name, change]) => (
          <li key={name}>
            <strong>{value}</strong>
            {name}
            <small>{change}</small>
          </li>
        ))}
      </ul>
      <div className="ops-reports__chart">
        <p>
          <strong>Cases waiting for a therapist, by area</strong>
          <span className="ops-reports__key">
            <span className="discipline--pt">PT</span>
            <span className="discipline--ot">OT</span>
          </span>
        </p>
        <ul>
          {areas.map(([name, pt, ot]) => (
            <li key={name}>
              <span>{name}</span>
              <span className="ops-reports__bar">
                <span className="discipline--pt" style={{ '--n': pt } as CSSProperties}>
                  {pt}
                </span>
                <span className="discipline--ot" style={{ '--n': ot } as CSSProperties}>
                  {ot}
                </span>
              </span>
              <strong>{pt + ot}</strong>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
