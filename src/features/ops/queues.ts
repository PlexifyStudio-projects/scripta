export type QueueName = 'calls' | 'out' | 'campaigns';

type Row = readonly [who: string, what: string, when: string];
export const queues: Record<QueueName, readonly Row[]> = {
  calls: [
    ['Joel T', 'Missed call, Torrance', '9:52 AM'],
    ['Alder Home Care', 'Incoming, 4 min', '9:18 AM'],
    ['Greta F', 'Outgoing, 2 min', '8:47 AM'],
    ['Farrow, Lena', 'Voicemail, 0:31', '8:12 AM'],
    ['Ines V', 'Incoming, 6 min', 'Yesterday'],
  ],
  out: [
    ['Dina L', 'Hi Dina, are you free on Tuesday in Santa Monica?', 'in 12 min'],
    ['Quill, Amos', 'Hello Amos, your visit is tomorrow at 10.', 'at 5:00 PM'],
  ],
  campaigns: [
    ['Holiday availability', '42 therapists, 38 answered', 'Dec 10'],
    ['New area: Torrance', '16 therapists, 11 answered', 'Dec 7'],
    ['Happy birthday', 'Sent on its own, by rule', 'Every day'],
  ],
};
