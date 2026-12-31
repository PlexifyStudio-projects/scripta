import { Icon } from '@/components/ui/Icon/Icon';

interface HeaderSearchProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

/** El buscador de cada pantalla, arriba, junto a la marca. */
export function HeaderSearch({ label, value, onChange }: HeaderSearchProps) {
  return (
    <label className="ops-search">
      <Icon name="search" />
      <input
        type="search"
        aria-label={label}
        placeholder={label}
        value={value}
        onChange={(event) => {
          onChange(event.target.value);
        }}
      />
    </label>
  );
}
