import { money, PAY_PER_VISIT, staff } from '@/features/suite/suiteData';
import { DisciplineTag } from '@/features/suite/views/DisciplineTag';

/** Nómina del mes: las mismas visitas, del lado del terapeuta. */
export function PayrollPanel() {
  return (
    <div className="suite-payroll">
      <p>
        <strong>Payroll this month</strong>
      </p>
      <ul>
        {staff.map(({ name, code, visits }) => (
          <li key={name}>
            <DisciplineTag code={code} />
            <p>
              <span>{name}</span>
              <strong>{money(visits * PAY_PER_VISIT)}</strong>
            </p>
            <small>{visits} visits</small>
          </li>
        ))}
      </ul>
    </div>
  );
}
