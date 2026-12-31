import { useEffect, useRef, useState } from 'react';
import { classNames } from '@/utils/classNames';

const steps = [
  {
    title: 'A referral arrives by email',
    text: 'The assistant reads the message and its attachments, and adds a row with the patient, the address and the disciplines. A request for PT brings its PTA with it.',
  },
  {
    title: 'It asks the right people',
    text: 'It checks who covers that ZIP code, who is away and who is at their limit. Then it writes to the ones who are left.',
  },
  {
    title: 'Someone says yes',
    text: 'The cell turns green. Whoever said no is crossed out on the row, so nobody asks them twice.',
  },
  {
    title: 'The agency hears back',
    text: 'The row shows that you’re waiting on the agency, and since when.',
  },
  {
    title: 'The chart is ready in the EMR',
    text: 'Both disciplines are covered and the patient moves to Scripta. The row goes white: nothing left to do.',
  },
] as const;

type Tone = 'empty' | 'asking' | 'yes';
interface BoardState {
  row: 'new' | 'agency' | 'done';
  pt: { text: string; tone: Tone };
  pta: { text: string; tone: Tone };
  no: string;
  status: string;
}

const asking = { text: 'Asking 3', tone: 'asking' } as const;
const states: readonly [BoardState, ...BoardState[]] = [
  {
    row: 'new',
    pt: { text: 'Needed', tone: 'empty' },
    pta: { text: 'Needed', tone: 'empty' },
    no: '',
    status: 'New',
  },
  {
    row: 'new',
    pt: asking,
    pta: { text: 'Asking 2', tone: 'asking' },
    no: '',
    status: 'Asked 5',
  },
  {
    row: 'new',
    pt: { text: 'Pablo L.', tone: 'yes' },
    pta: { text: 'Asking 1', tone: 'asking' },
    no: 'Hugo B.',
    status: 'Asked 5',
  },
  {
    row: 'agency',
    pt: { text: 'Pablo L.', tone: 'yes' },
    pta: { text: 'Joel T.', tone: 'yes' },
    no: 'Hugo B.',
    status: 'Waiting for agency',
  },
  {
    row: 'done',
    pt: { text: 'Pablo L.', tone: 'yes' },
    pta: { text: 'Joel T.', tone: 'yes' },
    no: 'Hugo B.',
    status: 'In the EMR',
  },
];

const otherRows = [
  {
    id: 2,
    row: 'agency',
    name: 'V. Lindqvist',
    pt: 'Nico D.',
    pta: 'Rosa K.',
    no: 'Leon P.',
    status: 'Waiting for agency',
  },
  {
    id: 3,
    row: 'done',
    name: 'P. Achterberg',
    pt: 'Ada M.',
    pta: 'Felix S.',
    no: '',
    status: 'In the EMR',
  },
  {
    id: 4,
    row: 'done',
    name: 'C. Montclair',
    pt: 'Iris G.',
    pta: 'Joel T.',
    no: '',
    status: 'In the EMR',
  },
] as const;

export function StaffingStory() {
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const state = states[active] ?? states[0];

  useEffect(() => {
    const list = listRef.current;
    if (!list || !('IntersectionObserver' in window)) return;
    const items = Array.from(list.children);
    // Una franja fina decide qué paso está activo: en estrecho va más arriba, junto a la ficha.
    const line = window.matchMedia('(width < 64rem)').matches ? 48 : 60;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(items.indexOf(entry.target));
        }
      },
      { rootMargin: `-${String(line)}% 0px -${String(99 - line)}% 0px` },
    );
    items.forEach((item) => {
      observer.observe(item);
    });
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="staffing">
      <div className="staffing__board" aria-hidden="true">
        <table>
          <thead>
            <tr>
              <th>Patient</th>
              <th>PT</th>
              <th>PTA</th>
              <th>Said no</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr className={`staffing__row staffing__row--${state.row}`}>
              <th>E. Marchetti</th>
              <td data-label="PT" className={`staffing__cell--${state.pt.tone}`}>
                {state.pt.text}
              </td>
              <td data-label="PTA" className={`staffing__cell--${state.pta.tone}`}>
                {state.pta.text}
              </td>
              <td>
                <s>{state.no}</s>
              </td>
              <td>{state.status}</td>
            </tr>
            {otherRows.map(({ id, row, name, pt, pta, no, status }) => (
              <tr key={id} className={`staffing__row staffing__row--${row}`}>
                <th>{name}</th>
                <td className="staffing__cell--yes">{pt}</td>
                <td className="staffing__cell--yes">{pta}</td>
                <td>
                  <s>{no}</s>
                </td>
                <td>{status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ol ref={listRef} className="staffing__steps">
        {steps.map(({ title, text }, index) => (
          <li
            key={title}
            className={classNames(
              'staffing__step',
              index === active && 'staffing__step--active',
            )}
          >
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
