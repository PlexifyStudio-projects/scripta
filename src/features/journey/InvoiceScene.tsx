import { ordered } from '@/features/journey/ordered';

const papers = [
  {
    name: 'Agency invoice',
    to: 'Sample Home Health',
    total: 'invoice',
    amount: '$760',
    rows: [
      ['Initial evaluation', '1', '$120'],
      ['Follow up', '8', '$640'],
    ],
  },
  {
    name: 'Therapist payslips',
    to: 'Pablo Lavoe and Joel Tran',
    total: 'payslip',
    amount: '$525',
    rows: [
      ['Initial evaluation', '1', '$85'],
      ['Follow up', '8', '$440'],
    ],
  },
] as const;

/** Las mismas nueve visitas, a los dos lados de la cuenta. */
export function InvoiceScene() {
  return (
    <>
      <div className="scene__words">
        <h3>Nine visits done. Billed and paid from the same record.</h3>
        <p>
          Each signed note puts its visit on the agency’s invoice and on the therapist’s
          payslip. Nothing to match at the end of the month.
        </p>
      </div>
      <div className="scene__set scene-invoice">
        {papers.map(({ name, to, total, amount, rows }, index) => (
          <div key={name} className={`bill bill--${total}`} style={ordered(index)}>
            <p className="bill__head">
              <strong>{name}</strong>
              <span>{to}</span>
            </p>
            <p className="bill__total">
              <span className="visually-hidden">{amount}</span>
            </p>
            <ul>
              {rows.map(([visit, count, sum]) => (
                <li key={visit}>
                  <span>{visit}</span>
                  <span>{count}</span>
                  <strong>{sum}</strong>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}
