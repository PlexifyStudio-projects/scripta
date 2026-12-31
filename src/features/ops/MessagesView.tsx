import { useCallback, useEffect, useState } from 'react';
import { ChatCase } from '@/features/ops/ChatCase';
import { ChatList } from '@/features/ops/ChatList';
import { ChatQueue } from '@/features/ops/ChatQueue';
import { ChatThread } from '@/features/ops/ChatThread';
import type { Handoff } from '@/features/ops/handoff';
import { wasAsked } from '@/features/ops/handoff';
import { HeaderSearch } from '@/features/ops/HeaderSearch';
import type { OpsView } from '@/features/ops/OpsWindow';
import { disciplines, newcomer, sheetAt } from '@/features/ops/sheet';
import type { QueueName } from '@/features/ops/queues';
import { queues } from '@/features/ops/queues';
import type { Message } from '@/features/ops/threads';
import { threadsAt } from '@/features/ops/threads';

const sections: readonly (readonly ['chats' | QueueName, string])[] = [
  ['chats', 'Chats'],
  ['calls', 'Calls'],
  ['out', 'Going out'],
  ['campaigns', 'Campaigns'],
];
/** Lo que se espera antes de mandar lo escrito, por si alguien se arrepiente */
const HOLD = 5000;

interface MessagesViewProps {
  handoff: Handoff;
  onOpen: (view: OpsView) => void;
}

/** Los chats: la lista, la conversación y el caso del que se habla. */
export function MessagesView({ handoff, onOpen }: MessagesViewProps) {
  const threads = threadsAt(handoff);
  const [section, setSection] = useState<'chats' | QueueName>('chats');
  const [query, setQuery] = useState('');
  const [chosen, setChosen] = useState(wasAsked(handoff) ? 'Kira B' : 'Vera T');
  // En un teléfono, la lista y la conversación son dos pantallas.
  const [inside, setInside] = useState(false);
  const [aside, setAside] = useState(true);
  const [taken, setTaken] = useState<Record<string, boolean>>({});
  const [placed, setPlaced] = useState<readonly string[]>([]);
  const [written, setWritten] = useState<Record<string, readonly Message[]>>({});
  const [held, setHeld] = useState<{ name: string; text: string } | null>(null);

  const release = useCallback(() => {
    if (!held) return;
    const message: Message = { side: 'out', text: held.text, time: 'Now' };
    setWritten((before) => ({
      ...before,
      [held.name]: [...(before[held.name] ?? []), message],
    }));
    setHeld(null);
  }, [held]);
  useEffect(() => {
    if (!held) return;
    const timer = setTimeout(release, HOLD);
    return () => {
      clearTimeout(timer);
    };
  }, [held, release]);

  const thread = threads.find(({ name }) => name === chosen) ?? threads[0];
  if (!thread) return null;
  const { name, discipline } = thread;
  const isPlaced = placed.includes(name);
  const row = [newcomer, ...sheetAt(handoff)].find(
    ({ patient }) => patient === thread.patient,
  );
  const shown =
    row && isPlaced && discipline
      ? {
          ...row,
          cells: row.cells.map((cell, index) =>
            disciplines[index] === discipline ? (['yes', name] as const) : cell,
          ),
        }
      : row;

  return (
    <div className="chats" data-inside={inside} data-aside={aside}>
      <HeaderSearch label="Chats and messages" value={query} onChange={setQuery} />
      <div className="chats__sections" role="group" aria-label="Messages">
        {sections.map(([key, label]) => (
          <button
            key={key}
            type="button"
            aria-pressed={section === key}
            onClick={() => {
              setSection(key);
            }}
          >
            {label}
            {key === 'out' && <em>{queues.out.length}</em>}
          </button>
        ))}
      </div>
      <p className="chats__line">
        <i /> Office line
      </p>
      {section === 'chats' ? (
        <div className="chats__body">
          <ChatList
            threads={threads}
            chosen={name}
            query={query}
            onChoose={(next) => {
              setChosen(next);
              setInside(true);
            }}
          />
          <ChatThread
            key={name}
            thread={thread}
            messages={[...thread.messages, ...(written[name] ?? [])]}
            held={held?.name === name ? held.text : null}
            taken={taken[name] ?? false}
            placed={isPlaced}
            aside={aside}
            open={inside}
            onTake={(next) => {
              setTaken({ ...taken, [name]: next });
            }}
            onPlace={() => {
              setPlaced([...placed, name]);
            }}
            onAside={() => {
              setAside(!aside);
            }}
            onBack={() => {
              setInside(false);
            }}
            onSend={(text) => {
              release();
              setHeld({ name, text });
              if (thread.turn === 'ai') setTaken({ ...taken, [name]: true });
            }}
            onRelease={release}
            onStop={() => {
              setHeld(null);
            }}
          />
          {aside && (
            <ChatCase
              key={`${name} case`}
              thread={thread}
              row={shown}
              onMap={() => {
                onOpen('map');
              }}
              onSheet={() => {
                onOpen('board');
              }}
            />
          )}
        </div>
      ) : (
        <ChatQueue key={section} name={section} query={query} />
      )}
    </div>
  );
}
