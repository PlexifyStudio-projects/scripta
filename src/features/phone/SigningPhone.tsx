import { NoteScreen } from '@/features/phone/NoteScreen';
import { PhoneFrame } from '@/features/phone/PhoneFrame';

interface SigningPhoneProps {
  signed: boolean;
  online?: boolean;
  onSign: () => void;
}

/** El teléfono de la terapeuta al terminar la visita. */
export function SigningPhone({ signed, online = true, onSign }: SigningPhoneProps) {
  return (
    <PhoneFrame label="The therapist’s phone" online={online}>
      <NoteScreen section="signature" signed={signed} online={online} onSign={onSign} />
    </PhoneFrame>
  );
}
