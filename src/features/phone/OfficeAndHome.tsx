import { useEffect, useState } from 'react';
import { EmrWindow } from '@/features/emr/EmrWindow';
import { SigningPhone } from '@/features/phone/SigningPhone';

/** Tiempo para ver la agenda antes de que llegue la firma */
const WAIT = 3400;

/** La portada: el paciente firma en casa y la visita queda completada en la cuenta de la terapeuta. */
export function OfficeAndHome() {
  const [signed, setSigned] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSigned(true);
    }, WAIT);
    return () => {
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="office-home">
      <EmrWindow signed={signed} mini />
      <SigningPhone
        signed={signed}
        onSign={() => {
          setSigned(!signed);
        }}
      />
    </div>
  );
}
