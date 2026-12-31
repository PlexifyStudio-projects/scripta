/**
 * Todas las páginas del sitio. De aquí salen las rutas, los menús, el pie, los títulos
 * y los archivos HTML que el build genera para cada dirección.
 */
export type PageIcon =
  | 'home'
  | 'chart'
  | 'calendar'
  | 'note'
  | 'voice'
  | 'orders'
  | 'invoice'
  | 'shield'
  | 'team'
  | 'list'
  | 'mail'
  | 'board'
  | 'map'
  | 'swap'
  | 'message'
  | 'report';

export interface SitePage {
  path: string;
  label: string;
  title: string;
  description: string;
  icon: PageIcon;
}

export const pages = {
  home: {
    icon: 'home',
    path: '/',
    label: 'Home',
    title: 'Scripta: the EMR for home health therapy',
    description:
      'Scheduling, visit notes, co-signatures, orders, payroll and agency billing for PT, OT and ST teams that work in patients’ homes.',
  },
  patients: {
    icon: 'chart',
    path: '/patients-and-referrals',
    label: 'Patients and referrals',
    title: 'Patients and referrals | Scripta',
    description:
      'Referrals filled from documents, certification periods, disciplines and everything else on the chart.',
  },
  scheduling: {
    icon: 'calendar',
    path: '/scheduling',
    label: 'Scheduling',
    title: 'Scheduling by frequency | Scripta',
    description:
      'Certification periods, weekly frequencies and approved visits in one calendar.',
  },
  notes: {
    icon: 'note',
    path: '/visit-notes',
    label: 'Visit notes',
    title: 'Visit notes and co-signatures | Scripta',
    description:
      'Note templates by agency, visit type and discipline, standardized tests and co-signatures.',
  },
  dictation: {
    icon: 'voice',
    path: '/dictation',
    label: 'Dictation and AI',
    title: 'Dictation and AI drafts | Scripta',
    description:
      'Talk through a visit and get a drafted note. Draft an OASIS from a finished evaluation.',
  },
  orders: {
    icon: 'orders',
    path: '/orders-and-exercises',
    label: 'Orders and exercises',
    title: 'Orders, notices and home exercises | Scripta',
    description:
      'Therapy orders, NOMNC, HHCCN, case conferences and illustrated home exercise programs.',
  },
  billing: {
    icon: 'invoice',
    path: '/billing-and-payroll',
    label: 'Billing and payroll',
    title: 'Agency billing and therapist payroll | Scripta',
    description: 'Completed visits become agency invoices and therapist payslips.',
  },
  security: {
    icon: 'shield',
    path: '/security',
    label: 'Security',
    title: 'Security and privacy | Scripta',
    description:
      'Encryption, sign-in codes, role permissions, an audit log and encrypted offline access.',
  },
  teams: {
    icon: 'team',
    path: '/who-uses-it',
    label: 'Who uses it',
    title: 'For therapists, assistants, agencies and administrators | Scripta',
    description: 'What each person can see and do in Scripta, role by role.',
  },
  included: {
    icon: 'list',
    path: '/whats-included',
    label: 'What’s included',
    title: 'Everything included in Scripta',
    description:
      'Referrals, scheduling, visit notes, co-signatures, orders, invoices, payroll and reports for home health therapy.',
  },
  contact: {
    icon: 'mail',
    path: '/contact',
    label: 'Contact',
    title: 'Contact Scripta',
    description: 'Ask for a walkthrough of Scripta or talk to the team.',
  },
  operations: {
    icon: 'board',
    path: '/operations',
    label: 'Operations',
    title: 'Operations: staffing for home health therapy | Scripta',
    description:
      'Find, text and assign the right therapist for every home health patient.',
  },
  opsMap: {
    icon: 'map',
    path: '/operations/coverage-map',
    label: 'Coverage map',
    title: 'Coverage map | Scripta Operations',
    description:
      'See who can go to a patient, how far they are and who is available today.',
  },
  opsStaffing: {
    icon: 'team',
    path: '/operations/staffing',
    label: 'Staffing',
    title: 'Staffing new patients | Scripta Operations',
    description:
      'Every open case on one board, and an assistant that texts your therapists.',
  },
  opsRestaff: {
    icon: 'swap',
    path: '/operations/restaffing-and-time-off',
    label: 'Restaffing and time off',
    title: 'Restaffing and time off | Scripta Operations',
    description: 'Cover a patient fast when a therapist is sick, on vacation or full.',
  },
  opsMessages: {
    icon: 'message',
    path: '/operations/messages',
    label: 'Messages',
    title: 'Messages and reminders | Scripta Operations',
    description:
      'Texts, group chats, calls and email in one place, with rules that send the routine ones.',
  },
  opsReports: {
    icon: 'report',
    path: '/operations/reports',
    label: 'Agencies and reports',
    title: 'Agencies and reports | Scripta Operations',
    description: 'How fast you cover cases, and where to hire next.',
  },
} as const satisfies Record<string, SitePage>;

export type PageKey = keyof typeof pages;

export const notFoundTitle = 'Page not found | Scripta';

export const emrPages: readonly SitePage[] = [
  pages.patients,
  pages.scheduling,
  pages.notes,
  pages.dictation,
  pages.orders,
  pages.billing,
  pages.security,
];

export const operationsPages: readonly SitePage[] = [
  pages.opsMap,
  pages.opsStaffing,
  pages.opsRestaff,
  pages.opsMessages,
  pages.opsReports,
];

/** Busca la página de una dirección, con o sin barra final. */
export function findPage(pathname: string): SitePage | undefined {
  const path = pathname.replace(/\/+$/, '') || '/';
  return Object.values<SitePage>(pages).find((page) => page.path === path);
}
