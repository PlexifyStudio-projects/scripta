import type { ShowcaseItem } from '@/features/showcase/showcase';

export const invoices: readonly ShowcaseItem[] = [
  {
    name: 'Rates by date',
    detail:
      'A new rate starts on the day you choose. Past visits keep the price they were billed at.',
    peek: {
      kind: 'rows',
      title: 'Follow up, Sample Home Health',
      rows: [
        ['From January 1, 2027', 'New visits', '$85', 'info'],
        ['Until December 31, 2026', 'Already billed', '$80', 'ok'],
      ],
    },
  },
  {
    name: 'A payment link that keeps up',
    detail:
      'It always asks for what is still owed. Bank transfer by default, card if you allow it.',
    peek: {
      kind: 'notice',
      tone: 'info',
      title: 'Left to pay: $460',
      text: 'Invoice for $760. A check for $300 was recorded on December 20.',
      actions: ['Pay by bank transfer', 'Pay by card'],
    },
  },
  {
    name: 'Payments your way',
    detail: 'Record checks, Zelle and direct deposits against the invoice.',
    peek: {
      kind: 'rows',
      title: 'Payments received',
      rows: [
        ['Check', 'December 20', '$300', 'ok'],
        ['Zelle', 'December 22', '$200', 'ok'],
        ['Direct deposit', 'December 28', '$260', 'ok'],
      ],
    },
  },
  {
    name: 'Late fees',
    detail: 'Added the night after the due date, at your rate, or not at all.',
    peek: {
      kind: 'switches',
      title: 'Late fees',
      rows: [
        ['Sample Home Health, 1.5%', true],
        ['Example Home Care', false],
      ],
    },
  },
];

export const payroll: readonly ShowcaseItem[] = [
  {
    name: 'Pay by visit type',
    detail: 'Evaluations, follow ups, telehealth and co-signatures each have a rate.',
    peek: {
      kind: 'rows',
      title: 'Pablo Lavoe, PT',
      rows: [
        ['Evaluation', '', '$85'],
        ['Follow up', '', '$60'],
        ['Telehealth', '', '$45'],
        ['Co-signature', '', '$10'],
      ],
    },
  },
  {
    name: 'Payslips',
    detail: 'Email them or download them. Therapists see their own periods and totals.',
    peek: {
      kind: 'paper',
      title: 'Payslip, December 1 to 15',
      text: 'Joel Tran, PTA. 23 visits, $1,495.',
      stamp: 'Sent by email',
    },
  },
  {
    name: 'Extra rates and discounts',
    detail:
      'Agree on something different for one patient, or deduct an amount for one period.',
    peek: {
      kind: 'rows',
      title: 'This period',
      rows: [
        ['Long drive, Alvarado', 'Extra per visit', '+$15', 'ok'],
        ['Advance', 'Once', '−$100', 'wait'],
      ],
    },
  },
  {
    name: 'Days to hand in',
    detail: 'See how long each note took, next to the visit it pays.',
    peek: {
      kind: 'meter',
      title: 'Days from visit to note',
      rows: [
        ['Dec 10', 0.12, 'Same day', 'ok'],
        ['Dec 15', 0.3, '1 day', 'ok'],
        ['Dec 17', 0.9, '4 days', 'stop'],
      ],
    },
  },
];

export const period: readonly ShowcaseItem[] = [
  {
    name: 'Margin by visit type',
    detail: 'What you billed against what you paid, for any range of dates.',
    peek: {
      kind: 'meter',
      title: 'Margin, December',
      rows: [
        ['Evaluation', 0.29, '29%'],
        ['Follow up', 0.31, '31%'],
        ['Reassessment', 0.27, '27%'],
        ['Discharge', 0.3, '30%'],
      ],
    },
  },
  {
    name: 'Visits not charged',
    detail: 'Finished visits that aren’t on any invoice.',
    peek: {
      kind: 'rows',
      title: '2 visits to bill',
      rows: [
        ['Linden, Vera', 'Follow up, December 21', '$80', 'wait'],
        ['Vandell, Otto', 'Evaluation, December 22', '$120', 'wait'],
      ],
    },
  },
  {
    name: 'Bills not sent and overdue',
    detail: 'With the balance each agency still owes.',
    peek: {
      kind: 'rows',
      title: 'Needs attention',
      rows: [
        ['Demo Health at Home', '61 days', '$1,240', 'stop'],
        ['Example Home Care', 'Not sent yet', '$4,160', 'wait'],
      ],
    },
  },
];
