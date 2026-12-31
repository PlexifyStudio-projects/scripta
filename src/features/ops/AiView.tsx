import { useEffect, useState } from 'react';
import { Icon } from '@/components/ui/Icon/Icon';
import type { Answer } from '@/features/ops/answers';
import { answers, cover, findAnswer } from '@/features/ops/answers';
import type { Mood } from '@/features/ops/cloud/cloud';
import { CloudView } from '@/features/ops/cloud/CloudView';
import type { Handoff } from '@/features/ops/handoff';
import type { OpsView } from '@/features/ops/OpsWindow';

/** Lo que tarda en contestar la muestra */
const THINKING = 1300;
const SPEAKING = 2200;
/** Lo que tarda en escribirse cada letra de la pregunta que se hace sola */
const TYPING = 55;

interface Talk {
  asked: string;
  answer: Answer | undefined;
  phase: 'think' | 'speak' | 'rest';
}

const permission: Record<Handoff, readonly [say: string, mood: Mood]> = {
  proposed: ['Can I ask both of them?', 'ask'],
  sending: ['Going out in 5 seconds: “Can you see Cora in Pomona today at 2?”', 'ask'],
  asked: ['Kira and Hilda have the message. I’ll write down the first yes.', 'think'],
  accepted: ['Kira said yes. The sheet is up to date, and Hilda knows.', 'done'],
  dismissed: ['Nothing was sent. The case stays open.', 'rest'],
};

interface AiViewProps {
  active: boolean;
  handoff: Handoff;
  onHandoff: (next: Handoff) => void;
  onOpen: (view: OpsView) => void;
  onClose: () => void;
  /** Empieza la conversación sola, si nadie ha preguntado antes */
  starts: boolean;
}

/** ScriptaAI a pantalla completa, como en la aplicación. Se le pregunta tocando o escribiendo. */
export function AiView({
  active,
  handoff,
  onHandoff,
  onOpen,
  onClose,
  starts,
}: AiViewProps) {
  const [draft, setDraft] = useState('');
  const [talk, setTalk] = useState<Talk | null>(null);
  const [touched, setTouched] = useState(false);

  const ask = (text: string) => {
    const asked = text.trim();
    if (!asked) return;
    setTalk({ asked, answer: findAnswer(asked), phase: 'think' });
    setDraft('');
  };

  // La primera pregunta se escribe sola, letra a letra.
  const writing = starts && active && !touched && !talk;
  useEffect(() => {
    if (!writing) return;
    const timer = setTimeout(
      () => {
        if (draft.length < cover.ask.length)
          setDraft(cover.ask.slice(0, draft.length + 1));
        else ask(cover.ask);
      },
      draft.length === 0 ? 900 : draft.length < cover.ask.length ? TYPING : 500,
    );
    return () => {
      clearTimeout(timer);
    };
  }, [writing, draft]);

  useEffect(() => {
    if (!talk || talk.phase === 'rest') return;
    const timer = setTimeout(
      () => {
        setTalk({ ...talk, phase: talk.phase === 'think' ? 'speak' : 'rest' });
      },
      talk.phase === 'think' ? THINKING : SPEAKING,
    );
    return () => {
      clearTimeout(timer);
    };
  }, [talk]);

  const answer = talk && talk.phase !== 'think' ? talk.answer : undefined;
  const asking = answer?.asks === true;
  const mood: Mood = !talk
    ? 'rest'
    : talk.phase === 'think'
      ? 'think'
      : asking
        ? permission[handoff][1]
        : talk.phase === 'speak'
          ? 'speak'
          : 'rest';
  const step = (label: string, next: Handoff) => (
    <button
      key={label}
      type="button"
      onClick={() => {
        setTouched(true);
        onHandoff(next);
      }}
    >
      {label}
    </button>
  );
  const link = ([label, view]: readonly [string, OpsView]) => (
    <button
      key={label}
      type="button"
      onClick={() => {
        onOpen(view);
      }}
    >
      {label}
      <Icon name="next" />
    </button>
  );

  return (
    <div className="ai-view" data-talking={talk !== null} data-mood={mood}>
      <CloudView mood={mood} active={active} />
      <p className="ai-view__bar">
        <strong translate="no">ScriptaAI</strong>
        <button
          type="button"
          aria-label="Chats"
          onClick={() => {
            onOpen('messages');
          }}
        >
          <Icon name="message" />
        </button>
        <button type="button" aria-label="Close ScriptaAI" onClick={onClose}>
          <Icon name="close" />
        </button>
      </p>
      <div className="ai-view__space" />
      <div className="ai-view__talk" role="status">
        {!talk && (
          <p className="ai-view__hello">
            Good morning, <span translate="no">Renata</span>
            <small>How can I help?</small>
          </p>
        )}
        {talk && <p className="ai-view__asked">{talk.asked}</p>}
        {talk?.phase === 'think' && (
          <p className="ai-view__wait">Looking at the sheet, the map and the chats</p>
        )}
        {talk && talk.phase !== 'think' && !answer && (
          <p className="ai-view__say">
            This is a sample day. Ask me about referrals, open cases, cover or chats.
          </p>
        )}
        {answer && (
          <>
            <p key={answer.say} className="ai-view__say">
              {answer.say}
            </p>
            <ul>
              {answer.lines.map(([name, detail]) => (
                <li key={name}>
                  <strong translate="no">{name}</strong>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
            {asking ? (
              <div className="ai-view__permit" data-handoff={handoff}>
                <p>{permission[handoff][0]}</p>
                <div>
                  {handoff === 'proposed' && [
                    step('Ask them', 'sending'),
                    step('Not now', 'dismissed'),
                  ]}
                  {handoff === 'sending' && [
                    step('Send now', 'asked'),
                    step('Cancel', 'dismissed'),
                  ]}
                  {(handoff === 'asked' || handoff === 'accepted') &&
                    link(['Open the chat', 'messages'])}
                  {(handoff === 'accepted' || handoff === 'dismissed') &&
                    step('Start again', 'proposed')}
                </div>
              </div>
            ) : (
              <div className="ai-view__open">{link(answer.open)}</div>
            )}
          </>
        )}
      </div>
      <ul className="ai-view__asks" aria-label="Ask ScriptaAI">
        {answers.map((option) => (
          <li key={option.ask}>
            <button
              type="button"
              onClick={() => {
                setTouched(true);
                ask(option.ask);
              }}
            >
              {option.ask}
              <Icon name="next" />
            </button>
          </li>
        ))}
      </ul>
      <form
        className="ai-view__write"
        onSubmit={(event) => {
          event.preventDefault();
          setTouched(true);
          ask(draft);
        }}
      >
        <input
          aria-label="Ask ScriptaAI something"
          placeholder="Ask or request something"
          autoComplete="off"
          maxLength={120}
          value={draft}
          onFocus={() => {
            setTouched(true);
          }}
          onChange={(event) => {
            setDraft(event.target.value);
          }}
        />
        <button type="submit" aria-label="Ask" disabled={!draft.trim()}>
          <Icon name="send" />
        </button>
      </form>
      <small className="ai-view__note">
        ScriptaAI proposes. Nothing goes to a therapist until you say yes.
      </small>
    </div>
  );
}
