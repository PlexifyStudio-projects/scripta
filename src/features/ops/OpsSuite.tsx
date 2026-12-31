import { lazy, Suspense } from 'react';
import { Fit } from '@/components/ui/Fit/Fit';
import { BoardView } from '@/features/ops/BoardView';
import type { Handoff } from '@/features/ops/handoff';
import { HomeView } from '@/features/ops/HomeView';
import { MessagesView } from '@/features/ops/MessagesView';
import type { OpsView } from '@/features/ops/OpsWindow';
import { OpsWindow } from '@/features/ops/OpsWindow';
import { ReportsView } from '@/features/ops/ReportsView';
import { RestaffView } from '@/features/ops/RestaffView';
import { useHandoff } from '@/features/ops/useHandoff';

const AreaMap = lazy(async () => {
  const module = await import('@/features/ops/AreaMap');
  return { default: module.AreaMap };
});

interface OpsSuiteProps {
  initial: OpsView;
  talks?: boolean;
  warm?: boolean;
  /** Dentro de un teléfono: ocupa su ancho en vez de reducirse */
  fluid?: boolean;
  /** El caso de Cora, si otra pieza de la página también lo sigue */
  flow?: readonly [Handoff, (next: Handoff) => void];
}

/** Operations con una agencia inventada. */
export function OpsSuite({
  initial,
  talks = false,
  warm = false,
  fluid = false,
  flow,
}: OpsSuiteProps) {
  const own = useHandoff();
  const [handoff, setHandoff] = flow ?? own;
  const suite = (
    <OpsWindow
      initial={initial}
      talks={talks}
      warm={warm}
      handoff={handoff}
      onHandoff={setHandoff}
      screens={{
        home: ({ time, onTime, onOpen }) => (
          <HomeView handoff={handoff} time={time} onTime={onTime} onOpen={onOpen} />
        ),
        board: () => <BoardView handoff={handoff} />,
        restaff: ({ onAsk }) => <RestaffView handoff={handoff} onAsk={onAsk} />,
        messages: ({ onOpen }) => <MessagesView handoff={handoff} onOpen={onOpen} />,
        reports: () => <ReportsView />,
        map: () => (
          <Suspense>
            <AreaMap />
          </Suspense>
        ),
      }}
    />
  );
  return fluid ? (
    suite
  ) : (
    <Fit width={1080} height={680}>
      {suite}
    </Fit>
  );
}
