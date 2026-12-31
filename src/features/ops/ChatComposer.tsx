import { useState } from 'react';
import { Icon } from '@/components/ui/Icon/Icon';

const saved = [
  ['Address', 'I sent the address to your calendar.'],
  ['Thanks', 'Thank you! I’ll tell the family.'],
  ['One moment', 'Let me check and I’ll write you right back.'],
] as const;

interface ChatComposerProps {
  to: string;
  /** ScriptaAI contesta aquí */
  ai: boolean;
  /** La oficina ha tomado la conversación */
  taken: boolean;
  onSend: (text: string) => void;
}

/** Donde se escribe: respuestas guardadas y desde qué línea sale. */
export function ChatComposer({ to, ai, taken, onSend }: ChatComposerProps) {
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);
  return (
    <form
      className="composer"
      onSubmit={(event) => {
        event.preventDefault();
        const text = draft.trim();
        if (!text) return;
        onSend(text);
        setDraft('');
      }}
    >
      {open && (
        <ul className="composer__saved" aria-label="Saved replies">
          {saved.map(([name, text]) => (
            <li key={name}>
              <button
                type="button"
                onClick={() => {
                  setDraft(text);
                  setOpen(false);
                }}
              >
                <strong>{name}</strong>
                <small>{text}</small>
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="composer__box">
        <input
          type="text"
          aria-label={`Write to ${to}`}
          placeholder={`Write to ${to}`}
          autoComplete="off"
          maxLength={160}
          value={draft}
          onChange={(event) => {
            setDraft(event.target.value);
          }}
        />
        <button
          type="button"
          aria-label="Saved replies"
          title="Saved replies"
          aria-expanded={open}
          onClick={() => {
            setOpen(!open);
          }}
        >
          <Icon name="bolt" />
        </button>
        <button type="submit" aria-label="Send" disabled={!draft.trim()}>
          <Icon name="send" />
        </button>
      </div>
      <p>
        <span>Sent from the office line.</span>{' '}
        {ai && <span>ScriptaAI answers here. If you write, it waits.</span>}
        {taken && <span>You’re writing. ScriptaAI stays out of this chat.</span>}
      </p>
    </form>
  );
}
