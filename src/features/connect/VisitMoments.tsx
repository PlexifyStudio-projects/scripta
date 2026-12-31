import type { CSSProperties, ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import { Glyph } from '@/components/ui/Glyph/Glyph';
import type { PageKey } from '@/config/pages';
import type { PhoneMoment } from '@/features/phone/TherapistPhone';
import { TherapistPhone } from '@/features/phone/TherapistPhone';
import { SAMPLE_SIGNATURE } from '@/features/sign/sampleSignature';
import { useInView } from '@/hooks/useInView';

interface Moment {
  shows: PhoneMoment;
  glyph: PageKey;
  title: string;
  text: string;
  detail: ReactNode;
}

const moments: readonly Moment[] = [
  {
    shows: 'dictate',
    glyph: 'dictation',
    title: 'Pablo says it',
    text: '“She walked 150 feet today”',
    detail: (
      <span className="moment__voice">
        {[0.4, 0.8, 0.55, 1, 0.7, 0.35, 0.9, 0.6, 0.45, 0.75, 0.3].map((value, index) => (
          <i key={index} style={{ '--v': value, '--n': index } as CSSProperties} />
        ))}
      </span>
    ),
  },
  {
    shows: 'vitals',
    glyph: 'notes',
    title: 'The note fills in',
    text: 'Blood pressure, gait and pain',
    detail: <b className="moment__number">128/76</b>,
  },
  {
    shows: 'sign',
    glyph: 'orders',
    title: 'Rosalind signs',
    text: 'On the same phone, at home',
    detail: (
      <svg className="moment__sign" viewBox="0 0 320 110">
        <path pathLength={1} d={SAMPLE_SIGNATURE} />
      </svg>
    ),
  },
  {
    shows: 'done',
    glyph: 'billing',
    title: 'The office has it',
    text: 'Visit completed at 10:58',
    detail: <b className="moment__number">$80</b>,
  },
];

/** Lo que se ve cada momento de la visita (ms) */
const TURN = 4200;

/**
 * La visita, alrededor del teléfono. Cada ficha es un momento: pasan solas mientras están
 * a la vista y, al tocar una, el teléfono va a él.
 */
export function VisitMoments() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, '-40% 0px');
  const [now, setNow] = useState({ index: 0, count: 0 });
  // Lo que enseña el teléfono: las fichas se encienden con él, lo mueva quien lo mueva.
  const [seen, setSeen] = useState<PhoneMoment>();
  // Quien toca, manda: ya no pasan solas.
  const [touched, setTouched] = useState(false);
  const [moves] = useState(() => document.documentElement.classList.contains('motion'));

  useEffect(() => {
    if (!inView || touched || !moves) return;
    const timer = setTimeout(
      () => {
        setNow(({ index, count }) => ({
          index: (index + (count ? 1 : 0)) % moments.length,
          count: count + 1,
        }));
      },
      TURN - (now.count ? 0 : TURN - 900),
    );
    return () => {
      clearTimeout(timer);
    };
  }, [inView, touched, moves, now]);

  return (
    <div
      ref={ref}
      className="visit-moments"
      onPointerDownCapture={() => {
        setTouched(true);
      }}
    >
      <TherapistPhone
        shows={now.count ? moments[now.index]?.shows : undefined}
        count={now.count}
        onMoment={setSeen}
      />
      {moments.map(({ shows, glyph, title, text, detail }, index) => {
        const lit = seen === shows;
        return (
          <button
            key={title}
            type="button"
            className="moment"
            data-glyph={glyph}
            data-lit={lit}
            aria-pressed={lit}
            style={{ '--i': index } as CSSProperties}
            onClick={() => {
              setTouched(true);
              setNow(({ count }) => ({ index, count: count + 1 }));
            }}
          >
            <Glyph name={glyph} />
            <span className="moment__words">
              <strong>{title}</strong>
              <span>{text}</span>
            </span>
            {/* Al encenderse, su detalle vuelve a ocurrir. */}
            <span
              key={lit ? `on-${String(now.count)}` : 'off'}
              className="moment__detail"
            >
              {detail}
            </span>
          </button>
        );
      })}
    </div>
  );
}
