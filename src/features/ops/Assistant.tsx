import type { Handoff } from '@/features/ops/handoff';
import { Orb } from '@/features/ops/Orb';

const text: Record<Handoff, readonly [title: string, detail: string]> = {
  proposed: [
    'Leon is sick. Cora Montclair needs a PTA today',
    'Kira is 2 miles away and Hilda 4. Can I ask them?',
  ],
  sending: ['About to go out', '“Hi Kira, can you see Cora in Pomona today at 2?”'],
  asked: ['Kira and Hilda have the message', 'I’ll write down the first yes.'],
  accepted: ['Kira said yes', 'The sheet is up to date, and Hilda knows it’s covered.'],
  dismissed: ['Nothing was sent', 'The case stays open until you decide.'],
};

interface AssistantProps {
  handoff: Handoff;
  onChange: (next: Handoff) => void;
  onOpenChat: () => void;
}

/** La tarjeta de ScriptaAI. Nada sale sin que alguien lo apruebe. */
export function Assistant({ handoff, onChange, onOpenChat }: AssistantProps) {
  const [title, detail] = text[handoff];
  const option = (label: string, action: () => void) => (
    <button key={label} type="button" onClick={action}>
      {label}
    </button>
  );
  const go = (next: Handoff) => () => {
    onChange(next);
  };

  return (
    <div className="assistant" data-handoff={handoff}>
      <span className="assistant__orb">
        <Orb />
        {handoff === 'sending' && (
          <svg className="assistant__ring" viewBox="0 0 40 40" aria-hidden="true">
            <circle cx="20" cy="20" r="18" pathLength={1} />
          </svg>
        )}
      </span>
      <div role="status">
        <strong>{title}</strong>
        <p>{detail}</p>
      </div>
      <div className="assistant__actions">
        {handoff === 'proposed' && [
          option('Ask them', go('sending')),
          option('Not now', go('dismissed')),
        ]}
        {handoff === 'sending' && [
          option('Send now', go('asked')),
          option('Cancel', go('dismissed')),
        ]}
        {(handoff === 'asked' || handoff === 'accepted') &&
          option('Open the chat', onOpenChat)}
        {(handoff === 'accepted' || handoff === 'dismissed') &&
          option('Start again', go('proposed'))}
      </div>
    </div>
  );
}
