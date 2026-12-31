import { Questions } from '@/features/start/Questions';
import { StartSteps } from '@/features/start/StartSteps';
import { Suite } from '@/features/suite/Suite';
import { PageIntro } from '@/components/layout/PageIntro/PageIntro';
import { Section } from '@/components/layout/Section/Section';
import { site } from '@/config/site';
import { ContactForm } from '@/features/contact/ContactForm';

export function ContactPage() {
  return (
    <>
      <PageIntro visual={<Suite initial="visits" />} title="See Scripta with your team">
        Tell us how many therapists you have and how you work today. We’ll walk you
        through it with sample patients.
      </PageIntro>
      <Section
        title="Write to us"
        intro={
          <>
            Or call <a href={site.phoneHref}>{site.phone}</a>.
          </>
        }
      >
        <ContactForm />
      </Section>
      <Section
        title="What happens after you write"
        intro="Three steps, at your pace."
        layout="stack"
        tone="mist"
      >
        <StartSteps />
        <Questions />
      </Section>
    </>
  );
}
