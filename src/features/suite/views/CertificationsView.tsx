import type { CSSProperties } from 'react';
import { CERTIFICATION_DAYS, patients } from '@/features/suite/suiteData';

const urgentFirst = [...patients].sort((a, b) => a.left - b.left);
const SOON = 14;

/** Periodos de certificación, los más urgentes primero. */
export function CertificationsView() {
  return (
    <ul className="suite-certs">
      {urgentFirst.map(({ name, ends, left, used, approved }) => (
        <li key={name} data-soon={left <= SOON}>
          <p>
            <strong>{name}</strong>
            <span>
              Ends {ends}, {used} of {approved} visits done
            </span>
          </p>
          <span
            className="suite-certs__bar"
            style={{ '--done': 1 - left / CERTIFICATION_DAYS } as CSSProperties}
          />
          <p className="suite-certs__left">
            <strong>{left}</strong> days left
          </p>
        </li>
      ))}
    </ul>
  );
}
