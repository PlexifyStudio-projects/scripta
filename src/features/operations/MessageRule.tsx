import { useId, useState } from 'react';

const rules = [
  {
    name: 'A new therapist joins',
    when: 'As soon as they’re on the list',
    message:
      'Hi Ada, welcome to the team! We’ll text you when we have PT patients near Pasadena.',
  },
  {
    name: 'Someone comes back from a break',
    when: 'The day they return',
    message: 'Welcome back, Pablo! Are you ready to take new patients this week?',
  },
  {
    name: 'A document is about to expire',
    when: 'Days before the date, as many as you set',
    message: 'Hi Leon, your CPR card expires soon. Could you send us the new one?',
  },
  {
    name: 'A visit is coming up',
    when: 'Hours or days before the visit',
    message: 'Reminder: Joel has a visit with E. Marchetti tomorrow at 10:30 am.',
  },
] as const;

export function MessageRule() {
  const name = useId();
  const [selected, setSelected] = useState(0);
  const rule = rules[selected] ?? rules[0];

  return (
    <div className="message-rule">
      <fieldset className="message-rule__rules">
        <legend>When this happens</legend>
        {rules.map((item, index) => (
          <label key={item.name} className="message-rule__option">
            <input
              type="radio"
              name={name}
              checked={index === selected}
              onChange={() => {
                setSelected(index);
              }}
            />
            {item.name}
          </label>
        ))}
      </fieldset>
      <div className="message-rule__phone" aria-live="polite">
        <p className="message-rule__when">{rule.when}</p>
        <p key={rule.name} className="message-rule__bubble">
          {rule.message}
        </p>
      </div>
    </div>
  );
}
