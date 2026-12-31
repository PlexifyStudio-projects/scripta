import { useState } from 'react';
import { Link } from 'react-router';
import { ButtonLink } from '@/components/ui/Button/ButtonLink';
import { Glyph } from '@/components/ui/Glyph/Glyph';
import { Icon } from '@/components/ui/Icon/Icon';
import type { PageKey } from '@/config/pages';
import { pages } from '@/config/pages';
import { site } from '@/config/site';

const groups: readonly { title: string; links: readonly PageKey[] }[] = [
  {
    title: 'The EMR',
    links: [
      'patients',
      'scheduling',
      'notes',
      'dictation',
      'orders',
      'billing',
      'security',
    ],
  },
  {
    title: 'Operations',
    links: [
      'operations',
      'opsMap',
      'opsStaffing',
      'opsRestaff',
      'opsMessages',
      'opsReports',
    ],
  },
  { title: 'Scripta', links: ['home', 'teams', 'included', 'contact'] },
];

/**
 * El cierre de cada página: cómo hablar con nosotros, todas las páginas con su icono y el
 * nombre firmado sobre su línea. Al pasar por un enlace, la firma toma su color.
 */
export function SiteFooter() {
  const [lit, setLit] = useState<PageKey>();
  const clear = () => {
    setLit(undefined);
  };

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <h2>The EMR for physical, occupational and speech therapy at home.</h2>
          <ButtonLink to={pages.contact.path}>Book a demo</ButtonLink>
        </div>
        <nav className="site-footer__nav" aria-label="All pages">
          {groups.map(({ title, links }) => (
            <div key={title}>
              <h2>{title}</h2>
              <ul>
                {links.map((key) => (
                  <li key={key}>
                    <Link
                      to={pages[key].path}
                      viewTransition
                      data-glyph={key}
                      data-lit="true"
                      onPointerEnter={() => {
                        setLit(key);
                      }}
                      onPointerLeave={clear}
                      onFocus={() => {
                        setLit(key);
                      }}
                      onBlur={clear}
                    >
                      <Glyph name={key} />
                      {pages[key].label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="site-footer__sign" data-glyph={lit}>
          <p translate="no">{site.name}</p>
          <address>
            <a href={site.phoneHref}>
              <Icon name="phone" />
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`}>
              <Icon name="mail" />
              {site.email}
            </a>
          </address>
        </div>
        <p className="site-footer__note">
          Every patient, therapist, visit and number on this site is invented. Map shapes
          from the U.S. Census Bureau.
        </p>
      </div>
    </footer>
  );
}
