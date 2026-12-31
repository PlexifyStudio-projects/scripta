export interface TestItem {
  id: string;
  label: string;
  options: readonly string[];
}

/** Primeros apartados de la parte de equilibrio de la escala Tinetti, como en la nota. */
export const balanceItems: readonly TestItem[] = [
  {
    id: 'sitting',
    label: '1. Sitting balance',
    options: ['Leans or slides in chair', 'Steady, safe'],
  },
  {
    id: 'rises',
    label: '2. Rises from chair',
    options: ['Unable without help', 'Able, uses arms', 'Able without using arms'],
  },
  {
    id: 'attempts',
    label: '3. Attempts to rise',
    options: ['Unable without help', 'Able, more than 1 attempt', 'Able, 1 attempt'],
  },
  {
    id: 'standing',
    label: '4. Immediate standing balance',
    options: ['Unsteady', 'Steady with walker or support', 'Steady without support'],
  },
];

export type Answers = Readonly<Record<string, number>>;

export function scoreTest(items: readonly TestItem[], answers: Answers) {
  return {
    score: items.reduce((sum, { id }) => sum + (answers[id] ?? 0), 0),
    max: items.reduce((sum, { options }) => sum + options.length - 1, 0),
    answered: items.filter(({ id }) => answers[id] !== undefined).length,
  };
}
