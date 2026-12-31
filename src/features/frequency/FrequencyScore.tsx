import { useId, useState } from 'react';
import { parseFrequency, WEEKS_IN_PERIOD } from '@/features/frequency/parseFrequency';

const weekNumbers = Array.from({ length: WEEKS_IN_PERIOD }, (_, index) => index + 1);

const disciplines = [
  { code: 'pt', name: 'Physical therapy', initial: '1w1 2w4' },
  { code: 'ot', name: 'Occupational therapy', initial: '0w1 1w4' },
  { code: 'st', name: 'Speech therapy', initial: '1w2' },
] as const;

interface FrequencyRowProps {
  code: string;
  name: string;
  initial: string;
}

function FrequencyRow({ code, name, initial }: FrequencyRowProps) {
  const id = useId();
  const [text, setText] = useState(initial);
  const [weeks, setWeeks] = useState(() => {
    const first = parseFrequency(initial);
    return first.ok ? first.weeks : [];
  });
  const result = parseFrequency(text);
  const total = weeks.reduce((sum, visits) => sum + visits, 0);

  function handleChange(value: string) {
    setText(value);
    const next = parseFrequency(value);
    // Con una frecuencia a medio escribir se mantiene la última válida.
    if (next.ok) setWeeks(next.weeks);
  }

  return (
    <div className={`frequency-score__row frequency-score__row--${code}`}>
      <div className="frequency-score__control">
        <label htmlFor={id}>{name}</label>
        <input
          id={id}
          className="frequency-score__input"
          value={text}
          autoComplete="off"
          spellCheck={false}
          aria-invalid={!result.ok}
          aria-describedby={`${id}-message`}
          onChange={(event) => {
            handleChange(event.target.value);
          }}
        />
      </div>
      <ol className="frequency-score__weeks" aria-label={`${name}, visits per week`}>
        {weeks.map((visits, index) => (
          <li key={weekNumbers[index]} className="frequency-score__week">
            <span className="visually-hidden">
              {`Week ${String(index + 1)}: ${String(visits)}`}
            </span>
            {Array.from({ length: visits }, (_, visit) => (
              <span key={visit} className="frequency-score__visit" aria-hidden="true" />
            ))}
          </li>
        ))}
      </ol>
      <p id={`${id}-message`} className="frequency-score__message" aria-live="polite">
        {result.ok
          ? `${String(total)} ${total === 1 ? 'visit' : 'visits'}`
          : result.message}
      </p>
    </div>
  );
}

export function FrequencyScore() {
  return (
    <figure className="frequency-score">
      <div className="frequency-score__header" aria-hidden="true">
        {weekNumbers.map((week) => (
          <span key={week}>
            <span className="frequency-score__header-word">Week </span>
            {week}
          </span>
        ))}
      </div>
      {disciplines.map((discipline) => (
        <FrequencyRow key={discipline.code} {...discipline} />
      ))}
      <figcaption className="frequency-score__caption">
        One 60-day certification period. Change a frequency and watch the weeks follow:
        2w4 means two visits a week for four weeks.
      </figcaption>
    </figure>
  );
}
