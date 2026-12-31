import type { ShowcaseItem } from '@/features/showcase/showcase';

export const offline: readonly ShowcaseItem[] = [
  {
    name: 'The password is the key',
    detail:
      'It is never stored on the device. Without it, the saved records can’t be read.',
    peek: {
      kind: 'fields',
      title: 'Saved on this phone',
      rows: [
        ['Without the password', '9f3a c71e 04bd 88e2'],
        ['With the password', 'Alvarado, 9:15 am'],
      ],
    },
  },
  {
    name: 'Signatures wait their turn',
    detail:
      'A signature taken offline is encrypted and sent when the connection returns.',
    peek: {
      kind: 'rows',
      title: 'Waiting to send',
      rows: [
        ['Evaluation, 10:10', 'Signal is back', 'Sent', 'ok'],
        ['Follow up, 11:55', 'No signal', 'Encrypted', 'wait'],
      ],
    },
  },
  {
    name: 'Signing out clears it',
    detail: 'Saved patient records are removed from the device.',
    peek: {
      kind: 'notice',
      tone: 'ok',
      title: 'You’re signed out',
      text: 'No patient records are left on this phone.',
      actions: ['Sign in'],
    },
  },
];

export const access: readonly ShowcaseItem[] = [
  {
    name: 'A code by email',
    detail: 'A six-digit code confirms who is signing in.',
    peek: {
      kind: 'fields',
      title: 'Check your email',
      rows: [['Six-digit code', '4 8 1   0 9 3']],
    },
  },
  {
    name: 'Longer waits after failed attempts',
    detail: 'Repeated wrong passwords lock the account for longer each time.',
    peek: {
      kind: 'notice',
      tone: 'stop',
      title: 'This account is locked for now',
      text: 'Too many wrong passwords. Wait a few minutes before you try again.',
      actions: ['Reset the password'],
    },
  },
  {
    name: 'Sessions that end',
    detail: 'After 30 minutes without activity, Scripta asks for the password again.',
    peek: {
      kind: 'notice',
      tone: 'wait',
      title: 'Are you still there?',
      text: '30 minutes without activity. Enter your password to continue where you left off.',
      actions: ['Continue'],
    },
  },
  {
    name: 'A way to stop someone',
    detail: 'Administrators can end a session or block an account on the spot.',
    peek: {
      kind: 'rows',
      title: 'Active sessions',
      rows: [
        ['Joel Tran', 'Phone, Pasadena', 'Active', 'ok'],
        ['Noa Bellweather', 'Tablet, since 8:02 am', 'Ended', 'stop'],
      ],
    },
  },
];

export const control: readonly ShowcaseItem[] = [
  {
    name: 'On the record',
    detail: 'The audit log keeps who did what, and when.',
    peek: {
      kind: 'rows',
      title: 'Audit log',
      rows: [
        ['9:42 am, Renata Vale', 'Opened the chart of Alvarado'],
        ['9:15 am, Pablo Lavoe', 'Signed the initial evaluation'],
        ['8:58 am, Joel Tran', 'Signed in with a code'],
        ['8:40 am, Renata Vale', 'Changed a rate'],
      ],
    },
  },
  {
    name: 'By role',
    detail: 'Therapists see the patients assigned to them. Agencies see their own.',
    peek: {
      kind: 'rows',
      title: 'Who sees Alvarado',
      rows: [
        ['Pablo Lavoe, PT', 'Assigned', 'Yes', 'ok'],
        ['Sami Haddock, ST', 'Another patient’s therapist', 'No', 'stop'],
      ],
    },
  },
  {
    name: 'By area',
    detail:
      'Each administrator gets no access, view only, or view and edit for each part of the system.',
    peek: {
      kind: 'rows',
      title: 'Paula Reyes',
      rows: [
        ['Patients', '', 'View and edit', 'ok'],
        ['Accounting', '', 'View only', 'info'],
      ],
    },
  },
  {
    name: 'Encrypted, under HIPAA',
    detail:
      'TLS in transit and AES-256 at rest. We work as a business associate, under a signed agreement with your organization.',
    peek: {
      kind: 'paper',
      title: 'Business associate agreement',
      text: 'Between Scripta and your organization.',
      signer: 'Signed by both',
    },
  },
];
