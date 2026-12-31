import type { CSSProperties } from 'react';
import { useState } from 'react';
import { EmrWindow } from '@/features/emr/EmrWindow';
import { timeline } from '@/features/emr/facesheet';
import type { Reading } from '@/features/emr/ReferralView';

/** El alta de un paciente y, al lado, su historia ordenándose según la IA lee. */
export function ReferralStory() {
  const [read, setRead] = useState<readonly Reading[]>([]);
  return (
    <div className="referral-story">
      <EmrWindow initial="referral" plays onRead={setRead} />
      <aside className="referral-story__life" aria-label="What the AI found">
        <p>
          <strong>
            {read.length === 0
              ? 'Two PDFs'
              : read.length === 1
                ? 'Now I know who Luis is'
                : 'And how Luis got here'}
          </strong>
          {read.length === 0
            ? 'Every referral starts with papers nobody has time to read.'
            : read.length === 1
              ? '13 fields filled from one page.'
              : 'The whole history, in order, before the first visit.'}
        </p>
        <ol>
          {timeline.map(([source, when, what], index) => (
            <li
              key={when}
              data-on={read.includes(source)}
              style={{ '--i': index } as CSSProperties}
            >
              <small>{when}</small>
              <span>{what}</span>
            </li>
          ))}
        </ol>
      </aside>
    </div>
  );
}
