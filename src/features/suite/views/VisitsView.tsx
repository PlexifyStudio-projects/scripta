import type { CSSProperties } from 'react';
import { useState } from 'react';
import type { VisitState } from '@/features/suite/suiteData';
import {
  clinicians,
  clock,
  DAY,
  NOW,
  SIGNED_VISIT,
  stateNames,
  surname,
} from '@/features/suite/suiteData';
import { DisciplineTag } from '@/features/suite/views/DisciplineTag';

const hours = Array.from(
  { length: Math.floor(DAY.to - DAY.from) },
  (_, index) => DAY.from + index,
);
const share = (value: number) => `${String((value / (DAY.to - DAY.from)) * 100)}%`;
const states = Object.keys(stateNames) as VisitState[];

/** El día de toda la agencia: una fila por terapeuta. */
export function VisitsView({ signed = false }: { signed?: boolean }) {
  const [chosen, setChosen] = useState(SIGNED_VISIT);
  const rows = clinicians.map((clinician) => ({
    ...clinician,
    visits: clinician.visits.map((visit) =>
      signed && visit.id === SIGNED_VISIT
        ? { ...visit, state: 'completed' as const }
        : visit,
    ),
  }));
  const all = rows.flatMap(({ visits, name, code }) =>
    visits.map((visit) => ({ ...visit, by: name, code })),
  );
  const current = all.find(({ id }) => id === chosen);

  return (
    <div className="suite-visits">
      <dl className="suite-counts">
        {states.map((state) => (
          <div key={state} data-state={state}>
            <dt>{stateNames[state]}</dt>
            <dd>{all.filter((visit) => visit.state === state).length}</dd>
          </div>
        ))}
      </dl>
      <div className="suite-day" role="group" aria-label="Visits today by therapist">
        <div className="suite-day__sheet">
          <div className="suite-day__hours" aria-hidden="true">
            {hours.map((hour) => (
              <span key={hour} style={{ left: share(hour - DAY.from) }}>
                {clock(hour)}
              </span>
            ))}
          </div>
          {rows.map(({ name, code, visits }) => (
            <div key={name} className="suite-day__row">
              <p>
                <strong>{name}</strong>
                <DisciplineTag code={code} />
              </p>
              <div className="suite-day__track">
                {visits.map(({ id, patient, start, length, type, state }) => (
                  <button
                    key={id}
                    type="button"
                    className="suite-day__visit"
                    data-state={state}
                    aria-pressed={id === chosen}
                    aria-label={`${patient}, ${type}, ${clock(start)}, ${stateNames[state]}`}
                    style={{
                      left: share(start - DAY.from),
                      width: share(length),
                    }}
                    onClick={() => {
                      setChosen(id);
                    }}
                  >
                    <strong>{surname(patient)}</strong>
                    <span>{clock(start)}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
          <span
            className="suite-day__now"
            style={{ '--now': (NOW - DAY.from) / (DAY.to - DAY.from) } as CSSProperties}
          />
        </div>
      </div>
      {current && (
        <div className="suite-detail" data-state={current.state}>
          <p>
            <strong>{current.patient}</strong>
            <span>
              {current.type}, {clock(current.start)} to{' '}
              {clock(current.start + current.length)}
            </span>
          </p>
          <p>
            <span>Therapist</span>
            <strong>{current.by}</strong>
          </p>
          <p>
            <span>Note</span>
            <strong>
              {
                {
                  scheduled: 'Opens at the visit',
                  progress: 'Being written',
                  completed: 'Signed and filed',
                  missed: 'Reason recorded',
                }[current.state]
              }
            </strong>
          </p>
          <span className="suite-state" data-state={current.state}>
            {stateNames[current.state]}
          </span>
        </div>
      )}
    </div>
  );
}
