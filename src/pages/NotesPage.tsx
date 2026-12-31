import { Mosaic } from '@/features/showcase/Mosaic';
import { agencyNotes } from '@/features/showcase/content/notes';
import { Suite } from '@/features/suite/Suite';
import { NoteEditor } from '@/features/app/NoteEditor';
import { SignaturePair } from '@/features/sign/SignaturePair';
import { PageIntro } from '@/components/layout/PageIntro/PageIntro';
import { Section } from '@/components/layout/Section/Section';
import { VisitStatus } from '@/features/visit-status/VisitStatus';

const tests = [
  'Tinetti',
  'Berg Balance Scale',
  'Timed Up and Go',
  'Four Stage Balance',
  'Functional Reach',
  'Short Physical Performance Battery',
  'MAHC-10 fall risk',
  'Barthel Index',
  'Katz Index',
  'Moberg hand function',
  'SLUMS',
  'Braden Scale',
];

export function NotesPage() {
  return (
    <>
      <PageIntro
        visual={<Suite initial="cosign" />}
        title="Finish the note before you leave the house"
      >
        The right sections open for each visit and each agency. Tests add up their own
        score, and the patient signs on the screen.
      </PageIntro>
      <Section
        title="Try a real note"
        intro="Answer the balance test, move between sections and sign as the patient. It’s a sample patient, so tap anything."
        layout="stack"
      >
        <NoteEditor />
      </Section>
      <Section
        title="You always know which notes are pending"
        intro="Each visit carries one status, from scheduled to completed."
        layout="stack"
        tone="mist"
      >
        <VisitStatus />
      </Section>

      <Section
        title="Set up the way each agency asks"
        intro="Templates by agency, visit type and discipline. Mark each section as required or optional. The signature section is always there."
        layout="stack"
      >
        <Mosaic items={agencyNotes} />
      </Section>

      <Section
        title="Your signature, saved once"
        intro="Therapists sign one time, in their profile. From then on Scripta puts that signature on their notes. In the home, only the patient signs."
      >
        <SignaturePair />
      </Section>

      <Section
        title="Standardized tests, inside the note"
        intro="Score them right where you write."
        tone="mist"
      >
        <ul className="word-list">
          {tests.map((test) => (
            <li key={test}>{test}</li>
          ))}
        </ul>
      </Section>
    </>
  );
}
