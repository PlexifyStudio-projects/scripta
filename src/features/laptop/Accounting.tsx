import type { ReactNode } from 'react';
import { Icon } from '@/components/ui/Icon/Icon';
import type { IconName } from '@/components/ui/Icon/Icon';
import { Logo } from '@/components/ui/Logo/Logo';
import { site } from '@/config/site';

/** La quincena, antes de la visita de Rosalind. Nombres y cantidades inventados. */
const team = [
  ['Lavoe, Pablo', 14, 1, 770, ''],
  ['Sample, Greta', 18, 3, 1010, 'Bilingual rate'],
  ['Demo, Joel', 12, 0, 640, ''],
  ['Placeholder, Ines', 9, 2, 515, ''],
  ['Test, Marcus', 16, 0, 880, 'New address'],
] as const;
const RATE = 55;

type Status = 'Not Sent' | 'Sent' | 'Partially Paid' | 'Paid';
interface Bill {
  agency: string;
  status: Status;
  sent: string;
  balance: number;
  paid: string;
  method: string;
  tier: 'A' | 'B' | 'C';
}
const OURS = 'Harbor Home Health';
const CHARGE = 80;
const bills: readonly Bill[] = [
  {
    agency: OURS,
    status: 'Not Sent',
    sent: '',
    balance: 1840,
    paid: '',
    method: '',
    tier: 'A',
  },
  {
    agency: 'Brightwell Agency',
    status: 'Paid',
    sent: '12/02/2026',
    balance: 0,
    paid: '12/08/2026',
    method: 'ACH',
    tier: 'A',
  },
  {
    agency: 'Juniper Care',
    status: 'Partially Paid',
    sent: '12/02/2026',
    balance: 640,
    paid: '12/07/2026',
    method: 'Check',
    tier: 'B',
  },
  {
    agency: 'Lakeside Sample',
    status: 'Paid',
    sent: '12/01/2026',
    balance: 0,
    paid: '12/04/2026',
    method: 'Zelle',
    tier: 'B',
  },
  {
    agency: 'Northgate Demo',
    status: 'Not Sent',
    sent: '',
    balance: 920,
    paid: '',
    method: '',
    tier: 'C',
  },
];
const PAID = 2760;

const money = (value: number) => `$${value.toLocaleString('en-US')}.00`;

interface PageProps {
  name: 'Payroll' | 'Billing';
  title: string;
  text: string;
  stats: readonly (readonly [
    tone: 'blue' | 'violet' | 'green' | 'amber',
    icon: IconName,
    value: string,
    label: string,
  ])[];
  tools: readonly (readonly [IconName, string])[];
  search: string;
  action: string;
  columns: readonly (readonly [label: string, extra?: boolean])[];
  children: ReactNode;
}

