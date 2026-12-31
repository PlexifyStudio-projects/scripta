import band from '@/assets/images/home/band.webp';
import { PhotoBand } from '@/features/moments/PhotoBand';
import { Explorer } from '@/features/showcase/Explorer';
import { Mosaic } from '@/features/showcase/Mosaic';
import { lastWord, oasis } from '@/features/showcase/content/notes';
import { Waveform } from '@/features/highlights/Waveform';
import { AiDemo } from '@/features/ai-demo/AiDemo';
import { PageIntro } from '@/components/layout/PageIntro/PageIntro';
import { Section } from '@/components/layout/Section/Section';
import { DictationExample } from '@/features/dictation/DictationExample';

export function DictationPage() {
  return (
    <>
      <PageIntro visual={<Waveform />} title="Say it out loud. Scripta writes the note.">
        Record up to 15 minutes, in any order. Scripta drafts the note in the background
        while you drive to the next patient. You review it before it counts.
      </PageIntro>
      <Section
        title="Try it with a sample visit"
        intro="Talk the way you talk. Each part of what you say goes to its own section of the note."
        layout="stack"
        tone="night"
      >
        <AiDemo />
      </Section>

      <Section title="From speech to sections" layout="stack">
        <PhotoBand
          src={band}
          alt="A therapist guides a patient’s arm through a resistance band exercise"
          width={1200}
          height={900}
          title="Keep your hands on the patient"
        >
          Talk when you’re done. The draft is waiting before the next visit.
        </PhotoBand>
        <DictationExample />
      </Section>

      <Section title="The therapist has the last word" layout="stack" tone="mist">
        <Explorer items={lastWord} />
      </Section>

      <Section
        title="An OASIS from the evaluation"
        intro="The therapist always reads and approves the draft."
        layout="stack"
      >
        <Mosaic items={oasis} />
      </Section>
    </>
  );
}
