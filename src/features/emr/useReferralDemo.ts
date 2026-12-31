import type { RefObject } from 'react';
import { useEffect, useState } from 'react';
import type { Reading } from '@/features/emr/ReferralView';
import { useInView } from '@/hooks/useInView';

export interface Mouse {
  x: number;
  y: number;
  down: boolean;
  /** El documento que lleva agarrado */
  file?: string | undefined;
}
interface Move {
  /** Lo que se espera antes de hacerlo */
  after: number;
  /** A dónde va el ratón, y con qué */
  to?: string;
  file?: string;
  press?: boolean;
  act?: () => void;
}
interface DemoActions {
  attach: (name: Reading) => void;
  read: (name: Reading) => void;
  show: (selector: string) => void;
  create: () => void;
}

const FILES = { facesheet: 'facesheet.pdf', history: 'medical-history.pdf' } as const;
const button = (name: Reading) => `[data-doc='${name}'] button`;
const zone = (name: Reading) => `[data-doc='${name}'] .referral__file`;

/**
 * El alta se hace sola la primera vez que se ve: un ratón trae los documentos, pulsa y la IA
 * rellena. En cuanto alguien toca algo, se para y le deja a él. Pasar el dedo para seguir
 * bajando no cuenta.
 */
export function useReferralDemo(
  ref: RefObject<HTMLElement | null>,
  plays: boolean,
  /** Lo que se tarda en recorrer lo que ha rellenado cada documento (ms) */
  tour: number,
  { attach, read, show, create }: DemoActions,
) {
  const [step, setStep] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [mouse, setMouse] = useState<Mouse>();
  const seen = useInView(ref, '-30% 0px');
  const running = plays && seen && !stopped;

  useEffect(() => {
    if (!running) return;
    const bring = (name: Reading, wait: number): readonly Move[] => [
      { after: wait, to: '.referral__box', file: FILES[name] },
      { after: 120, to: zone(name), file: FILES[name] },
      {
        after: 950,
        act: () => {
          attach(name);
        },
      },
      { after: 380, to: button(name) },
      { after: 760, press: true },
      {
        after: 180,
        act: () => {
          read(name);
        },
      },
    ];
    const moves: readonly Move[] = [
      ...bring('facesheet', 500),
      {
        after: 4600 + tour,
        act: () => {
          show('.referral');
        },
      },
      ...bring('history', 700),
      {
        after: 4200 + tour,
        act: () => {
          show('.referral__therapy');
        },
      },
      { after: 2600, to: '.referral__create' },
      { after: 900, press: true },
      { after: 260, act: create },
    ];
    const move = moves[step];
    if (!move) return;
    const timer = setTimeout(() => {
      const root = ref.current;
      if (!root) return;
      const target = move.to ? root.querySelector(move.to) : undefined;
      if (target) {
        const [frame, box] = [
          root.getBoundingClientRect(),
          target.getBoundingClientRect(),
        ];
        // La ventana está reducida: se vuelve a su medida.
        const scale = frame.width / root.offsetWidth || 1;
        const corner = move.to === '.referral__box';
        setMouse({
          x: (box.left - frame.left + box.width * (corner ? 0.93 : 0.62)) / scale,
          y: (box.top - frame.top + box.height * (corner ? 1.05 : 0.6)) / scale,
          down: false,
          file: move.file,
        });
      } else if (move.press) setMouse((now) => now && { ...now, down: true });
      else setMouse((now) => now && { ...now, down: false, file: undefined });
      move.act?.();
      setStep(step + 1);
    }, move.after);
    return () => {
      clearTimeout(timer);
    };
  }, [running, step, ref, attach, read, show, create, tour]);

  // Quien toca, sigue él. El demo no lanza estos eventos.
  useEffect(() => {
    const root = ref.current;
    if (!root || !plays) return;
    const stop = () => {
      setStopped(true);
      setMouse(undefined);
    };
    const kinds = ['click', 'keydown'] as const;
    for (const kind of kinds) root.addEventListener(kind, stop);
    return () => {
      for (const kind of kinds) root.removeEventListener(kind, stop);
    };
  }, [ref, plays]);
  return { mouse: running ? mouse : undefined, waiting: plays && !stopped };
}
