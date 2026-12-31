import { Suite } from '@/features/suite/Suite';
import { PageIntro } from '@/components/layout/PageIntro/PageIntro';
import { Section } from '@/components/layout/Section/Section';
import { ButtonLink } from '@/components/ui/Button/ButtonLink';
import { pages } from '@/config/pages';

export function NotFoundPage() {
  return (
    <>
      <PageIntro visual={<Suite initial="patients" />} title="This page doesn’t exist">
        Check the address, or find what you need in the menu.
      </PageIntro>
      <Section title="Start again">
        <ButtonLink to={pages.home.path}>Go to the home page</ButtonLink>
      </Section>
    </>
  );
}
