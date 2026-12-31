import armExercise from '@/assets/images/home/arm-exercise.webp';
import exercise from '@/assets/images/home/exercise.webp';
import hallwayWalk from '@/assets/images/home/hallway-walk.webp';
import tableTalk from '@/assets/images/home/table-talk.webp';
import vitalsAtHome from '@/assets/images/home/vitals-at-home.webp';
import therapist from '@/assets/media/therapist-at-home.webp';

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
    src: armExercise,
    alt: 'A therapist guides a man’s arm while he exercises lying on his bed',
    width: 1200,
    height: 1200,
    title: 'Both hands on the patient',
    text: 'None on a keyboard.',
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
    src: hallwayWalk,
    alt: 'Seen down a hallway, a therapist walks beside a man with his walker',
    width: 1200,
    height: 1200,
    title: 'Walk the hallway together',
    text: 'The distance goes in the note too.',
  },
  {
    src: tableTalk,
    alt: 'A therapist and an older man talk across his kitchen table',
    width: 1200,
    height: 1200,
    title: 'Stay for the last question',
    text: 'It’s signed. Nothing to finish at night.',
  },
  {
    src: exercise,
    alt: 'A therapist steadies a patient’s arm while she lifts a small weight',
    width: 1200,
    height: 1200,
    title: 'Count the reps with her',
    text: 'Out loud, and they count.',
  },
] as const;

/**
 * Lo que gana la visita cuando la nota se escribe sola. En los móviles las fotos van en dos
 * columnas que se deslizan en sentidos contrarios.
 */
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
            <span>{text}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
