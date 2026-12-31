import type { VisitStatusName } from '@/features/app/VisitBadge';

interface SampleVisit {
  date: string;
  time: string;
  type: string;
  by: string;
  code: 'PT' | 'PTA';
  status: VisitStatusName;
}

/** Visitas inventadas de una paciente inventada. */
export const sampleVisits: readonly SampleVisit[] = [
  {
    date: 'Dec 10',
    time: '9:15 – 10:15 am',
    type: 'Initial evaluation',
    by: 'Lavoe, Pablo',
    code: 'PT',
    status: 'Completed',
  },
  {
    date: 'Dec 17',
    time: '2:10 – 2:55 pm',
    type: 'Follow up',
    by: 'Tran, Joel',
    code: 'PTA',
    status: 'Completed',
  },
  {
    date: 'Dec 19',
    time: '2:30 – 3:15 pm',
    type: 'Follow up',
    by: 'Tran, Joel',
    code: 'PTA',
    status: 'Pending co-sign',
  },
  {
    date: 'Dec 24',
    time: '9:00 – 9:45 am',
    type: 'Follow up',
    by: 'Tran, Joel',
    code: 'PTA',
    status: 'Pending co-sign',
  },
  {
    date: 'Dec 30',
    time: '9:15 am',
    type: 'Follow up',
    by: 'Tran, Joel',
    code: 'PTA',
    status: 'Scheduled',
  },
  {
    date: 'Jan 2',
    time: '10:00 am',
    type: 'Follow up',
    by: 'Tran, Joel',
    code: 'PTA',
    status: 'Scheduled',
  },
];
