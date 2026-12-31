import { Explorer } from '@/features/showcase/Explorer';
import { Mosaic } from '@/features/showcase/Mosaic';
import { filing, homeProgram } from '@/features/showcase/content/orders';
import { ExercisesScreen, OrdersScreen } from '@/features/chart/ChartScreen';
import { PageIntro } from '@/components/layout/PageIntro/PageIntro';
import { Fit } from '@/components/ui/Fit/Fit';
import { Section } from '@/components/layout/Section/Section';

export function OrdersPage() {
  return (
    <>
      <PageIntro
        title="Orders, notices and exercises, already on the chart"
        visual={
          <Fit width={860} height={460}>
            <OrdersScreen />
          </Fit>
        }
      >
        Orders, notices and exercise programs live on the patient’s chart, with their
        author, their date and the visit they came from.
      </PageIntro>
      <Section
        title="What you can file"
        intro="Orders, reports and Medicare notices, signed and on the chart."
        layout="stack"
      >
        <Explorer items={filing} />
      </Section>
      <Section
        title="A home program people can follow"
        intro="Pictures, sets and reps the patient can keep on the fridge."
        layout="stack"
        tone="mist"
      >
        <ExercisesScreen />
      </Section>
      <Section title="From the library to a signed record" layout="stack">
        <Mosaic items={homeProgram} />
      </Section>
    </>
  );
}
