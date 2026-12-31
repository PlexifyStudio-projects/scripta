import { Suite } from '@/features/suite/Suite';
import { PageIntro } from '@/components/layout/PageIntro/PageIntro';
import { Inclusion } from '@/features/inclusion/Inclusion';

export function IncludedPage() {
  return (
    <>
      <PageIntro
        visual={<Suite initial="patients" />}
        title="Everything included in Scripta"
      >
        One system for referrals, visits, notes, invoices and payroll.
      </PageIntro>
      <Inclusion />
    </>
  );
}
