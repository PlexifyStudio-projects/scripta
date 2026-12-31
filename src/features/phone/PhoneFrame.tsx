import type { ReactNode } from 'react';
import { Icon } from '@/components/ui/Icon/Icon';

interface PhoneFrameProps {
  label: string;
  online?: boolean;
  children: ReactNode;
}

/**
 * Un teléfono. Lo de dentro está dibujado a 390 px de ancho, como en la aplicación, y se
 * reduce entero con él (`app-px` en _phone.scss).
 */
export function PhoneFrame({ label, online = true, children }: PhoneFrameProps) {
  return (
    <div className="phone" role="group" aria-label={label}>
      <div className="phone__screen">
        <div className="phone__status">
          <span>10:10</span>
          <span data-online={online}>
            {!online && 'No signal'}
            <Icon name="signal" />
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}
