import { Explorer } from '@/features/showcase/Explorer';
import { Mosaic } from '@/features/showcase/Mosaic';
import { OpsSuite } from '@/features/ops/OpsSuite';
import { inCharge, record } from '@/features/showcase/content/operations';
import { PageIntro } from '@/components/layout/PageIntro/PageIntro';
import { Section } from '@/components/layout/Section/Section';
import { StaffingStory } from '@/features/operations/StaffingStory';
import { Autonomy } from '@/features/operations/Autonomy';

export function StaffingPage() {
  return (
    <>
      <PageIntro
        title="Fill open cases without calling one by one"
        night
        visual={<OpsSuite initial="board" />}
      >
        Every open case sits on one board, by day and by discipline. The assistant texts
        your therapists and writes down who answered. Click Map to see who lives close to
        the patient.
      </PageIntro>
      <Section title="One referral, step by step" layout="stack">
        <StaffingStory />
      </Section>
      <Section
        title="You decide how much it does"
        intro="Start with drafts only. Give it more when you’re ready."
        tone="mist"
      >
        <Autonomy />
      </Section>
      <Section
        title="Your team stays in charge"
        intro="Anything out of the ordinary goes to a person."
        layout="stack"
      >
        <Explorer items={inCharge} />
      </Section>
      <Section title="A record of everything" layout="stack" tone="mist">
        <Mosaic items={record} />
      </Section>
    </>
  );
}
