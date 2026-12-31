/**
 * Todo lo que ofrece Scripta. Verificado contra el código del EMR el 29/12/2026.
 * Algo entra en `included` solo cuando ya funciona en el producto.
 */
export interface InclusionItem {
  name: string;
  detail: string;
}

export const included: readonly { area: string; items: readonly InclusionItem[] }[] = [
  {
    area: 'Patients',
    items: [
      {
        name: 'Referrals',
        detail: 'Demographics, payor, physician, diagnoses and disciplines in one form.',
      },
      {
        name: 'Certification periods',
        detail: '60 days by default, with the history of earlier periods.',
      },
      {
        name: 'Medications and medical history',
        detail: 'Kept on the chart and available from the note.',
      },
      {
        name: 'Documents',
        detail: 'Facesheets, histories and signed forms, filed by period.',
      },
      {
        name: 'Home exercise programs',
        detail: 'An illustrated library, sent by email or as a PDF.',
      },
    ],
  },
  {
    area: 'Clinical notes',
    items: [
      {
        name: 'Five visit types',
        detail: 'Evaluation, follow up, reassessment, recertification and discharge.',
      },
      {
        name: 'Standardized tests',
        detail: 'Tinetti, Berg, Timed Up and Go, Barthel, Katz, SLUMS, Braden and more.',
      },
      {
        name: 'OASIS',
        detail: 'Drafted from a finished evaluation, then reviewed by a person.',
      },
      {
        name: 'Co-signatures',
        detail: 'Assistants’ notes go to the supervising therapist.',
      },
      {
        name: 'Orders and notices',
        detail: 'Therapy orders, case conferences, NOMNC and HHCCN.',
      },
      {
        name: 'Telehealth visits',
        detail: 'Labeled as telehealth in reports, invoices and payslips.',
      },
    ],
  },
  {
    area: 'Office',
    items: [
      {
        name: 'Agency invoices',
        detail: 'Built from completed visits, with ACH and card payment links.',
      },
      {
        name: 'Therapist payroll',
        detail: 'Payslips by period, with co-signs, extra rates and discounts.',
      },
      {
        name: 'Staff credentials',
        detail: 'Documents on file for each clinician, shared with agencies you choose.',
      },
      {
        name: 'Reports',
        detail: 'Visits, caseloads, margins and unpaid balances. Export to Excel.',
      },
      { name: 'Audit log', detail: 'Who did what, and when.' },
    ],
  },
];

export const comingSoon: readonly InclusionItem[] = [
  {
    name: 'Operations',
    detail:
      'Coverage map, staffing board, restaffing, messages and reports for staffing teams.',
  },
];