/** Una página de contabilidad, con la misma composición que en la aplicación. */
function Page({
  name,
  title,
  text,
  stats,
  tools,
  search,
  action,
  columns,
  children,
}: PageProps) {
  return (
    <div className="books__page">
      <div className="books__title">
        <p>
          <small>{name}</small>
          <strong>{title}</strong>
          <span>{text}</span>
        </p>
        <p className="books__period">
          <i>
            <Icon name="calendar" />
          </i>
          <span>
            <small>{name} period</small>
            Dec 1 to 15, 2026
          </span>
        </p>
        <span className="books__excel">
          <Icon name="report" />
          Export Excel
        </span>
      </div>
      <ul className="books__stats">
        {stats.map(([tone, icon, value, label]) => (
          <li key={label} data-tone={tone}>
            <i>
              <Icon name={icon} />
            </i>
            <strong key={value}>{value}</strong>
            <small>{label}</small>
          </li>
        ))}
      </ul>
      <div className="books__card">
        <div className="books__tools">
          {tools.map(([icon, label]) => (
            <span key={label}>
              <Icon name={icon} />
              {label}
            </span>
          ))}
          <span className="books__search">
            <Icon name="search" />
            {search}
          </span>
          <span className="books__do">{action}</span>
        </div>
        <table>
          <thead>
            <tr>
              {columns.map(([label, extra]) => (
                <th key={label} scope="col" data-extra={extra}>
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>{children}</tbody>
        </table>
      </div>
    </div>
  );
}

/** Payroll Management: lo que gana cada terapeuta en el periodo. */
function Payroll({ signed }: { signed: boolean }) {
  const more = signed ? 1 : 0;
  const sum = (index: 1 | 2 | 3) => team.reduce((total, row) => total + row[index], 0);
  return (
    <Page
      name="Payroll"
      title="Payroll Management"
      text="Therapist pay periods, visits, and cosigns"
      stats={[
        ['blue', 'team', String(team.length), 'Therapists'],
        ['green', 'note', String(sum(1) + more), 'Visits'],
        ['violet', 'check', String(sum(2)), 'Cosigns'],
        ['amber', 'invoice', money(sum(3) + more * RATE), 'Period Total'],
      ]}
      tools={[
        ['invoice', 'Rates Config'],
        ['list', 'Discounts'],
        ['plus', 'Extra Rates'],
      ]}
      search="Search therapist…"
      action="Populate"
      columns={[
        ['Therapist'],
        ['Visits'],
        ['Cosigns'],
        ['Discounts', true],
        ['Comments', true],
        ['Total'],
      ]}
    >
      {team.map(([name, visits, cosigns, total, comment], index) => {
        const fresh = signed && index === 0;
        return (
          <tr key={name} data-fresh={fresh}>
            <th scope="row">
              <i>{name.replace(/[^A-Z]/g, '')}</i>
              <span translate="no">{name}</span>
            </th>
            <td>{visits + (fresh ? 1 : 0)}</td>
            <td>{cosigns}</td>
            <td data-extra="true">$0.00</td>
            <td data-extra="true">{comment || 'Add comment'}</td>
            <td>
              <b key={String(fresh)}>{money(total + (fresh ? RATE : 0))}</b>
            </td>
          </tr>
        );
      })}
    </Page>
  );
}

/** Billing Management: la factura de cada agencia, con la visita ya puesta. */
function Billing({ sent }: { sent: boolean }) {
  const rows = bills.map((bill) =>
    bill.agency === OURS
      ? {
          ...bill,
          balance: bill.balance + CHARGE,
          ...(sent && { status: 'Sent' as const, sent: '12/10/2026' }),
        }
      : bill,
  );
  const balance = rows.reduce((total, bill) => total + bill.balance, 0);
  return (
    <Page
      name="Billing"
      title="Billing Management"
      text="Agency invoices, payments, and tier tracking"
      stats={[
        ['blue', 'invoice', String(rows.length), 'Invoices'],
        ['violet', 'report', money(balance + PAID), 'Period Total'],
        ['green', 'check', money(PAID), 'Paid'],
        ['amber', 'bell', money(balance), 'Balance'],
      ]}
      tools={[
        ['team', 'Agencies Config'],
        ['plus', 'Extra Rates'],
        ['note', 'Draft Visits'],
      ]}
      search="Search agency…"
      action="Populate Invoices"
      columns={[
        ['Agency'],
        ['Status'],
        ['Sent On', true],
        ['Balance'],
        ['Payment Dates', true],
        ['Methods', true],
        ['Tier'],
      ]}
    >
      {rows.map(({ agency, status, sent: when, balance: due, paid, method, tier }) => (
        <tr key={agency} data-fresh={agency === OURS}>
          <th scope="row">{agency}</th>
          <td>
            <em key={status} data-status={status}>
              {status}
            </em>
          </td>
          <td data-extra="true">{when || '—'}</td>
          <td>
            <b data-due={due > 0}>{money(due)}</b>
          </td>
          <td data-extra="true">{paid || '—'}</td>
          <td data-extra="true">{method || '—'}</td>
          <td>
            <i data-tier={tier}>{tier}</i>
          </td>
        </tr>
      ))}
    </Page>
  );
}

/**
 * La contabilidad de Scripta, tal como es en la aplicación, en la pantalla de un portátil.
 * `step`: 0 sin la visita, 1 en la nómina, 2 en la factura y 3 con la factura enviada.
 */
export function Accounting({ step }: { step: number }) {
  const billing = step > 1;
  return (
    <div className="books">
      <p className="books__system" aria-hidden="true">
        <strong>{site.name}</strong>
        <span>File</span>
        <span>Edit</span>
        <span>View</span>
        <span>Thu Dec 10</span>
        <span>10:58 AM</span>
      </p>
      <div className="books__bar">
        <Logo />
        <span>
          <Icon name="home" />
          Main Menu
        </span>
        <span>
          <Icon name="grid" />
          Accounting
        </span>
        <span data-on="true">
          <Icon name="invoice" />
          {billing ? 'Billing' : 'Payroll'}
        </span>
        <span className="books__help">
          <Icon name="message" />
          Support
        </span>
        <p>
          <i aria-hidden="true">RV</i>
          <span>
            <strong translate="no">Renata Vale</strong>
            Administrator
          </span>
        </p>
      </div>
      {billing ? (
        <Billing key="billing" sent={step > 2} />
      ) : (
        <Payroll key="payroll" signed={step > 0} />
      )}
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
