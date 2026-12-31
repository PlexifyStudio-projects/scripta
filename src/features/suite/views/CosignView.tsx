import { useState } from 'react';
import { Icon } from '@/components/ui/Icon/Icon';
import { notesToSign } from '@/features/suite/suiteData';
import { DisciplineTag } from '@/features/suite/views/DisciplineTag';
import { SAMPLE_SIGNATURE } from '@/features/sign/sampleSignature';

/** Notas de los asistentes que esperan la firma de quien supervisa. */
export function CosignView() {
  const [chosen, setChosen] = useState<string>(notesToSign[0].id);
  const [signed, setSigned] = useState<readonly string[]>([]);
  const note = notesToSign.find(({ id }) => id === chosen) ?? notesToSign[0];
  const done = signed.includes(note.id);

  return (
    <div className="suite-cosign">
      <ul>
        {notesToSign.map(({ id, patient, by, date }) => (
          <li key={id}>
            <button
              type="button"
              aria-pressed={id === chosen}
              onClick={() => {
                setChosen(id);
              }}
            >
              <strong>{patient}</strong>
              <span>
                {by}, {date}
              </span>
              {signed.includes(id) && <Icon name="check" />}
            </button>
          </li>
        ))}
      </ul>
      <article>
        <header>
          <p>
            <strong>Follow up</strong>
            <span>
              {note.patient}, {note.date}
            </span>
          </p>
          <DisciplineTag code={note.code} />
        </header>
        <p className="suite-cosign__text">{note.text}</p>
        <footer>
          <p>
            <span>Written by</span>
            <strong>{note.by}</strong>
          </p>
          <div className="suite-cosign__line" data-signed={done}>
            <svg viewBox="0 0 320 90" aria-hidden="true">
              <path pathLength={1} d={SAMPLE_SIGNATURE} />
            </svg>
            <span>{done ? 'Co-signed by Lavoe, Pablo' : 'Supervising therapist'}</span>
          </div>
          <button
            type="button"
            className="suite-button"
            disabled={done}
            onClick={() => {
              setSigned([...signed, note.id]);
            }}
          >
            {done ? 'Co-signed' : 'Co-sign'}
          </button>
        </footer>
      </article>
    </div>
  );
}
