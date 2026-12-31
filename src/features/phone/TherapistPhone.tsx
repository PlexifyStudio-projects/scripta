import { useEffect, useState } from 'react';
import { HomeScreen } from '@/features/phone/HomeScreen';
import type { Dictation, NoteSection } from '@/features/phone/NoteScreen';
import { NoteScreen } from '@/features/phone/NoteScreen';
import { PhoneFrame } from '@/features/phone/PhoneFrame';

/** Lo que dura el dictado de muestra */
const DICTATION = 2400;

/** Lo que tarda el paciente en firmar cuando la visita se cuenta sola */
const SIGNING = 900;

/** Un momento de la visita al que se puede llevar el teléfono */
export type PhoneMoment = 'dictate' | 'vitals' | 'sign' | 'done';

interface TherapistPhoneProps {
  shows?: PhoneMoment | undefined;
  /** Cambia cada vez que se pide un momento, aunque sea el mismo */
  count?: number;
  /** Avisa del momento en el que está, lo toque quien lo toque */
  onMoment?: (moment: PhoneMoment | undefined) => void;
}

/** La aplicación de la terapeuta, para tocarla: del inicio a la nota firmada. */
export function TherapistPhone({ shows, count = 0, onMoment }: TherapistPhoneProps) {
  const [section, setSection] = useState<NoteSection | null>(null);
  const [dictation, setDictation] = useState<Dictation>('idle');
  const [signed, setSigned] = useState(false);

  const [asked, setAsked] = useState(count);
  if (asked !== count) {
    setAsked(count);
    setSection(shows === 'done' ? null : shows === 'sign' ? 'signature' : 'vitals');
    setDictation(shows === 'dictate' ? 'recording' : 'ready');
    setSigned(shows === 'done');
  }
  useEffect(() => {
    if (shows !== 'sign') return;
    const timer = setTimeout(() => {
      setSigned(true);
    }, SIGNING);
    return () => {
      clearTimeout(timer);
    };
  }, [shows, count]);

  useEffect(() => {
    if (dictation !== 'recording') return;
    const timer = setTimeout(() => {
      setDictation('ready');
    }, DICTATION);
    return () => {
      clearTimeout(timer);
    };
  }, [dictation]);

  const moment: PhoneMoment | undefined =
    section === 'signature'
      ? 'sign'
      : section
        ? dictation === 'recording'
          ? 'dictate'
          : 'vitals'
        : signed
          ? 'done'
          : undefined;
  useEffect(() => {
    onMoment?.(moment);
  }, [moment, onMoment]);

  return (
    <PhoneFrame label="The therapist’s app. Sample patient, tap anything">
      {section ? (
        <NoteScreen
          section={section}
          dictation={dictation}
          signed={signed}
          onRecord={() => {
            setDictation('recording');
          }}
          onSection={setSection}
          onSign={() => {
            setSigned(!signed);
          }}
          onClose={() => {
            setSection(null);
          }}
        />
      ) : (
        <HomeScreen
          done={signed}
          onNote={() => {
            setSection('vitals');
          }}
          onSign={() => {
            setDictation('ready');
            setSection('signature');
          }}
        />
      )}
    </PhoneFrame>
  );
}
