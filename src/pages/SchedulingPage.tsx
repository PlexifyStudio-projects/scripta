import { Explorer } from '@/features/showcase/Explorer';
import { Mosaic } from '@/features/showcase/Mosaic';
import { changes, warnings } from '@/features/showcase/content/scheduling';
import { Suite } from '@/features/suite/Suite';
import { ScheduleScreen } from '@/features/app/ScheduleScreen';
import { PageIntro } from '@/components/layout/PageIntro/PageIntro';
import { Section } from '@/components/layout/Section/Section';
import { FrequencyScore } from '@/features/frequency/FrequencyScore';

export function SchedulingPage() {
  return (
    <>
      <PageIntro
        visual={<Suite initial="certifications" />}
        title="Every visit in the plan, on the calendar"
      >
        Enter 1w1 2w4 and Scripta knows how many visits each week needs, for PT, OT and
        ST.
      </PageIntro>
      <Section
        title="The patient’s month at a glance"
        intro="Date, clinician and note status on every visit."
        layout="stack"
        tone="mist"
      >
        <ScheduleScreen />
      </Section>

      <Section
        title="Write the plan the way you already do"
        intro="Use 0w1 for a week without visits. Each discipline keeps its own line."
        layout="stack"
      >
        <FrequencyScore />
      </Section>

      <Section title="It warns you in time" layout="stack" tone="night">
        <Explorer flipped items={warnings} />
      </Section>

      <Section title="When plans change" layout="stack">
        <Mosaic items={changes} />
      </Section>
    </>
  );
}
