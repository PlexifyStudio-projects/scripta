import { useState } from 'react';
import { sampleVisits, sumClosed } from '@/features/ledger/totals';

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export function Ledger() {
  const [closed, setClosed] = useState<ReadonlySet<string>>(
    new Set(['eval', 'follow-1']),
  );
  const totals = sumClosed(sampleVisits, closed);

  function toggle(id: string) {
    setClosed((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }

  return (
    <figure className="ledger">
      <table className="ledger__table">
        <thead>
          <tr>
            <th scope="col">Note closed</th>
            <th scope="col">Agency invoice</th>
            <th scope="col">Therapist payslip</th>
          </tr>
        </thead>
        <tbody>
          {sampleVisits.map(({ id, type, billed, paid }) => {
            const isClosed = closed.has(id);
            return (
              <tr key={id} className={isClosed ? undefined : 'ledger__open'}>
                <th scope="row">
                  <label className="ledger__visit">
                    <input
                      type="checkbox"
                      checked={isClosed}
                      onChange={() => {
                        toggle(id);
                      }}
                    />
                    {type}
                  </label>
                </th>
                <td>{isClosed ? money.format(billed) : 'Not yet'}</td>
                <td>{isClosed ? money.format(paid) : 'Not yet'}</td>
              </tr>
            );
          })}
        </tbody>
        <tfoot aria-live="polite">
          <tr>
            <th scope="row">This period</th>
            <td>{money.format(totals.billed)}</td>
            <td>{money.format(totals.paid)}</td>
          </tr>
        </tfoot>
      </table>
      <figcaption>Sample rates. Close a note and it counts on both sides.</figcaption>
    </figure>
  );
}
