import type { IconName } from '@/components/ui/Icon/Icon';
import type { SitePage } from '@/config/pages';
import { pages } from '@/config/pages';
import type { OpsView } from '@/features/ops/OpsWindow';

export interface Module {
  name: string;
  /** Qué hay dentro, en dos palabras */
  note: string;
  icon: IconName;
  count?: number;
  /** La pantalla que abre en la muestra */
  view?: OpsView;
  /** La página del sitio donde se cuenta. Sin pantalla ni página, se ve pero no se abre */
  page?: SitePage;
}

/** Lo que hay en «All», por grupos, además de las cuatro pantallas que van en grande. */
export const modules: readonly (readonly [group: string, list: readonly Module[]])[] = [
  [
    'Follow-up',
    [
      {
        name: 'Schedule',
        note: 'Visits by therapist',
        icon: 'calendar',
      },
      {
        name: 'My agenda',
        note: 'Patients and reminders',
        icon: 'list',
        count: 3,
      },
      {
        name: 'Calls',
        page: pages.opsMessages,
        note: 'Patients to call',
        icon: 'phone',
        count: 6,
      },
      {
        name: 'Frequencies',
        note: 'Visits per week',
        icon: 'signal',
      },
    ],
  ],
  [
    'Therapists',
    [
      {
        name: 'Directory',
        page: pages.opsStaffing,
        note: 'Everyone, by discipline',
        icon: 'team',
      },
      {
        name: 'Map',
        note: 'Who is close, by ZIP code',
        icon: 'map',
        view: 'map',
      },
      {
        name: 'Availability',
        page: pages.opsRestaff,
        note: 'Who is out or full',
        icon: 'shield',
        count: 2,
      },
      {
        name: 'Offers',
        page: pages.opsStaffing,
        note: 'Cases sent and answers',
        icon: 'send',
        count: 4,
      },
    ],
  ],
  [
    'Talk',
    [
      {
        name: 'Email',
        page: pages.opsMessages,
        note: 'Referrals and agencies',
        icon: 'mail',
        count: 4,
      },
      {
        name: 'Campaigns',
        page: pages.opsMessages,
        note: 'One message to many',
        icon: 'voice',
      },
      {
        name: 'Automations',
        page: pages.opsMessages,
        note: 'Sent on their own, by rule',
        icon: 'bolt',
      },
    ],
  ],
  [
    'The agency',
    [
      {
        name: 'Agencies',
        page: pages.opsReports,
        note: 'Who sends you patients',
        icon: 'home',
      },
      {
        name: 'Team',
        note: 'People and access',
        icon: 'lock',
      },
      {
        name: 'Activity',
        note: 'What each person does',
        icon: 'chart',
      },
    ],
  ],
];
