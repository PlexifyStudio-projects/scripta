import { Mosaic } from '@/features/showcase/Mosaic';
import { Reel } from '@/features/showcase/Reel';
import { OpsSuite } from '@/features/ops/OpsSuite';
import { mapUses, onTheMap } from '@/features/showcase/content/operations';
import { PageIntro } from '@/components/layout/PageIntro/PageIntro';
import { Section } from '@/components/layout/Section/Section';
import { LazyStaffMap } from '@/features/staff-map/LazyStaffMap';

export function CoverageMapPage() {
  return (
    <>
      <PageIntro
        title="Know who can go, in seconds"
        night
        visual={<OpsSuite initial="map" />}
      >
        A new patient in Pomona? See which therapists cover it, how far they are and who
        is available today.
      </PageIntro>
      <Section
        title="Try it with a sample staff"
        intro="Stripes show which disciplines cover each ZIP code. Numbers are therapists who live close together."
        layout="stack"
      >
        <LazyStaffMap />
      </Section>
      <Section title="What you can see" layout="stack" tone="mist">
        <Reel items={onTheMap} />
      </Section>
      <Section title="Where you’ll use it" layout="stack">
        <Mosaic items={mapUses} />
      </Section>
    </>
  );
}
