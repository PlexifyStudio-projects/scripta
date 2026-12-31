import therapist from '@/assets/media/therapist-at-home.webp';
import exercise from '@/assets/images/home/exercise.webp';
import patientAtHome from '@/assets/images/home/patient-at-home.webp';
import vitalsAtHome from '@/assets/images/home/vitals-at-home.webp';

const shots = [
  {
    src: therapist,
    alt: 'A woman laughs as her therapist holds both her hands to help her up',
    width: 1600,
    height: 1200,
    title: 'Look at her, not at a screen',
    text: 'You talk about the visit after. The note is written from what you say.',
  },
  {
    src: vitalsAtHome,
    alt: 'A clinician reads a blood pressure monitor on a patient’s arm at his kitchen table',
    width: 1600,
    height: 1100,
    title: 'Say the reading out loud',
    text: 'It’s in the note before the cuff comes off.',
  },
  {
    src: exercise,
    alt: 'A therapist steadies a patient’s arm while she lifts a small weight',
    width: 1200,
    height: 1200,
    title: 'Count the reps with her',
    text: 'Not on a keyboard.',
  },
  {
    src: patientAtHome,
    alt: 'A woman sits on her bed holding a walking aid, her suitcase open beside her',
    width: 1200,
    height: 1200,
    title: 'Leave with it signed',
    text: 'Nothing to finish at night.',
  },
] as const;

/** Lo que gana la visita cuando la nota se escribe sola: cuatro momentos, con su foto. */
export function Moments() {
  return (
    <div className="moments">
      {shots.map(({ src, alt, width, height, title, text }) => (
        <figure key={title} className="moments__shot" data-reveal="shot">
          <div className="moments__frame">
            <img src={src} alt={alt} width={width} height={height} loading="lazy" />
          </div>
          <figcaption>
            <strong>{title}</strong>
            {text}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
