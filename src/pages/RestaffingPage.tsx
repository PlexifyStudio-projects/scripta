import { Explorer } from '@/features/showcase/Explorer';
import { Mosaic } from '@/features/showcase/Mosaic';
import { OpsSuite } from '@/features/ops/OpsSuite';
import { restaffBoard, theDay } from '@/features/showcase/content/operations';
import { PageIntro } from '@/components/layout/PageIntro/PageIntro';
import { Section } from '@/components/layout/Section/Section';
import { TimeOff } from '@/features/operations/TimeOff';

export function RestaffingPage() {
  return (
    <>
      <PageIntro
        title="A therapist can’t go? Cover the patient today"
        night
        visual={<OpsSuite initial="restaff" />}
      >
        Vacation, a sick day or a full week: see who can take over and how far they live.
      </PageIntro>
      <Section title="The restaffing board" layout="stack">
        <Explorer items={restaffBoard} />
      </Section>
      <Section
        title="Who is around"
        intro="Time away, limits and active patients for each therapist. While someone is away, nobody writes to them about new patients."
        layout="stack"
        tone="mist"
      >
        <TimeOff />
      </Section>
      <Section title="The day, by therapist" layout="stack">
        <Mosaic items={theDay} />
      </Section>
    </>
  );
}
