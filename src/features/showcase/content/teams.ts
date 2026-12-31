import type { ShowcaseItem } from '@/features/showcase/showcase';

export const roles: readonly ShowcaseItem[] = [
  {
    name: 'Therapists',
    detail:
      'PT, OT and ST. Your day starts with your patients and the notes waiting for you: drafts to finish, assistants’ notes to co-sign, corrections to make. Your payslip shows every visit behind the total.',
    peek: {
      kind: 'rows',
      title: 'Good morning, Pablo',
      rows: [
        ['Alvarado, 9:15 am', 'Initial evaluation', 'Today', 'info'],
        ['Whitlow, follow up', 'Written by Joel Tran', 'To co-sign', 'wait'],
        ['Moreau, reassessment', 'Draft from yesterday', 'To finish', 'wait'],
        ['December 1 to 15', '19 visits', '$1,270', 'ok'],
      ],
    },
  },
  {
    name: 'Assistants',
    detail:
      'PTA, COTA and STA. You schedule and document follow ups. The note goes to your supervising therapist, and you can see when it has been signed.',
    peek: {
      kind: 'rows',
      title: 'Your notes, Joel',
      rows: [
        ['Whitlow, December 10', 'With Pablo Lavoe', 'Pending co-sign', 'wait'],
        ['Ashdown, December 9', 'Signed by Pablo Lavoe', 'Completed', 'ok'],
        ['Castell, 2:10 pm', 'Follow up', 'Scheduled', 'info'],
      ],
    },
  },
  {
    name: 'Agencies',
    detail:
      'The home health agencies that refer patients get their own access. They read and download notes, check the credentials of the therapists on their cases and see their invoices, without calling you.',
    peek: {
      kind: 'rows',
      title: 'Sample Home Health',
      rows: [
        ['Alvarado, evaluation', 'Ready to download', 'Note', 'ok'],
        ['Pablo Lavoe, PT license', 'Valid until June 2028', 'Valid', 'ok'],
        ['December invoice', 'Due January 15', '$760', 'info'],
      ],
    },
  },
  {
    name: 'Administrators',
    detail:
      'Referrals, staffing, templates, billing and payroll. If someone is stuck, an administrator can open their view to see the same screen. That access is audited.',
    peek: {
      kind: 'rows',
      title: 'Today at the office',
      rows: [
        ['Castell, Iris', 'New referral', 'To review', 'wait'],
        ['Moreau, Lucien', 'Period ends in 4 days', 'Urgent', 'stop'],
        ['Payroll, December', '5 payslips', 'Ready', 'ok'],
      ],
    },
  },
];
