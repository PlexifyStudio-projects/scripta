import { Explorer } from '@/features/showcase/Explorer';
import { Mosaic } from '@/features/showcase/Mosaic';
import { access, control, offline } from '@/features/showcase/content/security';
import { HomeVisit } from '@/features/phone/HomeVisit';
import { OfflinePhone } from '@/features/phone/OfflinePhone';
import { PageIntro } from '@/components/layout/PageIntro/PageIntro';
import { Section } from '@/components/layout/Section/Section';

export function SecurityPage() {
  return (
    <>
      <PageIntro
        visual={<OfflinePhone />}
        title="Patient records stay private, with or without signal"
      >
        Therapists open records in living rooms, on their own phones, sometimes offline.
        Scripta is built for that situation.
      </PageIntro>

      <Section
        title="Offline, and still locked"
        intro="Before a visit, the therapist’s patients and schedule are saved on the device, encrypted."
        layout="stack"
      >
        <HomeVisit />
        <Mosaic items={offline} />
      </Section>

      <Section title="Getting in" layout="stack" tone="night">
        <Explorer flipped items={access} />
      </Section>

      <Section title="Seeing only what you should" layout="stack">
        <Mosaic items={control} />
      </Section>
    </>
  );
}
