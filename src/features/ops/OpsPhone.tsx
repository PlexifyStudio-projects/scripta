import { OpsSuite } from '@/features/ops/OpsSuite';
import type { OpsView } from '@/features/ops/OpsWindow';
import { PhoneFrame } from '@/features/phone/PhoneFrame';

/** Operations en el teléfono: la misma ventana, a su ancho. */
export function OpsPhone({ initial }: { initial: OpsView }) {
  return (
    <PhoneFrame label="Scripta Operations on the phone">
      <div className="ops-phone">
        <OpsSuite initial={initial} fluid />
      </div>
    </PhoneFrame>
  );
}
