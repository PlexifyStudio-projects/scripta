import corridor from '@/assets/images/home/clinic-corridor.webp';
import { PhotoBand } from '@/features/moments/PhotoBand';
import { Explorer } from '@/features/showcase/Explorer';
import { roles } from '@/features/showcase/content/teams';
import { Suite } from '@/features/suite/Suite';
import { PageIntro } from '@/components/layout/PageIntro/PageIntro';
import { Section } from '@/components/layout/Section/Section';

const columns = ['Therapist', 'Assistant', 'Agency', 'Administrator'] as const;

const abilities: readonly {
  task: string;
  values: readonly [string, string, string, string];
}[] = [
  { task: 'See patients', values: ['Assigned', 'Assigned', 'Their own', 'All'] },
  { task: 'Schedule visits', values: ['All types', 'Follow ups', '–', 'All types'] },
  {
    task: 'Write and dictate notes',
    values: ['Yes', 'Follow ups', '–', 'Non-visit discharges'],
  },
  { task: 'Co-sign notes', values: ['Yes', '–', '–', '–'] },
  { task: 'Read finished notes', values: ['Yes', 'Yes', 'Yes', 'Yes'] },
  { task: 'See their own payslips', values: ['Yes', 'Yes', '–', '–'] },
  { task: 'See invoices', values: ['–', '–', 'Their own', 'All'] },
  { task: 'Manage staff and rates', values: ['–', '–', '–', 'Yes'] },
];

export function TeamsPage() {
  return (
    <>
      <PageIntro
        visual={<Suite initial="staff" />}
        title="One record for everyone who cares for the patient"
      >
        Everyone works on the same record and sees the part that concerns them.
      </PageIntro>

      <Section title="What each person opens in the morning" layout="stack">
        <PhotoBand
          src={corridor}
          alt="A clinical team walks down a bright hospital corridor"
          width={1600}
          height={900}
          title="Many hands, one chart"
        >
          Therapists, assistants, agencies and the office each see their part.
        </PhotoBand>
        <Explorer items={roles} />
      </Section>

      <Section
        title="Who can do what"
        intro="Administrators’ access can be narrowed area by area."
        layout="stack"
        tone="mist"
      >
        {/* La tabla se desplaza en móvil: necesita foco para moverla con el teclado. */}
        <div
          className="role-table"
          role="region"
          aria-label="Who can do what"
          // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
          tabIndex={0}
        >
          <table>
            <thead>
              <tr>
                <td />
                {columns.map((role) => (
                  <th key={role} scope="col">
                    {role}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {abilities.map(({ task, values }) => (
                <tr key={task}>
                  <th scope="row">{task}</th>
                  {values.map((value, index) => (
                    <td
                      key={columns[index]}
                      className={value === '–' ? 'role-table__no' : undefined}
                    >
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </>
  );
}
