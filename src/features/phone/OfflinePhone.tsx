import { useState } from 'react';
import { SigningPhone } from '@/features/phone/SigningPhone';

/** Una nota firmada sin señal; el botón simula que la conexión vuelve. */
export function OfflinePhone() {
  const [online, setOnline] = useState(false);
  return (
    <SigningPhone
      signed
      online={online}
      onSign={() => {
        setOnline(!online);
      }}
    />
  );
}
