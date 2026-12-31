import { Fragment } from 'react';
import { Icon } from '@/components/ui/Icon/Icon';
import { Orb } from '@/features/ops/Orb';
import type { Message } from '@/features/ops/threads';

/** ¿Habla otra persona, u otro día? */
const breaks = (a: Message | undefined, b: Message | undefined) =>
  !a || !b || Boolean(b.day) || a.side !== b.side || a.ai !== b.ai || a.from !== b.from;

/** Los globos: seguidos cuando habla la misma persona, con su nombre y su hora una vez. */
export function ChatBubbles({ messages }: { messages: readonly Message[] }) {
  return messages.map((message, index) => {
    const first = breaks(messages[index - 1], message);
    const last = breaks(message, messages[index + 1]);
    const { side, text, time, ai, from, reaction, day } = message;
    return (
      <Fragment key={index}>
        {day && <li className="chat__day">{day}</li>}
        <li
          className="bubble"
          data-side={side}
          data-ai={ai}
          data-first={first}
          data-last={last}
        >
          {first && ai && (
            <span className="bubble__by">
              <Orb /> <b translate="no">ScriptaAI</b> on the office line
            </span>
          )}
          {first && from && (
            <span className="bubble__by">
              <b translate="no">{from}</b>
            </span>
          )}
          <p>{text}</p>
          {reaction && <span className="bubble__reaction">{reaction}</span>}
          {last && (
            <small>
              {time}
              {side === 'out' && <Icon name="ticks" />}
            </small>
          )}
        </li>
      </Fragment>
    );
  });
}
