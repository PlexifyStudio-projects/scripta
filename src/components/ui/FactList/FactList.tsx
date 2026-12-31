interface FactListProps {
  items: readonly { name: string; detail: string }[];
}

export function FactList({ items }: FactListProps) {
  return (
    <dl className="fact-list">
      {items.map(({ name, detail }) => (
        <div key={name} className="fact-list__item">
          <dt>{name}</dt>
          <dd>{detail}</dd>
        </div>
      ))}
    </dl>
  );
}
