import type { CSSProperties } from 'react';
import { ages, balances, money } from '@/features/suite/suiteData';

const sum = (values: readonly number[]) =>
  values.reduce((total, value) => total + value, 0);
const byAge = ages.map((_, index) => sum(balances.map(({ owed }) => owed[index] ?? 0)));
const total = sum(byAge);

/** Lo que deben las agencias, por antigüedad. */
export function AccountingView() {
  return (
    <div className="suite-money">
      <p className="suite-money__total">
        <span>Agencies owe you</span>
        <strong>{money(total)}</strong>
      </p>
      <div className="suite-money__bar" aria-hidden="true">
        {byAge.map((amount, index) => (
          <span
            key={ages[index]}
            data-age={index}
            style={{ '--share': amount / total } as CSSProperties}
          />
        ))}
      </div>
      <dl className="suite-money__ages">
        {byAge.map((amount, index) => (
          <div key={ages[index]} data-age={index}>
            <dt>{ages[index]}</dt>
            <dd>{money(amount)}</dd>
          </div>
        ))}
      </dl>
      <ul className="suite-table suite-table--money">
        {balances.map(({ agency, owed, status }) => (
          <li key={agency}>
            <strong>{agency}</strong>
            <span data-status={status}>{status}</span>
            <strong className="suite-table__end">{money(sum(owed))}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}
