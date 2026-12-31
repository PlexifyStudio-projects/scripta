import type { ShowcaseItem } from '@/features/showcase/showcase';

export const agencyNotes: readonly ShowcaseItem[] = [
  {
    name: 'A note that needs fixing',
    detail:
      'Return it to the therapist. It shows as pending correction until it comes back.',
    peek: {
      kind: 'rows',
      title: 'Follow up, Whitlow',
      rows: [
        ['Returned', '“Add the blood pressure, please.”', 'Pending correction', 'wait'],
        ['Corrected', 'Joel Tran, one hour later', 'Completed', 'ok'],
      ],
    },
  },
  {
    name: 'The patient’s signature',
    detail:
      'Signed on the phone or tablet at the end of the visit. The therapist’s is added from their profile.',
    peek: {
      kind: 'paper',
      title: 'Follow up, December 15',
      text: 'I confirm that this visit took place today.',
      signer: 'Patient’s signature',
    },
  },
  {
    name: 'A visit that didn’t happen',
    detail:
      'Record the reason, such as patient hospitalized or not home. Scripta files the communication record.',
    peek: {
      kind: 'fields',
      title: 'Missed visit',
      rows: [
        ['Reason', 'Patient hospitalized'],
        ['Communication record', 'Filed on the chart'],
      ],
    },
  },
  {
    name: 'A discharge without a visit',
    detail: 'An administrator files the non-visit discharge, with or without OASIS.',
    peek: {
      kind: 'switches',
      title: 'Non-visit discharge',
      rows: [
        ['Include OASIS', true],
        ['Close remaining visits', true],
      ],
    },
  },
];

export const lastWord: readonly ShowcaseItem[] = [
  {
    name: 'Pause when you need to',
    detail: 'Stop for a question, then pick up the same recording.',
    peek: {
      kind: 'meter',
      title: 'Recording paused',
      rows: [['4:12', 4.2 / 15, 'of 15:00', 'info']],
    },
  },
  {
    name: 'Add what you forgot',
    detail:
      'Record more and Scripta works it into the draft, or type the change yourself.',
    peek: {
      kind: 'chat',
      title: 'Add to the note',
      rows: [
        ['out', 'And she used the rail on the last two steps.'],
        ['in', 'Added to Stairs: used the rail on the last two steps.'],
      ],
    },
  },
  {
    name: 'Start over',
    detail: 'Revert removes the whole dictation from the note.',
    peek: {
      kind: 'notice',
      tone: 'stop',
      title: 'Remove this dictation?',
      text: 'The note goes back to how it was before you recorded.',
      actions: ['Revert', 'Keep the draft'],
    },
  },
  {
    name: 'Type or paste instead',
    detail: 'Already have your notes written? Paste them and get the same draft.',
    peek: {
      kind: 'paper',
      title: 'Paste your notes',
      text: 'pt ambulated 60 ft fww sba, knee pain 2/10, plan stairs next wk',
      stamp: 'Draft in 4 sections',
    },
  },
];

export const oasis: readonly ShowcaseItem[] = [
  {
    name: 'From a note you already have',
    detail:
      'For completed evaluations, recertifications and discharges, Scripta drafts a separate OASIS note from what the therapist wrote.',
    peek: {
      kind: 'rows',
      title: 'Drafted from the evaluation',
      rows: [
        ['Ambulation', 'Walks 60 feet with a walker', 'Filled in', 'ok'],
        ['Transfers', 'Standby assistance', 'Filled in', 'ok'],
        ['Bathing', 'Check with the patient', 'Review', 'wait'],
      ],
    },
  },
  {
    name: 'Ready to review',
    detail: 'The draft is attached to the same visit, next to the original note.',
    peek: {
      kind: 'rows',
      title: 'Visit, December 10',
      rows: [
        ['PT initial evaluation', 'Pablo Lavoe', 'Completed', 'ok'],
        ['OASIS', 'Pablo Lavoe', 'To review', 'wait'],
      ],
    },
  },
];
