/** Visita inventada para la demostración. No usar nunca texto de una visita real. */
export const sampleVisit = [
  {
    section: 'Subjective',
    spoken:
      'She says the right knee is sore this morning, maybe three out of ten, but she slept well.',
    written: 'Patient reports right knee soreness, 3/10. Slept well.',
  },
  {
    section: 'Vitals',
    spoken: 'Blood pressure one twenty-eight over seventy-six, pulse seventy-two.',
    written: 'BP 128/76. Pulse 72.',
  },
  {
    section: 'Gait',
    spoken:
      'We walked a hundred and fifty feet with the front-wheeled walker, standby assist, and I cued her twice to keep it close.',
    written:
      '150 ft with front-wheeled walker, standby assist. Two verbal cues for walker distance.',
  },
  {
    section: 'Transfers',
    spoken: 'Then ten sit-to-stands from the kitchen chair, no hands on the last four.',
    written: 'Sit-to-stand x10 from kitchen chair, last 4 without using hands.',
  },
  {
    section: 'Plan',
    spoken: 'Next time I want to try the two front steps.',
    written: 'Next visit: begin stair training on the two front steps.',
  },
] as const;
