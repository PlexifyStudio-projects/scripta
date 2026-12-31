import { Icon } from '@/components/ui/Icon/Icon';
import type { IconName } from '@/components/ui/Icon/Icon';
import { Logo } from '@/components/ui/Logo/Logo';

/** La nómina de la quincena, antes de la visita de Rosalind. Nombres inventados. */
const team = [
  ['Lavoe, Pablo', 14, 1, 770],
  ['Sample, Greta', 18, 3, 1010],
  ['Demo, Joel', 12, 0, 640],
] as const;
const RATE = 55;
const charges = [
  ['Alvarado, Rosalind', 'Dec 8', 'Evaluation', 120],
  ['Okonjo, Tobias', 'Dec 9', 'Follow Up', 80],
] as const;
const BILLED = 1840;
const CHARGE = 80;

const money = (value: number) => `$${value.toLocaleString('en-US')}.00`;
const sum = (index: 1 | 2 | 3) => team.reduce((total, row) => total + row[index], 0);

/** Payroll Management: lo que gana cada terapeuta en el periodo. */
function Payroll({ signed }: { signed: boolean }) {
  const more = signed ? 1 : 0;
  const stats: readonly (readonly [string, IconName, string, string])[] = [
    ['therapists', 'team', String(team.length), 'Therapists'],
    ['visits', 'note', String(sum(1) + more), 'Visits'],
    ['cosigns', 'check', String(sum(2)), 'Cosigns'],
    ['total', 'invoice', money(sum(3) + more * RATE), 'Period Total'],
  ];
  return (
    <>
      <ul className="books__stats">
        {stats.map(([name, icon, value, label]) => (
          <li key={name} data-tone={name}>
            <i>
              <Icon name={icon} />
            </i>
            <strong key={value}>{value}</strong>
            <small>{label}</small>
          </li>
        ))}
      </ul>
      <div className="books__card">
        <p className="books__tools">
          <span>Dec 1 to Dec 15, 2026</span>
          <em data-tone="open">Open</em>
          <span>
            <Icon name="search" /> Search therapist
          </span>
        </p>
        <table>
          <thead>
            <tr>
              <th scope="col">Therapist</th>
              <th scope="col">Visits</th>
              <th scope="col">Cosigns</th>
              <th scope="col">Total</th>
            </tr>
          </thead>
          <tbody>
            {team.map(([name, visits, cosigns, total], index) => {
              const fresh = signed && index === 0;
              return (
                <tr key={name} data-fresh={fresh}>
                  <th scope="row">
                    <i>{name.replace(/[^A-Z]/g, '')}</i>
                    <span translate="no">{name}</span>
                  </th>
                  <td>{visits + (fresh ? 1 : 0)}</td>
                  <td>{cosigns}</td>
                  <td>
                    <b key={String(fresh)}>{money(total + (fresh ? RATE : 0))}</b>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

/** Agency Billing: la factura de una agencia, con la visita ya puesta. */
function Bill({ sent }: { sent: boolean }) {
  return (
    <div className="books__card books__card--bill">
      <p className="books__tools">
        <strong>Harbor Home Health</strong>
        <span>INV-1208</span>
        <em key={String(sent)} data-tone={sent ? 'sent' : 'draft'}>
          {sent ? 'Sent' : 'Not sent'}
        </em>
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Patient</th>
            <th scope="col">Date</th>
            <th scope="col">Service</th>
            <th scope="col">Charge</th>
          </tr>
        </thead>
        <tbody>
          <tr data-fresh="true">
            <th scope="row">
              <span translate="no">Alvarado, Rosalind</span>
            </th>
            <td>Dec 10</td>
            <td>Follow Up</td>
            <td>
              <b>{money(CHARGE)}</b>
            </td>
          </tr>
          {charges.map(([patient, date, service, charge]) => (
            <tr key={patient + date}>
              <th scope="row">
                <span translate="no">{patient}</span>
              </th>
              <td>{date}</td>
              <td>{service}</td>
              <td>{money(charge)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="books__due">
        <span>24 visits, December 1 to 15</span>
        Total due <strong>{money(BILLED + CHARGE)}</strong>
      </p>
    </div>
  );
}

/**
 * La contabilidad de Scripta, como en la aplicación. `step`: 0 sin la visita, 1 en la nómina,
 * 2 en la factura y 3 con la factura enviada.
 */
export function Accounting({ step }: { step: number }) {
  const billing = step > 1;
  return (
    <div className="books">
      <div className="books__bar">
        <Logo />
        <span>Main Menu</span>
        <span>Accounting</span>
        <span data-on="true">
          <Icon name="invoice" />
          {billing ? 'Billing' : 'Payroll'}
        </span>
        <i aria-hidden="true">RV</i>
      </div>
      <div key={String(billing)} className="books__page">
        <p className="books__title">
          <strong>{billing ? 'Agency Billing' : 'Payroll Management'}</strong>
          <small>
            {billing
              ? 'Invoices, payments and balances'
              : 'Therapist pay periods, visits, and cosigns'}
          </small>
        </p>
        {billing ? <Bill sent={step > 2} /> : <Payroll signed={step > 0} />}
      </div>
      {step === 1 && (
        <p className="books__toast" role="status">
          <Icon name="check" />
          <span>
            <strong>Visit completed</strong>
            Rosalind signed at 10:58 am
          </span>
        </p>
      )}
    </div>
  );
}
