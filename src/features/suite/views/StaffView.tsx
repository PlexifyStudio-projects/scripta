import type { CSSProperties } from 'react';
import { staff } from '@/features/suite/suiteData';
import { DisciplineTag } from '@/features/suite/views/DisciplineTag';

const most = Math.max(...staff.map(({ visits }) => visits));

export function StaffView() {
  return (
    <ul className="suite-staff">
      {staff.map(({ name, code, visits, patients }) => (
        <li key={name}>
          <p>
            <strong>{name}</strong>
            <DisciplineTag code={code} />
          </p>
          <span
            className={`suite-staff__bar discipline--${code}`}
            style={{ '--share': visits / most } as CSSProperties}
          />
          <p className="suite-table__end">
            <strong>{visits} visits</strong>
            <span>{patients} patients</span>
          </p>
        </li>
      ))}
    </ul>
  );
}
