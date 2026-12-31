import type { ReactNode } from 'react';
import { useState } from 'react';
import type { AppTab } from '@/features/app/AppFrame';
import { AppFrame } from '@/features/app/AppFrame';
import { DisciplinesContent } from '@/features/app/DisciplinesScreen';
import { NoteEditor } from '@/features/app/NoteEditor';
import { PatientContent } from '@/features/app/PatientScreen';
import { ScheduleContent } from '@/features/app/ScheduleScreen';
import {
  AdditionalContent,
  DocumentsContent,
  ExercisesContent,
  MedicalContent,
  OrdersContent,
} from '@/features/chart/ChartTabs';

/** La ficha de una paciente inventada, entera y utilizable. Nada se guarda ni se envía. */
export function LiveChart() {
  const [tab, setTab] = useState<AppTab>('General info');
  const [view, setView] = useState<'list' | 'calendar'>('list');
  const [writing, setWriting] = useState(false);

  const contents: Record<AppTab, ReactNode> = {
    'General info': <PatientContent />,
    'Medical info': <MedicalContent />,
    'Additional info': <AdditionalContent />,
    Disciplines: <DisciplinesContent />,
    Schedule: writing ? (
      <div className="live-chart__note">
        <button
          type="button"
          onClick={() => {
            setWriting(false);
          }}
        >
          Back to schedule
        </button>
        <NoteEditor />
      </div>
    ) : (
      <ScheduleContent
        view={view}
        onView={setView}
        onOpen={() => {
          setWriting(true);
        }}
      />
    ),
    Exercises: <ExercisesContent />,
    Documents: <DocumentsContent />,
    Orders: <OrdersContent />,
  };

  return (
    <div className="live-chart">
      <AppFrame
        tab={tab}
        label="Sample patient chart you can try"
        onSelect={(next) => {
          setTab(next);
          setWriting(false);
        }}
      >
        <div key={tab} className="live-chart__content">
          {contents[tab]}
        </div>
      </AppFrame>
    </div>
  );
}
