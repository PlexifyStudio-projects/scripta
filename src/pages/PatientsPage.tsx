import { Explorer } from '@/features/showcase/Explorer';
import { Mosaic } from '@/features/showcase/Mosaic';
import { Reel } from '@/features/showcase/Reel';
import { chartTabs, periods, referral } from '@/features/showcase/content/patients';
import { Suite } from '@/features/suite/Suite';
import { LiveChart } from '@/features/chart/LiveChart';
import { PageIntro } from '@/components/layout/PageIntro/PageIntro';
import { Section } from '@/components/layout/Section/Section';

export function PatientsPage() {
  return (
    <>
      <PageIntro
        title="From referral to first visit, without retyping"
        visual={<Suite initial="referrals" />}
      >
        Upload the documents the agency sent you. Scripta fills in the referral and opens
        the patient’s chart.
      </PageIntro>
      <Section
        title="One chart for the whole case"
        intro="Open the tabs. It’s a sample patient, so touch everything."
        layout="stack"
        tone="mist"
      >
        <LiveChart />
      </Section>
      <Section
        title="A referral in one form"
        intro="Everything your intake team asks for, in order."
        layout="stack"
      >
        <Explorer items={referral} />
      </Section>
      <Section title="The chart, tab by tab" layout="stack" tone="night">
        <Reel items={chartTabs} />
      </Section>
      <Section title="Certification periods" layout="stack">
        <Mosaic items={periods} />
      </Section>
    </>
  );
}
