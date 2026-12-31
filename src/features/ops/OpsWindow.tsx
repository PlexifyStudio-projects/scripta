import type { ReactNode } from 'react';
import { useState } from 'react';
import type { IconName } from '@/components/ui/Icon/Icon';
import { Icon } from '@/components/ui/Icon/Icon';
import { Logo } from '@/components/ui/Logo/Logo';
import { site } from '@/config/site';
import { AiView } from '@/features/ops/AiView';
import { AllWindow } from '@/features/ops/AllWindow';
import { Assistant } from '@/features/ops/Assistant';
import type { Handoff } from '@/features/ops/handoff';
import { Orb } from '@/features/ops/Orb';
import { Sky } from '@/features/ops/Sky';

export type OpsView =
  'home' | 'board' | 'map' | 'restaff' | 'messages' | 'reports' | 'ai';

const menu: readonly (readonly [OpsView, string, IconName])[] = [
  ['home', 'Home', 'home'],
  ['board', 'Patients', 'person'],
  ['ai', 'ScriptaAI', 'spark'],
  ['messages', 'Chats', 'message'],
];
/** Las diez y diez, en minutos: la hora de la muestra */
const NOW = 10 * 60 + 10;

export interface OpsScreenProps {
  handoff: Handoff;
  time: number;
  onTime: (time: number) => void;
  onAsk: () => void;
  onOpen: (view: OpsView) => void;
}

interface OpsWindowProps {
  /** La pantalla que se ve. Si cambia desde fuera, la ventana la sigue */
  initial: OpsView;
  handoff: Handoff;
  onHandoff: (next: Handoff) => void;
  /** ScriptaAI empieza la conversación sola */
  talks: boolean;
  /** Se va a abrir ScriptaAI pronto: se prepara su nube sin que se note */
  warm: boolean;
  screens: Record<Exclude<OpsView, 'ai'>, (props: OpsScreenProps) => ReactNode>;
}

/**
 * Operations tal como se usa: el menú con ScriptaAI en el centro y cada pantalla debajo.
 * ScriptaAI se abre desde su esfera y lo cubre todo. Se adapta a su propio ancho, así que
 * dentro de un teléfono es la versión móvil.
 */
export function OpsWindow({
  initial,
  handoff,
  onHandoff,
  talks,
  warm,
  screens,
}: OpsWindowProps) {
  const [given, setGiven] = useState(initial);
  const [view, setView] = useState(initial);
  // Lo que queda debajo de ScriptaAI, para volver a ello al cerrarla.
  const [behind, setBehind] = useState<Exclude<OpsView, 'ai'>>(
    initial === 'ai' ? 'home' : initial,
  );
  const [listed, setListed] = useState(false);
  const [unrolled, setUnrolled] = useState(false);
  const [time, setTime] = useState(NOW);
  // La nube pesa: no se monta hasta que alguien la abre.
  const [met, setMet] = useState(initial === 'ai');

  const open = (next: OpsView) => {
    setView(next);
    setListed(false);
    if (next === 'ai') setMet(true);
    else setBehind(next);
  };
  if (initial !== given) {
    setGiven(initial);
    open(initial);
  }
  const covered = view === 'ai' || listed;
  const option = ([name, label, icon]: readonly [OpsView, string, IconName]) => (
    <button
      key={name}
      type="button"
      aria-pressed={name === view}
      data-name={name}
      onClick={() => {
        open(name);
      }}
    >
      {name === 'ai' ? <Orb /> : <Icon name={icon} />}
      <span translate={name === 'ai' ? 'no' : undefined}>{label}</span>
    </button>
  );

  return (
    <div
      className="ops"
      role="group"
      aria-label="Scripta Operations with a sample agency"
      data-view={behind}
    >
      <Sky time={time} />
      <div className="ops__bar" inert={covered}>
        <p className="ops__brand" translate="no">
          <Logo />
          <span>{site.name}</span>
        </p>
        <div className="ops__menu">
          {menu.map(option)}
          <button
            type="button"
            aria-expanded={listed}
            aria-pressed={!menu.some(([name]) => name === view)}
            onClick={() => {
              setUnrolled(true);
              setListed(!listed);
            }}
          >
            <Icon name="grid" />
            <span>All</span>
          </button>
        </div>
        <span className="ops__me" aria-hidden="true">
          RV
        </span>
      </div>
      <div key={behind} className="ops__view" inert={covered}>
        {screens[behind]({
          handoff,
          time,
          onTime: setTime,
          onAsk: () => {
            onHandoff('sending');
          },
          onOpen: open,
        })}
      </div>
      {(behind === 'board' || behind === 'restaff') && (
        <div className="ops__assistant" inert={covered}>
          <Assistant
            handoff={handoff}
            onChange={onHandoff}
            onOpenChat={() => {
              open('messages');
            }}
          />
        </div>
      )}
      {unrolled && (
        <AllWindow
          open={listed}
          time={time}
          onOpen={open}
          onClose={() => {
            setListed(false);
          }}
        />
      )}
      <div className="ops__ai" data-open={view === 'ai'} inert={view !== 'ai'}>
        {(met || warm) && (
          <AiView
            active={view === 'ai'}
            starts={talks}
            handoff={handoff}
            onHandoff={onHandoff}
            onOpen={open}
            onClose={() => {
              open(behind);
            }}
          />
        )}
      </div>
    </div>
  );
}
