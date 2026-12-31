import { AiDemo } from '@/features/ai-demo/AiDemo';
import { PageIntro } from '@/components/layout/PageIntro/PageIntro';
import { Section } from '@/components/layout/Section/Section';
import { ButtonLink } from '@/components/ui/Button/ButtonLink';
import { pages } from '@/config/pages';
import { Audience } from '@/features/audience/Audience';
import { Journey } from '@/features/journey/Journey';
import { Moments } from '@/features/moments/Moments';
import { Connect } from '@/features/connect/Connect';
import { ReferralStory } from '@/features/emr/ReferralStory';
import { OfficeStory } from '@/features/ops/OfficeStory';
import { OfficeAndHome } from '@/features/phone/OfficeAndHome';
import { Questions } from '@/features/start/Questions';
import { StartSteps } from '@/features/start/StartSteps';

export function HomePage() {
  return (
    <>
      <PageIntro
        title="The EMR for therapy at home"
        visual={<OfficeAndHome />}
        action={
          <div className="actions">
            <ButtonLink to={pages.contact.path}>Book a demo</ButtonLink>
            <ButtonLink variant="quiet" to={pages.included.path}>
              What’s included
            </ButtonLink>
          </div>
        }
      >
        For the therapist with a full day, the one starting a business, and the company
        that staffs them both. The patient signs, and the note, the invoice and the pay
        are done.
      </PageIntro>

      <Connect />

      <Section
        title="A new patient, filled in from the facesheet"
        intro="Drop in the papers. The AI reads them, fills in the referral and puts the history in order. You check it and press once."
        layout="stack"
        stop="patients"
      >
        <ReferralStory />
      </Section>

      <Section
        title="Less typing. More of this."
        intro="Scripta takes the paperwork around the visit, so the visit gets your attention."
        layout="stack"
        stop="notes"
      >
        <Moments />
      </Section>

      <Section
        title="Talk about the visit. Watch the note write itself."
        intro="Choose a visit, tap the microphone and see what the AI does with everyday words."
        layout="stack"
        tone="night"
        stop="dictation"
      >
        <AiDemo />
      </Section>

      <Journey />

      <Section
        tag="Coming soon"
        title="Your whole office, with ScriptaAI on every case"
        intro="It finds who can go and writes the message. Nothing leaves until you say yes. Try it: talk to it about Cora."
        action={
          <ButtonLink variant="quiet" to={pages.operations.path}>
            See Operations
          </ButtonLink>
        }
        layout="stack"
        stop="operations"
      >
        <OfficeStory />
      </Section>

      <Section
        title="From your first patient to your whole staff"
        intro="Start on your own or bring your company. It’s the same Scripta, and it grows with you."
        layout="stack"
        tone="mist"
        stop="teams"
      >
        <Audience />
      </Section>

      <Section
        title="See it working before you decide"
        intro="Three steps, at your pace."
        stop="contact"
      >
        <StartSteps />
        <Questions />
      </Section>
    </>
  );
}
