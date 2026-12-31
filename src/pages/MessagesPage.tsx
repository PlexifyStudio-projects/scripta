import { Mosaic } from '@/features/showcase/Mosaic';
import { Reel } from '@/features/showcase/Reel';
import { OpsSuite } from '@/features/ops/OpsSuite';
import { inbox, quiet } from '@/features/showcase/content/operations';
import { PageIntro } from '@/components/layout/PageIntro/PageIntro';
import { Section } from '@/components/layout/Section/Section';
import { MessageRule } from '@/features/operations/MessageRule';

export function MessagesPage() {
  return (
    <>
      <PageIntro
        title="Reach your therapists without chasing them"
        night
        visual={<OpsSuite initial="messages" />}
      >
        Texts, group chats, calls and the shared inbox sit next to the patient they are
        about.
      </PageIntro>
      <Section
        title="Rules for the routine"
        intro="Write the message once and choose when it goes out."
        layout="stack"
      >
        <MessageRule />
      </Section>
      <Section title="Without bothering people" layout="stack" tone="mist">
        <Mosaic items={quiet} />
      </Section>
      <Section title="Everything else that comes in" layout="stack">
        <Reel items={inbox} />
      </Section>
    </>
  );
}
