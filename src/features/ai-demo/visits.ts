export interface Phrase {
  /** Lo que dice la terapeuta */
  said: string;
  /** Apartado de la nota al que va y cómo queda escrito */
  section: string;
  written: string;
}
export interface SampleVisit {
  code: 'pt' | 'ot' | 'st';
  name: string;
  note: string;
  patient: string;
  phrases: readonly Phrase[];
}

/** Visitas inventadas. La demostración las reproduce; no graba a quien mira. */
export const visits: readonly SampleVisit[] = [
  {
    code: 'pt',
    name: 'A sore knee',
    note: 'PT follow up',
    patient: 'Alvarado, Rosalind',
    phrases: [
      {
        said: 'So she slept better, the knee is about a two today,',
        section: 'Subjective',
        written: 'Patient reports improved sleep. Left knee pain 2/10.',
      },
      {
        said: 'pressure was one twenty-eight over seventy-six.',
        section: 'Vital signs',
        written: 'BP 128/76 mmHg.',
      },
      {
        said: 'We walked to the mailbox and back, maybe a hundred and fifty feet with the walker, I just stayed close.',
        section: 'Gait',
        written:
          'Ambulated 150 feet with a walker and standby assistance, to the mailbox and back.',
      },
      {
        said: 'Oh, and she did ten sit to stands, no hands!',
        section: 'Transfers',
        written: 'Sit to stand ×10 without upper extremity support.',
      },
      {
        said: 'Next time we try the front steps.',
        section: 'Plan',
        written: 'Begin stair training on the front steps next visit.',
      },
    ],
  },
  {
    code: 'ot',
    name: 'A shower on their own',
    note: 'OT follow up',
    patient: 'Linden, Vera',
    phrases: [
      {
        said: 'She told me she finally showered without her daughter,',
        section: 'Subjective',
        written: 'Patient reports showering without assistance from her daughter.',
      },
      {
        said: 'she used the chair and the grab bar, I didn’t have to touch her.',
        section: 'Bathing',
        written: 'Modified independent with shower chair and grab bar.',
      },
      {
        said: 'Shirt is easy now, socks still need the sock aid.',
        section: 'Dressing',
        written:
          'Upper body: independent. Lower body: modified independent with sock aid.',
      },
      {
        said: 'Right hand grip is stronger, twenty-two pounds.',
        section: 'Strength',
        written: 'Right grip strength 22 lb, improved.',
      },
      {
        said: 'Let’s work on the kitchen next, she wants to make her own coffee.',
        section: 'Plan',
        written: 'Progress to simple meal preparation. Patient goal: make coffee.',
      },
    ],
  },
  {
    code: 'st',
    name: 'Safer swallowing',
    note: 'ST follow up',
    patient: 'Vandell, Otto',
    phrases: [
      {
        said: 'His wife says he only coughed once at dinner this week,',
        section: 'Subjective',
        written: 'Spouse reports one episode of coughing at meals this week.',
      },
      {
        said: 'we did the thickened water, ten sips, no cough at all.',
        section: 'Swallowing',
        written: 'Nectar-thick liquids: 10 of 10 trials without signs of aspiration.',
      },
      {
        said: 'He remembered to tuck his chin eight times out of ten.',
        section: 'Strategies',
        written: 'Chin tuck used independently in 8 of 10 trials.',
      },
      {
        said: 'I showed his wife how to thicken the coffee.',
        section: 'Education',
        written: 'Spouse instructed in thickening liquids. Return demonstration done.',
      },
      {
        said: 'Next visit we try soft foods.',
        section: 'Plan',
        written: 'Trial of soft solids next visit.',
      },
    ],
  },
];
