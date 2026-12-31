import { Explorer } from '@/features/showcase/Explorer';
import { Mosaic } from '@/features/showcase/Mosaic';
import { Reel } from '@/features/showcase/Reel';
import { invoices, payroll, period } from '@/features/showcase/content/billing';
import { SignNote } from '@/features/sign/SignNote';
import { Suite } from '@/features/suite/Suite';
import { PageIntro } from '@/components/layout/PageIntro/PageIntro';
import { Section } from '@/components/layout/Section/Section';
import { Ledger } from '@/features/ledger/Ledger';

export function BillingPage() {
  return (
    <>
      <PageIntro
        visual={<Suite initial="accounting" />}
        title="Bill the agency and pay your staff from the same visit"
      >
        When a visit is completed, it’s ready for the agency’s invoice and the therapist’s
        payslip. No spreadsheets to match.
      </PageIntro>
      <Section
        title="The patient signs. The paperwork finishes itself."
        intro="The therapist’s signature is already on it. The patient’s closes the note, completes the visit, and adds it to the invoice and the payslip. Try it."
        layout="stack"
        tone="night"
      >
        <SignNote />
      </Section>

      <Section
        title="Completed visits add themselves up"
        intro="Visits with an unfinished note stay on a separate list, so you can see what’s holding up the invoice."
      >
        <Ledger />
      </Section>

      <Section title="Invoices for agencies" layout="stack" tone="mist">
        <Explorer flipped items={invoices} />
      </Section>

      <Section title="Payroll for therapists" layout="stack">
        <Reel items={payroll} />
      </Section>

      <Section
        title="The whole period on one page"
        intro="Billed, collected and margin for any range of dates, with a list of what needs attention."
        layout="stack"
        tone="mist"
      >
        <Mosaic items={period} />
      </Section>
    </>
  );
}
