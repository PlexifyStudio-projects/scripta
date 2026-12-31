import { useId, useState } from 'react';

const levels = [
  { name: 'People only', text: 'The assistant writes nothing, not even drafts.' },
  {
    name: 'It drafts, you send',
    text: 'Every message is ready to go, and none leaves without your approval.',
  },
  { name: 'It asks first', text: 'It can act, but it checks with you each time.' },
  {
    name: 'It handles the routine',
    text: 'It confirms receipt to the agency as soon as there is coverage. Committing a therapist still goes through you.',
  },
] as const;

export function Autonomy() {
  const name = useId();
  const [selected, setSelected] = useState(1);

  return (
    <fieldset className="autonomy">
      <legend>How much should it do alone?</legend>
      {levels.map((level, index) => (
        <label key={level.name} className="autonomy__level">
          <input
            type="radio"
            name={name}
            checked={index === selected}
            onChange={() => {
              setSelected(index);
            }}
          />
          <span>
            <strong>{level.name}</strong>
            {level.text}
          </span>
        </label>
      ))}
    </fieldset>
  );
}
