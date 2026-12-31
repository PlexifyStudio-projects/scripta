import type { CSSProperties, Ref } from 'react';
import { useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react';
import type { IconName } from '@/components/ui/Icon/Icon';
import { Icon } from '@/components/ui/Icon/Icon';
import { Accounting } from '@/features/laptop/Accounting';
import { ENTER } from '@/features/laptop/geometry';
import type { LaptopHandle } from '@/features/laptop/LaptopView';
import { LaptopView } from '@/features/laptop/LaptopView';

/** Lo que hace cada Enter */
const actions = ['Rosalind signs', 'Open the invoice', 'Send it to the agency'];
const DONE = actions.length;
/** Lo que espera entre un paso y el siguiente si nadie toca nada */
const PACE = 2300;

/** Lo que cambia para cada uno. Se encienden con su paso */
const notes: readonly (readonly [IconName, string, string, string])[] = [
  [
    'check',
    '+$55',
    'Pablo sees it right away',
    'The visit is already in the pay for this period. Nothing to report.',
  ],
  [
    'invoice',
    '+$80',
    'The agency’s invoice writes itself',
    'Patient, date, service and rate, straight from the visit.',
  ],
  [
    'send',
    '$1,920',
    'Sent before lunch',
    'You review it and press once. Harbor Home Health has it in its email.',
  ],
];

export interface PaperworkHandle {
  /** Abre la tapa: 0 cerrada, 1 abierta */
  open: (lid: number) => void;
}

/**
 * Lo que deja hecho una visita, en el portátil de la oficina: con cada Enter, la nómina, la
 * factura y su envío. Al lado, lo que eso cambia para cada uno.
 * Al abrirse empieza solo; en cuanto alguien toca, sigue a su ritmo.
 */
export function Paperwork({ ref }: { ref?: Ref<PaperworkHandle> }) {
  const [moves] = useState(() => document.documentElement.classList.contains('motion'));
  const laptop = useRef<LaptopHandle>(null);
  const [step, setStep] = useState(moves ? 0 : DONE);
  const [plays, setPlays] = useState(false);
  const opened = useRef(false);

  useImperativeHandle(ref, () => ({
    open(lid) {
      laptop.current?.open(lid);
      if (lid < 0.98 || opened.current) return;
      opened.current = true;
      setPlays(true);
    },
  }));

  const enter = useCallback(() => {
    laptop.current?.press(ENTER);
    setStep((now) => (now === DONE ? 0 : now + 1));
  }, []);
  useEffect(() => {
    if (!plays || step === DONE) return;
    const timer = setTimeout(enter, step ? PACE : 700);
    return () => {
      clearTimeout(timer);
    };
  }, [plays, step, enter]);
  const byHand = () => {
    setPlays(false);
    enter();
  };

  return (
    <>
      <LaptopView
        ref={laptop}
        start={moves ? 0 : 1}
        onKey={(key) => {
          if (key === ENTER) byHand();
          else laptop.current?.press(key);
        }}
      >
        <div className="paperwork" role="group" aria-label="What one visit leaves done">
          <Accounting step={step} />
          <button type="button" onClick={byHand}>
            {actions[step] ?? 'See it again'}
            <kbd>Enter ↵</kbd>
          </button>
        </div>
      </LaptopView>
      <ul className="laptop-notes">
        {notes.map(([icon, amount, title, text], index) => (
          <li
            key={title}
            data-on={step > index}
            style={{ '--i': index } as CSSProperties}
          >
            <Icon name={icon} />
            <b>{amount}</b>
            <strong>{title}</strong>
            <span>{text}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
