import { Icon } from '@/components/ui/Icon/Icon';
import { Face } from '@/features/ops/Face';
import type { Thread } from '@/features/ops/threads';

interface ChatRowProps {
  thread: Thread;
  /** La que más espera va en grande */
  first: boolean;
  chosen: boolean;
  onChoose: () => void;
}

export function ChatRow({ thread, first, chosen, onChoose }: ChatRowProps) {
  const last = thread.messages.at(-1);
  return (
    <button
      type="button"
      className="chat-row"
      data-first={first}
      data-waits={thread.wait !== undefined}
      data-unread={thread.unread !== undefined}
      aria-pressed={chosen}
      onClick={onChoose}
    >
      <Face thread={thread} ai={thread.turn === 'ai'} />
      <span className="chat-row__name">
        <strong translate="no">{thread.name}</strong>
        {thread.discipline && <span>{thread.discipline}</span>}
      </span>
      <time>{thread.wait ?? last?.time.replace(/ [AP]M/, '')}</time>
      <small>
        {last?.side === 'out' && <Icon name="ticks" />}
        {last?.from && `${last.from}: `}
        {last?.text}
      </small>
      {thread.unread && (
        <em aria-label={`${String(thread.unread)} unread`}>{thread.unread}</em>
      )}
      {thread.label && <span className="chat-row__label">{thread.label}</span>}
    </button>
  );
}
