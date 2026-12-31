import { useRef, useState } from 'react';
import { OpsSuite } from '@/features/ops/OpsSuite';
import { RepliesPhone } from '@/features/ops/RepliesPhone';
import { useHandoff } from '@/features/ops/useHandoff';
import { useInView } from '@/hooks/useInView';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useScrollStory } from '@/hooks/useScrollStory';

/**
 * La oficina: se llega viendo el Home y, nada más encajar, se abre ScriptaAI. A la vez sale a
 * su lado el teléfono en el que contestan los terapeutas.
 */
export function OfficeStory() {
  const ref = useRef<HTMLDivElement>(null);
  const wide = useMediaQuery('(width >= 64rem)');
  const [moves] = useState(() => document.documentElement.classList.contains('motion'));
  const flow = useHandoff();
  const step = useScrollStory(ref, 1);
  const near = useInView(ref, '180% 0px');
  const told = moves && wide;

  return (
    <div
      ref={ref}
      className="office"
      data-told={told}
      data-step={!told || step === 0 ? 'open' : 'home'}
    >
      <div className="office__stage">
        <OpsSuite
          initial={told && step < 0 ? 'home' : 'ai'}
          talks={!told || step === 0}
          warm={near}
          flow={flow}
        />
        <RepliesPhone handoff={flow[0]} />
      </div>
    </div>
  );
}
