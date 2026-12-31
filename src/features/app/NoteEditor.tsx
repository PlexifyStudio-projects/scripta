import { useId, useState } from 'react';
import type { Answers } from '@/features/app/tinetti';
import { balanceItems, scoreTest } from '@/features/app/tinetti';
import { classNames } from '@/utils/classNames';

const steps = [
  'Subjective',
  'Vital signs',
  'Pain',
  'Tinetti',
  'Plan',
  'Signature',
] as const;
type Step = (typeof steps)[number];

const drafted: Partial<Record<Step, readonly (readonly [string, string])[]>> = {
  Subjective: [
    [
      'Patient reports',
      'Slept well. Walked to the kitchen twice yesterday with the walker.',
    ],
    ['Caregiver', 'Daughter is home in the afternoons and helps with bathing.'],
  ],
  'Vital signs': [
    ['Blood pressure', '128 / 76'],
    ['Heart rate', '72 bpm'],
    ['Oxygen saturation', '97%'],
  ],
  Pain: [
    ['Location', 'Left knee'],
    ['Level at rest', '2 out of 10'],
    ['Level with activity', '4 out of 10'],
  ],
  Plan: [
    ['Next visit', 'Start stair training on the two front steps.'],
    ['Home exercises', 'Sit to stand, 10 repetitions, twice a day.'],
  ],
};

/** El editor de notas de la aplicación, para probarlo. Nada se guarda ni se envía. */
export function NoteEditor() {
  const prefix = useId();
  const [step, setStep] = useState<Step>('Tinetti');
  const [answers, setAnswers] = useState<Answers>({ sitting: 1 });
  const [signed, setSigned] = useState(false);
  const { score, max, answered } = scoreTest(balanceItems, answers);
  const complete = answered === balanceItems.length;
  const index = steps.indexOf(step);

  const move = (offset: number) => {
    const next = steps[index + offset];
    if (next) setStep(next);
  };

  return (
    <div className="note-editor" role="group" aria-label="Sample visit note you can try">
      <div className="note-editor__header">
        <strong>PT initial evaluation</strong>
        <span>Alvarado, Rosalind</span>
        <span>Dec 10, 2026</span>
      </div>
      <div className="note-editor__steps" role="group" aria-label="Note sections">
        {steps.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === step}
            className={classNames(
              'note-editor__step',
              (name in drafted || (name === 'Tinetti' && complete)) &&
                'note-editor__step--done',
              name === 'Signature' && 'note-editor__step--signature',
            )}
            onClick={() => {
              setStep(name);
            }}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="note-editor__body">
        {step === 'Tinetti' && (
          <>
            <div className="note-editor__items">
              {balanceItems.map(({ id, label, options }) => (
                <fieldset key={id}>
                  <legend>{label}</legend>
                  {options.map((option, value) => (
                    <label key={option} className="note-editor__option">
                      <input
                        type="radio"
                        name={`${prefix}-${id}`}
                        checked={answers[id] === value}
                        onChange={() => {
                          setAnswers({ ...answers, [id]: value });
                        }}
                      />
                      {value} - {option}
                    </label>
                  ))}
                </fieldset>
              ))}
            </div>
            <p className="note-editor__score" aria-live="polite">
              <span>
                {complete
                  ? 'Balance items scored'
                  : `${String(balanceItems.length - answered)} left to answer`}
              </span>
              <strong>
                {score} / {max}
              </strong>
            </p>
          </>
        )}
        {drafted[step] && (
          <>
            <p className="note-editor__ai">
              Filled in from your dictation. Read it before you sign.
            </p>
            <dl className="note-editor__fields">
              {drafted[step].map(([name, value]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </>
        )}
        {step === 'Signature' && (
          <div className="note-editor__sign">
            <p>Patient signature</p>
            <button
              type="button"
              className="note-editor__pad"
              aria-pressed={signed}
              onClick={() => {
                setSigned(!signed);
              }}
            >
              {signed ? (
                <svg viewBox="0 0 320 90" role="img" aria-label="Signed">
                  <path
                    pathLength={1}
                    d="M18 62c14-44 34-52 34-32S30 74 40 66s18-30 26-28-6 26 4 24 14-26 22-24-4 24 6 24 18-46 30-46-14 48-4 48 16-22 26-24-2 24 8 22 14-20 24-20 0 20 12 18 22-14 34-14 24 6 44-2"
                  />
                </svg>
              ) : (
                'Tap to sign as the patient'
              )}
            </button>
          </div>
        )}
      </div>

      <div className="note-editor__footer">
        <button
          type="button"
          disabled={index === 0}
          onClick={() => {
            move(-1);
          }}
        >
          Previous
        </button>
        <span aria-live="polite">
          {complete && signed ? 'Ready to finalize' : 'Sample note. Nothing is saved.'}
        </span>
        <button
          type="button"
          className="note-editor__next"
          disabled={index === steps.length - 1}
          onClick={() => {
            move(1);
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}
