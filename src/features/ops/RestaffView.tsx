import { useState } from 'react';
import { Icon } from '@/components/ui/Icon/Icon';
import type { Handoff } from '@/features/ops/handoff';
import { wasAsked } from '@/features/ops/handoff';
import { HeaderSearch } from '@/features/ops/HeaderSearch';

type Tone = 'yes' | 'asking' | 'needed';
interface Request {
  patient: string;
  priority: readonly [label: string, level: 'top' | 'high' | 'vip' | 'normal'] | null;
  area: 'PT' | 'PTA' | 'OT' | 'COTA';
  reason: string;
  asked: readonly [tone: Tone, names: string, more?: number];
  place: string;
}

const others: readonly Request[] = [
  {
    patient: 'Achterberg, Paul',
    priority: ['Urgent', 'high'],
    area: 'PT',
    reason: 'Joel is away until the 26th',
    asked: ['yes', 'Hilda W'],
    place: 'Norwalk',
  },
  {
    patient: 'Beaumont, Saul',
    priority: ['Agency VIP', 'vip'],
    area: 'PT',
    reason: 'The family asked for mornings',
    asked: ['asking', 'Felix S', 1],
    place: 'Glendale',
  },
  {
    patient: 'Quill, Amos',
    priority: ['This week', 'normal'],
    area: 'COTA',
    reason: 'Too far from the last visit',
    asked: ['asking', 'Dina L'],
    place: 'Santa Monica',
  },
  {
    patient: 'Farrow, Lena',
    priority: ['This week', 'normal'],
    area: 'OT',
    reason: 'Moves to a new city on Friday',
    asked: ['yes', 'Rosa K'],
    place: 'Whittier',
  },
  {
    patient: 'Okafor, June',
    priority: null,
    area: 'PTA',
    reason: 'Needs weekends',
    asked: ['asking', 'Kira B', 2],
    place: 'Whittier',
  },
  {
    patient: 'Halloran, Bea',
    priority: ['Urgent', 'high'],
    area: 'PT',
    reason: 'Knee surgery moved up',
    asked: ['yes', 'Mila S'],
    place: 'Torrance',
  },
  {
    patient: 'Iverson, Carl',
    priority: ['This week', 'normal'],
    area: 'PTA',
    reason: 'Wants a Spanish speaker',
    asked: ['asking', 'Omar D', 1],
    place: 'Downey',
  },
  {
    patient: 'Tamsin, Ruth',
    priority: ['Agency VIP', 'vip'],
    area: 'OT',
    reason: 'Two visits a week from Monday',
    asked: ['yes', 'Joel T'],
    place: 'Alhambra',
  },
  {
    patient: 'Vance, Orson',
    priority: null,
    area: 'PT',
    reason: 'The therapist changed areas',
    asked: ['asking', 'Hilda W', 2],
    place: 'Inglewood',
  },
];

/** Los tres momentos de una petición, con el color de su raya */
const tones = [
  ['needed', 'To ask', 'new'],
  ['asking', 'Searching', 'accepted'],
  ['yes', 'Accepted', 'assistant'],
] as const;

interface RestaffViewProps {
  handoff: Handoff;
  onAsk: () => void;
}

/** La hoja de restaffs: quién se queda sin terapeuta, por qué y a quién se preguntó. */
export function RestaffView({ handoff, onAsk }: RestaffViewProps) {
  const [query, setQuery] = useState('');
  const [only, setOnly] = useState<Tone | null>(null);
  const asked = wasAsked(handoff);
  const requests: readonly Request[] = [
    {
      patient: 'Montclair, Cora',
      priority: ['Ultra urgent', 'top'],
      area: 'PTA',
      reason: 'Leon is sick today',
      asked:
        handoff === 'accepted'
          ? ['yes', 'Kira B']
          : asked
            ? ['asking', 'Kira B', 1]
            : ['needed', 'Not asked'],
      place: 'Pomona',
    },
    ...others,
  ];
  const shown = requests.filter(
    (row) =>
      (!only || row.asked[0] === only) &&
      `${row.patient} ${row.place} ${row.reason}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );

  return (
    <div className="case-sheet restaff">
      <HeaderSearch label="Search restaffs" value={query} onChange={setQuery} />
      <div className="sheet-bar">
        <h3>Restaffs</h3>
        <div className="sheet-bar__states" role="group" aria-label="Filter by status">
          {tones.map(([tone, label, status]) => (
            <button
              key={tone}
              type="button"
              data-status={status}
              aria-pressed={only === tone}
              onClick={() => {
                setOnly(only === tone ? null : tone);
              }}
            >
              <i />
              <b>{requests.filter((row) => row.asked[0] === tone).length}</b>{' '}
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="case-sheet__paper">
        <div className="case-sheet__scroll">
          <table>
            <thead>
              <tr>
                {[
                  'Patient',
                  'Priority',
                  'Area',
                  'Asked',
                  'Resolve',
                  'Reason',
                  'City',
                ].map((name) => (
                  <th key={name} scope="col">
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {shown.map(({ patient, priority, area, reason, place, ...row }) => {
                const [tone, names, more] = row.asked;
                return (
                  <tr key={patient}>
                    <th scope="row" data-status="done" translate="no">
                      {patient}
                    </th>
                    <td className="restaff__priority" data-level={priority?.[1]}>
                      {priority?.[0]}
                    </td>
                    <td className="restaff__area" data-discipline={area.toLowerCase()}>
                      {area}
                    </td>
                    <td data-tone={tone}>
                      <span key={tone}>
                        <i>{tone === 'yes' && <Icon name="check" />}</i>
                        {tone === 'yes' ? `${names} said yes` : names}
                        {!!more && <small>+{more}</small>}
                      </span>
                    </td>
                    <td>
                      {tone === 'needed' && (
                        <button
                          type="button"
                          disabled={handoff === 'sending'}
                          onClick={onAsk}
                        >
                          {handoff === 'sending' ? 'Going out…' : 'Ask Kira and Hilda'}
                        </button>
                      )}
                    </td>
                    <td>{reason}</td>
                    <td>{place}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="case-sheet__foot">
          {shown.length} {shown.length === 1 ? 'request' : 'requests'}
        </p>
      </div>
    </div>
  );
}
