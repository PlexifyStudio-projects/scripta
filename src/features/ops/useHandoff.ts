import { useEffect, useState } from 'react';
import type { Handoff } from '@/features/ops/handoff';
import { waits } from '@/features/ops/handoff';

/** El paso en el que está el caso. Los que tienen espera avanzan solos. */
export function useHandoff() {
  const [handoff, setHandoff] = useState<Handoff>('proposed');

  useEffect(() => {
    const wait = waits[handoff];
    if (!wait) return;
    const timer = setTimeout(() => {
      setHandoff(wait.next);
    }, wait.ms);
    return () => {
      clearTimeout(timer);
    };
  }, [handoff]);

  return [handoff, setHandoff] as const;
}
