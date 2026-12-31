import { useState } from 'react';
import { Icon } from '@/components/ui/Icon/Icon';
import { ChatRow } from '@/features/ops/ChatRow';
import { Orb } from '@/features/ops/Orb';
import type { Thread } from '@/features/ops/threads';

const kinds = [
  ['all', 'All'],
  ['therapist', 'Therapists'],
  ['patient', 'Patients'],
  ['agency', 'Agencies'],
] as const;
const turns = [
  ['office', 'Your turn'],
  ['ai', 'Handled by ScriptaAI'],
  ['none', 'Up to date'],
] as const;

interface ChatListProps {
  threads: readonly Thread[];
  chosen: string;
  query: string;
  onChoose: (name: string) => void;
}

/** La lista: primero a quién le toca contestar a la oficina, y quien más espera, en grande. */
export function ChatList({ threads, chosen, query, onChoose }: ChatListProps) {
  const [kind, setKind] = useState<(typeof kinds)[number][0]>('all');
  const [unread, setUnread] = useState(false);
  const [folded, setFolded] = useState<readonly string[]>([]);
  const wanted = query.trim().toLowerCase();
  const shown = threads.filter(
    (thread) =>
      (kind === 'all' || thread.kind === kind) &&
      (!unread || thread.unread) &&
      `${thread.name} ${thread.patient ?? ''} ${thread.messages.at(-1)?.text ?? ''}`
        .toLowerCase()
        .includes(wanted),
  );
  const waiting = threads.filter(({ wait }) => wait).length;

  return (
    <section className="chat-list" aria-label="Chat list">
      <div className="chat-list__kinds" role="group" aria-label="Which chats">
        {kinds.map(([key, label]) => (
          <button
            key={key}
            type="button"
            aria-pressed={kind === key}
            onClick={() => {
              setKind(key);
            }}
          >
            {label}
          </button>
        ))}
        <button
          type="button"
          aria-label="Only unread"
          title="Only unread"
          aria-pressed={unread}
          onClick={() => {
            setUnread(!unread);
          }}
        >
          <Icon name="filter" />
        </button>
      </div>
      <div className="chat-list__scroll">
        {turns.map(([turn, label]) => {
          const list = shown.filter((thread) => thread.turn === turn);
          if (list.length === 0) return null;
          const open = !folded.includes(turn);
          return (
            <section key={turn} aria-label={label}>
              <h4>
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => {
                    setFolded(
                      open ? [...folded, turn] : folded.filter((other) => other !== turn),
                    );
                  }}
                >
                  {turn === 'ai' && <Orb />}
                  {label} <span>{list.length}</span>
                  <Icon name="next" />
                </button>
                {turn === 'office' && list.length > 1 && (
                  <small>longest wait first</small>
                )}
              </h4>
              {open && (
                <ul>
                  {list.map((thread, index) => (
                    <li key={thread.name}>
                      <ChatRow
                        thread={thread}
                        first={turn === 'office' && index === 0}
                        chosen={thread.name === chosen}
                        onChoose={() => {
                          onChoose(thread.name);
                        }}
                      />
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
        {shown.length === 0 && <p>No chats here. Try another name or filter.</p>}
      </div>
      <p className="chat-list__foot">
        <Icon name="clock" /> {waiting} waiting for you
      </p>
    </section>
  );
}
