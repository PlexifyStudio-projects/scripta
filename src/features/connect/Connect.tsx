import type { ReactNode } from 'react';
import { useCallback, useMemo, useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon/Icon';
import { ConnectScene } from '@/features/connect/ConnectScene';
import type { Outline } from '@/features/connect/silhouettes';
import { frame, laptop } from '@/features/connect/silhouettes';
import { AWAKE_AT, lightScenes, ramp } from '@/features/connect/scenes';
import type { Pen } from '@/features/connect/StoryLine';
import { StoryLine } from '@/features/connect/StoryLine';
import { VisitMoments } from '@/features/connect/VisitMoments';
import type { PaperworkHandle } from '@/features/laptop/Paperwork';
import { Paperwork } from '@/features/laptop/Paperwork';
import { OpsPhone } from '@/features/ops/OpsPhone';
import { OpsSuite } from '@/features/ops/OpsSuite';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useScrollStory } from '@/hooks/useScrollStory';

interface Drawing {
  name: 'phone' | 'window' | 'laptop';
  title: string;
  text: string;
  soon?: boolean;
  /** Invita a abrir el mapa de la hoja */
  map?: boolean;
  outline: Outline;
  /** El portátil lo pone la escena, que es quien le abre la tapa */
  content?: ReactNode;
}

const phone = frame(44);
const pane = frame(20);

const drawings = (wide: boolean): readonly Drawing[] => [
  {
    name: 'phone',
    title: 'In the home, it fits in one hand',
    text: 'Say the visit out loud, check the note and pass the phone so the patient can sign. Your signature is already saved.',
    outline: phone,
    content: <VisitMoments />,
  },
  {
    name: wide ? 'window' : 'phone',
    title: 'In the office, ScriptaAI has the next step',
    text: 'It sees who can cover the case, writes the message and waits for your yes.',
    soon: true,
    map: true,
    outline: wide ? pane : phone,
    content: wide ? <OpsSuite initial="board" /> : <OpsPhone initial="board" />,
  },
  {
    name: 'laptop',
    title: 'The visit ends. The paperwork is done.',
    text: 'One signature at home completes the visit, the invoice and the payslip. Press Enter, or drag the laptop to turn it.',
    outline: laptop,
  },
];

/** La cuadrícula y los tres objetos */
const SCENES = 4;
/** La escena del portátil, y desde dónde se levanta su tapa mientras se llega a él */
const LAPTOP = 3;
const LID_FROM = -0.36;
/** Al seguir bajando se cierra: entre qué puntos, y lo que acompaña a la página */
const CLOSES = [0.05, 0.5] as const;
const FOLLOWS = 0.2;

/**
 * Lo que es Scripta, contado por una sola línea. Une todas sus piezas; al bajar, las piezas
 * pierden el color y la línea sale de Scripta hacia abajo, donde va dibujando un teléfono,
 * una ventana y un portátil, que se abre. Cada giro de la rueda lleva a la escena siguiente. Con movimiento
 * reducido, todo está ya dibujado.
 */
export function Connect() {
  const ref = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const wide = useMediaQuery('(width >= 64rem)');
  const [moves] = useState(() => document.documentElement.classList.contains('motion'));
  const penRef = useRef<Pen>(null);
  const laptopRef = useRef<HTMLDivElement>(null);
  const paperworkRef = useRef<PaperworkHandle>(null);
  const paperwork = useMemo(() => <Paperwork ref={paperworkRef} />, []);
  // Nada tiene color hasta que la línea toca a Scripta.
  const [awake, setAwake] = useState(false);
  // La línea, las pantallas y las palabras van juntas, en el mismo fotograma.
  const draw = useCallback((place: number) => {
    if (stageRef.current) lightScenes(stageRef.current, place);
    penRef.current?.draw(place);
    const past = place - LAPTOP;
    paperworkRef.current?.open(ramp(past, LID_FROM, 0) * (1 - ramp(past, ...CLOSES)));
    // Mientras se cierra baja un poco con quien mira, para que dé tiempo a verlo.
    const last = laptopRef.current;
    if (last)
      last.style.transform = `translate3d(0, ${(Math.max(0, past) * FOLLOWS * window.innerHeight).toFixed(1)}px, 0)`;
    setAwake(place >= AWAKE_AT);
  }, []);
  const step = useScrollStory(ref, SCENES, draw, true);
  // El botón de las palabras pulsa el de la hoja; si se está en otra pantalla, vuelve antes.
  const openMap = () => {
    const press = (name: string) => {
      const button = stageRef.current?.querySelector<HTMLButtonElement>(name);
      button?.click();
      return Boolean(button);
    };
    if (press('[data-act="map"]')) return;
    press('.ops__menu [data-name="board"]');
    requestAnimationFrame(() => press('[data-act="map"]'));
  };
  // Las pantallas no se repintan al cambiar de escena.
  const objects = useMemo(() => drawings(wide), [wide]);

  const outlines = useMemo(() => objects.map(({ outline }) => outline), [objects]);

  return (
    <section ref={ref} className="connect" aria-labelledby="connect">
      <h2 id="connect" className="visually-hidden">
        Two sides of the same patient
      </h2>
      <div className="depth" />
      <div key={String(wide)} ref={stageRef} className="connect__stage">
        <div className="connect__scene">
          <ConnectScene
            wide={wide}
            state={!moves ? 'on' : step > 0 ? 'leave' : awake ? 'on' : 'wait'}
          />
        </div>
        {objects.map(({ name, title, text, soon, map, content }, index) => (
          <div
            key={title}
            className="connect__scene"
            data-warm=""
            data-at={moves && index + 1 > step ? 'before' : undefined}
          >
            <div className="connect__words" data-words="">
              {soon && <p className="tag">Coming soon</p>}
              <h3>{title}</h3>
              <p>{text}</p>
              {map && (
                <button type="button" className="map-call" onClick={openMap}>
                  <Icon name="map" />
                  <span>
                    <strong>Click Map</strong>
                    <small>See who lives close, by ZIP code</small>
                  </span>
                </button>
              )}
            </div>
            <div className="connect__board connect__board--drawn">
              <div className="drawn" data-name={name} data-drawing="">
                <div ref={content ? undefined : laptopRef} className="drawn__content">
                  {content ?? paperwork}
                </div>
              </div>
            </div>
          </div>
        ))}
        <StoryLine ref={penRef} step={step} stage={stageRef} outlines={outlines} />
      </div>
      <span className="connect__out" data-thread="start" />
    </section>
  );
}
