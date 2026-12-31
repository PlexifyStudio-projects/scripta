import { lazy, Suspense, useState } from 'react';
import { Icon } from '@/components/ui/Icon/Icon';
import { Face } from '@/features/ops/Face';
import type { CaseRow } from '@/features/ops/sheet';
import { disciplines, zipOf } from '@/features/ops/sheet';
import type { Thread } from '@/features/ops/threads';
import { spoken } from '@/features/ops/threads';

const CaseMap = lazy(async () => {
  const module = await import('@/features/ops/CaseMap');
  return { default: module.CaseMap };
});

const tabs = ['Case', 'Contact', 'Notes'] as const;
const states = { yes: 'Confirmed', asking: 'Asked, waiting', needed: 'Needed' } as const;

interface ChatCaseProps {
  thread: Thread;
  row: CaseRow | undefined;
  onMap: () => void;
  onSheet: () => void;
}

/** Al lado del chat: el caso con su mapa, el contacto y las notas del equipo. */
export function ChatCase({ thread, row, onMap, onSheet }: ChatCaseProps) {
  const [tab, setTab] = useState<(typeof tabs)[number]>('Case');
  const [notes, setNotes] = useState<readonly string[]>(row?.note ? [row.note] : []);
  const [note, setNote] = useState('');
  const cells = disciplines.flatMap((discipline, index) => {
    const cell = row?.cells[index];
    return cell ? [{ discipline, cell }] : [];
  });
  const mapped = thread.discipline ?? cells[0]?.discipline;

  return (
    <aside className="chat-case" aria-label="Details">
      <div className="chat-list__kinds" role="group" aria-label="Details">
        {tabs.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={tab === name}
            onClick={() => {
              setTab(name);
            }}
          >
            {name}
          </button>
        ))}
      </div>
      {tab === 'Case' &&
        (row ? (
          <div className="chat-case__body">
            {mapped && (
              <button
                type="button"
                className="chat-case__map"
                aria-label="Open the map"
                onClick={onMap}
              >
                <Suspense>
                  <CaseMap
                    zip={zipOf(row.place)}
                    discipline={mapped}
                    initials={
                      thread.discipline ? thread.name.replace(/[^A-Z]/g, '') : mapped
                    }
                  />
                </Suspense>
              </button>
            )}
            <h4 translate="no">{spoken(row.patient)}</h4>
            <small>{row.agency}</small>
            <ul>
              {cells.map(({ discipline, cell: [tone, name] }) => (
                <li key={discipline} data-tone={tone}>
                  {name ? (
                    <Face thread={{ name, kind: 'therapist', discipline }} />
                  ) : (
                    <i>
                      <Icon name="plus" />
                    </i>
                  )}
                  <span>
                    <strong translate={name ? 'no' : undefined}>
                      {name ?? 'No therapist'}
                    </strong>
                    <small>{states[tone]}</small>
                  </span>
                  <b>{discipline}</b>
                </li>
              ))}
            </ul>
            <button type="button" className="chat-case__open" onClick={onSheet}>
              Open in Patients
            </button>
          </div>
        ) : (
          <div className="chat-case__body">
            <h4>No linked case</h4>
            <small>This chat is not about one patient.</small>
          </div>
        ))}
      {tab === 'Contact' && (
        <dl className="chat-case__body">
          {[
            ['Name', thread.name],
            ['Phone', thread.phone],
            ['Areas', thread.area],
            ['Line', 'Office line'],
          ].map(([term, value]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
      {tab === 'Notes' && (
        <form
          className="chat-case__body"
          onSubmit={(event) => {
            event.preventDefault();
            if (!note.trim()) return;
            setNotes([note.trim(), ...notes]);
            setNote('');
          }}
        >
          <textarea
            aria-label="Note"
            placeholder="A note for the team"
            rows={3}
            maxLength={160}
            value={note}
            onChange={(event) => {
              setNote(event.target.value);
            }}
          />
          <button type="submit" className="chat-case__open" disabled={!note.trim()}>
            Save note
          </button>
          {notes.map((text, index) => (
            <p key={index}>{text}</p>
          ))}
        </form>
      )}
    </aside>
  );
}
