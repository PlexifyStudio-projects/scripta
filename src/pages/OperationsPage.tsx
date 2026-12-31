import { PageIntro } from '@/components/layout/PageIntro/PageIntro';
import { Section } from '@/components/layout/Section/Section';
import { ButtonLink } from '@/components/ui/Button/ButtonLink';
import { pages } from '@/config/pages';
import { OpsSuite } from '@/features/ops/OpsSuite';
import { tools } from '@/features/showcase/content/operations';
import { Reel } from '@/features/showcase/Reel';
import { LazyStaffMap } from '@/features/staff-map/LazyStaffMap';

export function OperationsPage() {
  return (
    <>
      <PageIntro
        title="Find a therapist for every patient"
        night
        tag="Coming soon"
        visual={<OpsSuite initial="home" />}
        action={
          <ButtonLink variant="inverse" to={pages.contact.path}>
            Ask about Operations
          </ButtonLink>
        }
      >
        Scripta Operations looks at who covers the area, texts them and tells you who said
        yes. Watch it fill a case.
      </PageIntro>
      <Section
        title="Meet ScriptaAI"
        intro="Ask it about the day. It answers from your sheet, your chats and your calendar, and asks before it writes to anyone."
        layout="stack"
        tone="mist"
      >
        <OpsSuite initial="ai" talks />
      </Section>
      <Section title="Five tools for the people who staff" layout="stack">
        <Reel items={tools} />
      </Section>
      <Section
        title="Your whole staff on one map"
        intro="Tap the map to see who can go, or pick a discipline from the list."
        layout="stack"
        tone="mist"
      >
        <LazyStaffMap />
      </Section>
    </>
  );
}
