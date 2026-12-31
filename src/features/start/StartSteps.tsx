const steps = [
  {
    title: 'See it with us',
    text: 'We open Scripta with sample patients and follow a case from referral to payslip.',
  },
  {
    title: 'Set it up your way',
    text: 'Your agencies, note templates, disciplines, rates and who can see what.',
  },
  {
    title: 'Get your private link',
    text: 'Your team signs in and writes the first note.',
  },
] as const;

export function StartSteps() {
  return (
    <ol className="start-steps" data-reveal="steps">
      {steps.map(({ title, text }) => (
        <li key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  );
}
