import { Link } from 'react-router';
import { Icon } from '@/components/ui/Icon/Icon';
import type { Module } from '@/features/ops/modules';
import type { OpsView } from '@/features/ops/OpsWindow';

interface ModuleRowProps {
  module: Module;
  onOpen: (view: OpsView) => void;
  onClose: () => void;
}

/** Un módulo de «All»: abre su pantalla, lleva a su página o está con candado. */
export function ModuleRow({ module, onOpen, onClose }: ModuleRowProps) {
  const { name, note, icon, count, view, page } = module;
  const content = (
    <>
      <Icon name={icon} />
      <span>
        <strong>{name}</strong>
        <small>{note}</small>
      </span>
      {count && <em>{count}</em>}
    </>
  );
  if (view)
    return (
      <button
        type="button"
        className="module"
        onClick={() => {
          onOpen(view);
        }}
      >
        {content}
      </button>
    );
  if (page)
    return (
      <Link className="module" to={page.path} onClick={onClose}>
        {content}
      </Link>
    );
  return (
    <div className="module" data-locked>
      <Icon name={icon} />
      <span>
        <strong>{name}</strong>
        <small>{note}</small>
      </span>
      <Icon name="lock" />
    </div>
  );
}
