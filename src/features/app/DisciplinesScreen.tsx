import { AppFrame } from '@/features/app/AppFrame';

const therapies = [
  {
    code: 'pt',
    name: 'Physical therapy',
    lead: 'Lavoe, Pablo',
    leadRole: 'Physical therapist',
    assistant: 'Tran, Joel',
    assistantRole: 'PT assistant',
    visits: [9, 3, 6],
  },
  {
    code: 'ot',
    name: 'Occupational therapy',
    lead: 'Fontaine, Greta',
    leadRole: 'Occupational therapist',
    assistant: null,
    assistantRole: 'OT assistant',
    visits: [4, 1, 3],
  },
  {
    code: 'st',
    name: 'Speech therapy',
    lead: null,
    leadRole: 'Speech therapist',
    assistant: null,
    assistantRole: 'ST assistant',
    visits: null,
  },
] as const;

export function DisciplinesContent() {
  return (
    <div className="app-chart">
      {therapies.map((t) => (
        <div key={t.code} className={`app-panel app-therapy discipline--${t.code}`}>
          <h4>{t.name}</h4>
          {[
            [t.leadRole, t.lead],
            [t.assistantRole, t.assistant],
          ].map(([role, person]) => (
            <p key={role} className="app-therapy__person">
              <small>{role}</small>
              {person ?? 'Not assigned'}
            </p>
          ))}
          {t.visits && (
            <dl className="app-therapy__visits">
              {(['Approved', 'Used', 'Remaining'] as const).map((name, index) => (
                <div key={name}>
                  <dd>{t.visits[index]}</dd>
                  <dt>{name}</dt>
                </div>
              ))}
            </dl>
          )}
        </div>
      ))}
    </div>
  );
}

export function DisciplinesScreen() {
  return (
    <AppFrame
      tab="Disciplines"
      label="The care team of a patient: PT with a therapist and an assistant, OT with a therapist, ST not assigned, and the approved visits for each"
    >
      <DisciplinesContent />
    </AppFrame>
  );
}
