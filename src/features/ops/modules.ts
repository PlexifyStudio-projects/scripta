import type { IconName } from '@/components/ui/Icon/Icon';
import type { OpsView } from '@/features/ops/OpsWindow';

export interface Module {
  name: string;
  /** Qué hay dentro, en dos palabras */
  note: string;
  icon: IconName;
  /** Lo que hace, para quien lo toca */
  about: string;
  count?: number;
  /** La pantalla que abre en la muestra */
  view?: OpsView;
}

/** Todo lo que tiene Operations, agrupado como en su ventana «All». */
export const modules: readonly (readonly [group: string, list: readonly Module[]])[] = [
  [
    'Follow-up',
    [
      {
        name: 'Patients',
        note: 'The sheet, cell by cell',
        icon: 'person',
        view: 'board',
        about: 'One row for each patient and one cell for each discipline.',
      },
      {
        name: 'Restaffs',
        note: 'Therapist changes',
        icon: 'swap',
        count: 5,
        view: 'restaff',
        about: 'When a therapist cannot go, the next one is found here.',
      },
      {
        name: 'Schedule',
        note: 'Visits by therapist',
        icon: 'calendar',
        about: 'Every therapist’s week, side by side, with the free hours in view.',
      },
      {
        name: 'My agenda',
        note: 'My patients and reminders',
        icon: 'list',
        count: 3,
        about: 'What each coordinator has to do today, with a reminder before each one.',
      },
      {
        name: 'Calls',
        note: 'Patients to call',
        icon: 'phone',
        count: 6,
        about: 'Who to call, why, and what was said the last time.',
      },
      {
        name: 'Frequencies',
        note: 'Changes in visits per week',
        icon: 'signal',
        about:
          'If a plan goes from 2 visits a week to 3, the therapist and the agency know.',
      },
    ],
  ],
  [
    'Therapists',
    [
      {
        name: 'Directory',
        note: 'Everyone, by discipline',
        icon: 'team',
        about:
          'Licenses, languages, areas and how many patients each therapist can take.',
      },
      {
        name: 'Map',
        note: 'Who is close, by ZIP code',
        icon: 'map',
        view: 'map',
        about: 'Type a ZIP code and see every therapist who lives close to it.',
      },
      {
        name: 'Availability',
        note: 'Who is out or full',
        icon: 'shield',
        count: 2,
        about: 'Days off and limits, so nobody is asked when they cannot go.',
      },
      {
        name: 'Offers',
        note: 'Cases sent and answers',
        icon: 'send',
        count: 4,
        about: 'Each case that was offered, to whom, and who said yes.',
      },
    ],
  ],
  [
    'Talk',
    [
      {
        name: 'Chats',
        note: 'Texts with therapists',
        icon: 'message',
        count: 2,
        view: 'messages',
        about: 'Every conversation in one place. ScriptaAI answers, and you can step in.',
      },
      {
        name: 'Email',
        note: 'Referrals and agencies',
        icon: 'mail',
        count: 4,
        about: 'ScriptaAI reads each referral and puts the patient on the sheet.',
      },
      {
        name: 'Campaigns',
        note: 'One message to many',
        icon: 'voice',
        about: 'Write once and choose who gets it: a discipline, a city or a language.',
      },
      {
        name: 'Automations',
        note: 'Sent on their own, by rule',
        icon: 'bolt',
        about: 'A welcome, a birthday or a reminder, sent on the right day.',
      },
    ],
  ],
  [
    'The agency',
    [
      {
        name: 'Agencies',
        note: 'Who sends you patients',
        icon: 'home',
        about: 'Each agency with its contacts, its patients and how it likes to work.',
      },
      {
        name: 'Reports',
        note: 'Numbers and Excel',
        icon: 'report',
        view: 'reports',
        about: 'The week in numbers, ready to download.',
      },
      {
        name: 'Team',
        note: 'People and access',
        icon: 'lock',
        about: 'Who can see and change each thing.',
      },
      {
        name: 'Activity',
        note: 'What each person does',
        icon: 'chart',
        about: 'Every change on the sheet, with a name and a time.',
      },
    ],
  ],
];
