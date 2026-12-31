import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import type { IconName } from '@/components/ui/Icon/Icon';
import { Fit } from '@/components/ui/Fit/Fit';
import { Icon } from '@/components/ui/Icon/Icon';
import { Logo } from '@/components/ui/Logo/Logo';
import { site } from '@/config/site';

export interface SuiteScreen {
  label: string;
  title: string;
  icon: IconName;
  content: ReactNode;
}

interface SuiteWindowProps<Name extends string> {
  label: string;
  screens: Record<Name, SuiteScreen>;
  initial: Name;
}

/** Ventana de Scripta con su menú. Se puede recorrer entera. */
export function SuiteWindow<Name extends string>({
  label,
  screens,
  initial,
}: SuiteWindowProps<Name>) {
  const [view, setView] = useState(initial);
  const menuRef = useRef<HTMLDivElement>(null);

  // En el móvil el menú se desliza: la pantalla abierta siempre queda a la vista.
  useEffect(() => {
    const center = () => {
      const menu = menuRef.current;
      const open = menu?.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (menu && open)
        menu.scrollLeft =
          open.offsetLeft - menu.offsetLeft - (menu.clientWidth - open.offsetWidth) / 2;
    };
    center();
    // Al llegar la tipografía, los nombres cambian de ancho.
    if ('fonts' in document) void document.fonts.ready.then(center);
  }, [view]);

  const names = Object.keys(screens) as Name[];
  const { title, content } = screens[view];

  return (
    <Fit width={900} height={552}>
      <div className="suite" role="group" aria-label={label}>
        <div className="suite__side">
          <p className="suite__brand" translate="no">
            <Logo />
            <span>{site.name}</span>
          </p>
          <div ref={menuRef} className="suite__menu">
            {names.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={name === view}
                onClick={() => {
                  setView(name);
                }}
              >
                <Icon name={screens[name].icon} />
                <span>{screens[name].label}</span>
              </button>
            ))}
          </div>
          <p className="suite__user">
            <span className="suite__initials">RV</span> <span>Renata Vale</span>
          </p>
        </div>
        <div className="suite__main">
          <p className="suite__title">{title}</p>
          <div key={view} className="suite__view">
            {content}
          </div>
        </div>
      </div>
    </Fit>
  );
}
