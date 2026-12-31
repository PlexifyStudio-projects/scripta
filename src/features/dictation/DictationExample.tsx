import { useState } from 'react';
import { sampleVisit } from '@/features/dictation/sampleVisit';

export function DictationExample() {
  const [selected, setSelected] = useState<string>('Gait');

  return (
    <figure className="dictation">
      <div className="dictation__columns">
        <div className="dictation__speech">
          <h3>What the therapist says</h3>
          <p>
            {sampleVisit.map(({ section, spoken }) => (
              <span key={section}>
                {section === selected ? <mark>{spoken}</mark> : spoken}{' '}
              </span>
            ))}
          </p>
        </div>
        <div className="dictation__note">
          <h3>What the draft says</h3>
          <ul>
            {sampleVisit.map(({ section, written }) => (
              <li key={section}>
                <button
                  type="button"
                  className="dictation__section"
                  aria-pressed={section === selected}
                  onClick={() => {
                    setSelected(section);
                  }}
                >
                  <strong>{section}</strong>
                  <span>{written}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption>
        An invented visit, written for this page. Choose a section to see the words it
        came from.
      </figcaption>
    </figure>
  );
}
