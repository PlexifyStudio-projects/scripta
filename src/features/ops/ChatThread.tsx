import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon/Icon';
import { ChatBubbles } from '@/features/ops/ChatBubbles';
import { ChatComposer } from '@/features/ops/ChatComposer';
import { Face } from '@/features/ops/Face';
import type { Message, Thread } from '@/features/ops/threads';
import { spoken } from '@/features/ops/threads';

const roles = {
  PT: 'Physical therapist',
  PTA: 'PT assistant',
  OT: 'Occupational therapist',
  COTA: 'OT assistant',
  ST: 'Speech therapist',
} as const;
const kinds = {
  therapist: 'Therapist',
  patient: 'Patient',
  agency: 'Agency',
  team: '6 people',
} as const;

interface ChatThreadProps {
  thread: Thread;
  messages: readonly Message[];
  /** Lo escrito, que aún se puede parar */
  held: string | null;
  /** La oficina ha tomado la conversación */
  taken: boolean;
  placed: boolean;
  aside: boolean;
  /** En un teléfono, si se está viendo */
  open: boolean;
  onTake: (taken: boolean) => void;
  onPlace: () => void;
  onAside: () => void;
  onBack: () => void;
  onSend: (text: string) => void;
  onRelease: () => void;
  onStop: () => void;
}

/** La conversación: quién contesta, el caso, los globos y lo que está a punto de salir. */
export function ChatThread({
  thread,
  messages,
  held,
  taken,
  placed,
  aside,
  open,
  onTake,
  onPlace,
  onAside,
  onBack,
  onSend,
  onRelease,
  onStop,
}: ChatThreadProps) {
  const [calling, setCalling] = useState(false);
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    if (list.current) list.current.scrollTop = list.current.scrollHeight;
  }, [messages.length, held, placed, open]);
  const handled = thread.turn === 'ai' && !taken;
  const [first = thread.name] = spoken(thread.name).split(' ');
  const to = thread.kind === 'therapist' ? first : thread.name;

  return (
    <section
      className="chat"
      aria-label={`Chat with ${thread.name}`}
      data-kind={thread.kind}
    >
      <header className="chat__head">
        <button type="button" className="chat__back" aria-label="Back" onClick={onBack}>
          <Icon name="back" />
        </button>
        <Face thread={thread} />
        <div>
          <h4 translate="no">{thread.name}</h4>
          <small>
            {thread.discipline ? roles[thread.discipline] : kinds[thread.kind]}
          </small>
        </div>
        {thread.turn === 'ai' && (
          <div className="chat__who" role="group" aria-label="Who answers">
            <button
              type="button"
              translate="no"
              aria-pressed={!taken}
              onClick={() => {
                onTake(false);
              }}
            >
              ScriptaAI
            </button>
            <button
              type="button"
              aria-pressed={taken}
              onClick={() => {
                onTake(true);
              }}
            >
              Me
            </button>
          </div>
        )}
        <button
          type="button"
          className="chat__tool"
          aria-label="Call"
          aria-pressed={calling}
          onClick={() => {
            setCalling(!calling);
          }}
        >
          <Icon name="phone" />
        </button>
        <button
          type="button"
          className="chat__tool chat__tool--case"
          aria-label="Details"
          aria-pressed={aside}
          onClick={onAside}
        >
          <Icon name="panel" />
        </button>
      </header>
      {calling ? (
        <p className="chat__strip" role="status">
          <Icon name="phone" />
          <span>Calling {thread.name} from the office line</span>
          <button
            type="button"
            onClick={() => {
              setCalling(false);
            }}
          >
            End
          </button>
        </p>
      ) : (
        thread.pinned && (
          <p className="chat__strip">
            <Icon name="pin" />
            <span>{thread.pinned}</span>
          </p>
        )
      )}
      <ol ref={list} className="chat__list">
        <ChatBubbles messages={messages} />
        {thread.agreed && thread.patient && (
          <li className="chat__yes" data-done={placed}>
            <Icon name="check" />
            <span>
              <strong>
                {placed ? `${first} is on the sheet` : `${first} can take the case`}
              </strong>
              <small>
                {spoken(thread.patient)}, {thread.discipline}
              </small>
            </span>
            {!placed && (
              <button type="button" onClick={onPlace}>
                Put in {thread.discipline}
              </button>
            )}
          </li>
        )}
        {held !== null && (
          <li className="bubble bubble--held" data-side="out" data-first data-last>
            <span className="bubble__by">Goes out in 5 seconds</span>
            <p>
              {held}
              <svg aria-hidden="true">
                <rect width="100%" height="100%" rx="19" pathLength="1" />
              </svg>
            </p>
            <span className="bubble__choice">
              <button type="button" onClick={onStop}>
                Do not send
              </button>
              <button type="button" onClick={onRelease}>
                Send now
              </button>
            </span>
          </li>
        )}
      </ol>
      <ChatComposer to={to} ai={handled} taken={taken} onSend={onSend} />
    </section>
  );
}
