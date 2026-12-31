import { useRef } from 'react';
import { OpsSuite } from '@/features/ops/OpsSuite';
import type { OpsView } from '@/features/ops/OpsWindow';
import { PhoneFrame } from '@/features/phone/PhoneFrame';
import { useZoom } from '@/hooks/useZoom';

/** Operations en el teléfono: la misma ventana, a su ancho. */
export function OpsPhone({ initial }: { initial: OpsView }) {
  const ref = useRef<HTMLDivElement>(null);
  useZoom(ref, 372);
  return (
    <PhoneFrame label="Scripta Operations on the phone">
      <div ref={ref} className="ops-phone">
        <OpsSuite initial={initial} fluid />
      </div>
    </PhoneFrame>
  );
}
