import { useEffect, useMemo, useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon/Icon';
import type { Handoff } from '@/features/ops/handoff';
import { wasAsked } from '@/features/ops/handoff';
import { Orb } from '@/features/ops/Orb';
import type { Reply, ReplyThread } from '@/features/ops/replies';
import { caseReplies, morningReplies, script } from '@/features/ops/replies';
import { PhoneFrame } from '@/features/phone/PhoneFrame';
import { useInView } from '@/hooks/useInView';

/** Los chats en el teléfono: varios terapeutas contestan y ScriptaAI les responde. */
export function RepliesPhone({ handoff }: { handoff: Handoff }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, '-15% 0px');
  const live = wasAsked(handoff);
  const threads = live ? caseReplies : morningReplies;

  return (
    <div ref={ref} className="replies-phone">
      <PhoneFrame label="Therapists answering on the phone">
        <Replies key={String(live)} threads={threads} plays={inView} />
      </PhoneFrame>
    </div>
  );
}

function Bubble({ message: [side, text, time] }: { message: Reply }) {
  return (
    <li data-side={side}>
      <span>{text}</span>
      <time>
        {time}
        {side === 'out' && <Icon name="check" />}
      </time>
    </li>
  );
}

interface RepliesProps {
  threads: readonly ReplyThread[];
  plays: boolean;
}

function Replies({ threads, plays }: RepliesProps) {
  const frames = useMemo(() => script(threads), [threads]);
  const [still] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [at, setAt] = useState(still ? frames.length - 1 : 0);
  // Quien toca una conversación la lee a su ritmo.
  const [chosen, setChosen] = useState<number | null>(null);
  const frame = frames[at];

  useEffect(() => {
    if (!plays || still || chosen !== null || !frame) return;
    const timer = setTimeout(() => {
      setAt((at + 1) % frames.length);
    }, frame.ms);
    return () => {
      clearTimeout(timer);
    };
  }, [plays, still, chosen, frame, at, frames.length]);

  if (!frame) return null;
  const open = chosen ?? frame.thread;
  const thread = open === null || open < 0 ? undefined : threads[open];

  if (!thread)
    return (
      <div className="replies" data-screen="list">
        <p className="replies__title">Chats</p>
        <p className="replies__by">
          <Orb /> Handled by ScriptaAI <span>{threads.length}</span>
        </p>
        <ul>
          {threads.map(({ name, initials, messages }, index) => (
            <li key={name}>
              <button
                type="button"
                onClick={() => {
                  setChosen(index);
                }}
              >
                <span className="replies__face" aria-hidden="true">
                  {initials}
                  <Orb />
                </span>
                <strong>{name}</strong>
                <time>{messages.at(-1)?.[2]}</time>
                <small>{messages.findLast(([side]) => side === 'in')?.[1]}</small>
                <Icon name="check" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    );

  const shown = chosen === null ? thread.messages.slice(0, frame.shown) : thread.messages;
  const banner =
    chosen === null && frame.banner !== undefined ? threads[frame.banner] : undefined;
  return (
    <div className="replies" data-screen="chat">
      <div className="replies__bar">
        <button
          type="button"
          aria-label="All chats"
          onClick={() => {
            setChosen(-1);
          }}
        >
          <Icon name="back" />
        </button>
        <span key={thread.name} className="replies__who">
          <span className="replies__face" aria-hidden="true">
            {thread.initials}
          </span>
          <strong>{thread.name}</strong>
          <small>{thread.about}</small>
        </span>
      </div>
      {banner && (
        <p className="replies__banner">
          <span className="replies__face" aria-hidden="true">
            {banner.initials}
          </span>
          <strong>{banner.name}</strong>
          <small>{banner.messages.find(([side]) => side === 'in')?.[1]}</small>
        </p>
      )}
      <ol key={thread.name}>
        <li className="replies__day">Yesterday</li>
        {thread.earlier.map((message) => (
          <Bubble key={message[1]} message={message} />
        ))}
        <li className="replies__day">Today</li>
        {shown.map((message) => (
          <Bubble key={message[1]} message={message} />
        ))}
        {chosen === null && frame.typing && (
          <li className="replies__typing" data-side="in" aria-label="Writing">
            <span>
              <i />
              <i />
              <i />
            </span>
          </li>
        )}
      </ol>
      <p className="replies__write" aria-hidden="true">
        <Icon name="plus" />
        <span>Write to {thread.name.split(' ')[0]}</span>
        <Icon name="bolt" />
        <Icon name="send" />
      </p>
      <small className="replies__note">
        ScriptaAI answers here. If you write, it waits.
      </small>
    </div>
  );
}
