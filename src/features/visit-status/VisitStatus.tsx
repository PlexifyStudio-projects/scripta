import { useId, useState } from 'react';

const steps = [
  {
    name: 'Scheduled',
    text: 'The visit has a date, a type and a clinician.',
    assistantOnly: false,
  },
  {
    name: 'Draft',
    text: 'The note is started and not signed yet.',
    assistantOnly: false,
  },
  {
    name: 'Pending co-sign',
    text: 'The assistant is done. The supervising therapist reads the note, then co-signs it or sends it back.',
    assistantOnly: true,
  },
  {
    name: 'Completed',
    text: 'The note is closed and the visit can be billed.',
    assistantOnly: false,
  },
] as const;

const clinicians = [
  { value: 'assistant', label: 'An assistant (PTA, COTA, STA)' },
  { value: 'therapist', label: 'A therapist (PT, OT, ST)' },
] as const;

export function VisitStatus() {
  const name = useId();
  const [clinician, setClinician] = useState<string>('assistant');
  const visible = steps.filter(
    (step) => !step.assistantOnly || clinician === 'assistant',
  );

  return (
    <div className="visit-status">
      <fieldset className="choice-group">
        <legend>Who makes the visit?</legend>
        {clinicians.map(({ value, label }) => (
          <label key={value} className="choice-group__option">
            <input
              type="radio"
              name={name}
              value={value}
              checked={clinician === value}
              onChange={() => {
                setClinician(value);
              }}
            />
            {label}
          </label>
        ))}
      </fieldset>
      <ol className="visit-status__steps">
        {visible.map((step) => (
          <li
            key={step.name}
            className={`visit-status__step${step.assistantOnly ? ' visit-status__step--cosign' : ''}`}
          >
            <strong>{step.name}</strong>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
