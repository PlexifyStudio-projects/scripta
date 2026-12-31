import type { CSSProperties } from 'react';
import { facesheet } from '@/features/suite/suiteData';

/** El documento a la izquierda y, a la derecha, lo que Scripta ha leído de él. */
export function ReferralsView() {
  return (
    <div className="suite-referral">
      <div className="suite-paper">
        <strong>Facesheet</strong>
        <span className="suite-paper__line" />
        {facesheet.map(({ field, value }, index) => (
          <p key={field} style={{ '--order': index } as CSSProperties}>
            <span>{field}</span>
            <mark>{value}</mark>
          </p>
        ))}
        <span className="suite-paper__line" />
        <span className="suite-paper__line suite-paper__line--short" />
      </div>
      <div className="suite-form">
        <strong>New referral</strong>
        <dl>
          {facesheet.map(({ field, value }, index) => (
            <div key={field} style={{ '--order': index } as CSSProperties}>
              <dt>{field}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <p>Filled in from the facesheet. Check it and save.</p>
      </div>
    </div>
  );
}
