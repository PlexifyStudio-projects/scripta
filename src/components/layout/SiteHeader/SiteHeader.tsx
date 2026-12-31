import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router';
import { Icon } from '@/components/ui/Icon/Icon';
import { Logo } from '@/components/ui/Logo/Logo';
import type { PageIcon, SitePage } from '@/config/pages';
import { emrPages, operationsPages, pages } from '@/config/pages';
import { site } from '@/config/site';

const groups: readonly {
  id: string;
  label: string;
  icon: PageIcon;
  pages: readonly SitePage[];
  /** Tarjeta destacada al lado de la lista */
  feature: { title: string; text: string; action: string; page: SitePage };
}[] = [
  {
    id: 'emr',
    label: 'The EMR',
    icon: 'chart',
    pages: [...emrPages, pages.teams],
    feature: {
      title: 'Write a sample note',
      text: 'Score a balance test, move between sections and sign.',
      action: 'Open the note',
      page: pages.notes,
    },
  },
  {
    id: 'operations',
    label: 'Operations',
    icon: 'board',
    pages: [pages.operations, ...operationsPages],
    feature: {
      title: 'Coming soon',
      text: 'Watch a case go from open to covered on a live map.',
      action: 'Take a look inside',
      page: pages.operations,
    },
  },
];

/**
 * Barra flotante, siempre arriba. En los móviles deja a la vista la demo y un botón que
 * despliega el resto de enlaces.
 */
export function SiteHeader() {
  const [open, setOpen] = useState<string | null>(null);
  // El menú desplegado de los móviles.
  const [sheet, setSheet] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const close = () => {
    setOpen(null);
    setSheet(false);
  };

  useEffect(() => {
    if (!open && !sheet) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(null);
      if (!open) setSheet(false);
      ref.current
        ?.querySelector<HTMLElement>(
          `[aria-controls="${open ? `menu-${open}` : 'main-menu'}"]`,
        )
        ?.focus();
    };
    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !ref.current?.contains(event.target)) {
        setOpen(null);
        setSheet(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [open, sheet]);

  return (
    <header ref={ref} className="site-header">
      <Link
        className="site-header__brand"
        translate="no"
        to={pages.home.path}
        viewTransition
        onClick={close}
      >
        <Logo />
        {site.name}
      </Link>
      <Link
        className="site-header__demo"
        to={pages.contact.path}
        viewTransition
        onClick={close}
      >
        Book a demo
      </Link>
      <button
        type="button"
        className="site-header__toggle"
        aria-label="Menu"
        aria-expanded={sheet}
        aria-controls="main-menu"
        onClick={() => {
          setOpen(null);
          setSheet(!sheet);
        }}
      >
        <span aria-hidden="true" />
      </button>
      <nav
        id="main-menu"
        className="site-header__nav"
        aria-label="Main"
        data-open={sheet}
      >
        {groups.map(({ id, label, icon, pages: links, feature }) => (
          <div key={id} className="site-header__group">
            <button
              type="button"
              className="site-header__item"
              aria-expanded={open === id}
              aria-controls={`menu-${id}`}
              onClick={() => {
                setOpen(open === id ? null : id);
              }}
            >
              <span className="site-header__symbol">
                <Icon name={icon} />
              </span>
              {label}
              <svg className="site-header__chevron" viewBox="0 0 12 8" aria-hidden="true">
                <path d="M1.5 1.5 6 6l4.5-4.5" />
              </svg>
            </button>
            <div id={`menu-${id}`} className="site-header__menu" hidden={open !== id}>
              <ul>
                {links.map(({ path, label: name, description, icon: symbol }) => (
                  <li key={path}>
                    <NavLink
                      className="site-header__link"
                      end
                      to={path}
                      viewTransition
                      onClick={close}
                    >
                      <span className="site-header__tile">
                        <Icon name={symbol} />
                      </span>
                      <span>
                        {name}
                        <span className="site-header__about">{description}</span>
                      </span>
                    </NavLink>
                  </li>
                ))}
              </ul>
              <Link
                className="site-header__feature"
                to={feature.page.path}
                viewTransition
                onClick={close}
              >
                <strong>{feature.title}</strong>
                <span>{feature.text}</span>
                <span className="site-header__action">{feature.action}</span>
              </Link>
            </div>
          </div>
        ))}
        <NavLink
          className="site-header__item"
          to={pages.included.path}
          viewTransition
          onClick={close}
        >
          <span className="site-header__symbol">
            <Icon name="list" />
          </span>
          What’s included
        </NavLink>
        <NavLink
          className="site-header__item site-header__item--main"
          to={pages.contact.path}
          viewTransition
          onClick={close}
        >
          <span className="site-header__symbol">
            <Icon name="calendar" />
          </span>
          Book a demo
        </NavLink>
      </nav>
    </header>
  );
}
