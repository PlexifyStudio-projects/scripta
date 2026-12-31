import { useState } from 'react';
import { NoteScreen } from '@/features/phone/NoteScreen';
import { PhoneFrame } from '@/features/phone/PhoneFrame';
import { SigningPhone } from '@/features/phone/SigningPhone';
import { TodayPhone } from '@/features/phone/TodayPhone';

/** Una visita en tres teléfonos: la agenda, la nota y la firma, también sin señal. */
export function HomeVisit() {
  const [online, setOnline] = useState(false);

  return (
    <div className="home-visit">
      <figure>
        <TodayPhone />
        <figcaption>
          <strong>Before the visit</strong>
          The day’s patients are already on the phone.
        </figcaption>
      </figure>
      <figure>
        <PhoneFrame label="A note on the phone" online={false}>
          <NoteScreen section="vitals" />
        </PhoneFrame>
        <figcaption>
          <strong>During the visit</strong>
          Say it out loud and check the draft.
        </figcaption>
      </figure>
      <figure>
        <SigningPhone
          signed
          online={online}
          onSign={() => {
            setOnline(!online);
          }}
        />
        <figcaption>
          <strong>At the door</strong>
          <label className="switch">
            <input
              type="checkbox"
              role="switch"
              checked={online}
              onChange={() => {
                setOnline(!online);
              }}
            />
            {online ? 'Signal is back. The note is in.' : 'Turn the signal back on'}
          </label>
        </figcaption>
      </figure>
    </div>
  );
}
