import { Explorer } from '@/features/showcase/Explorer';
import { Mosaic } from '@/features/showcase/Mosaic';
import { OpsSuite } from '@/features/ops/OpsSuite';
import { agencies, speed } from '@/features/showcase/content/operations';
import { PageIntro } from '@/components/layout/PageIntro/PageIntro';
import { Section } from '@/components/layout/Section/Section';

export function ReportsPage() {
  return (
    <>
      <PageIntro
        title="Know where to hire next"
        night
        visual={<OpsSuite initial="reports" />}
      >
        Operations counts what happens on the board, so you can see where patients are
        lost and why.
      </PageIntro>
      <Section title="How fast you answer" layout="stack">
        <Explorer flipped items={speed} />
      </Section>
      <Section title="Agencies, one by one" layout="stack" tone="mist">
        <Mosaic items={agencies} />
      </Section>
    </>
  );
}
