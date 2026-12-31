import { Link, useLocation } from 'react-router';
import { ButtonLink } from '@/components/ui/Button/ButtonLink';
import { Icon } from '@/components/ui/Icon/Icon';
import { Logo } from '@/components/ui/Logo/Logo';
import { LOGO_STROKE } from '@/components/ui/Logo/logoStroke';
import { SplitText } from '@/components/ui/SplitText/SplitText';
import { emrPages, operationsPages, pages } from '@/config/pages';
import { site } from '@/config/site';

const groups = [
  { title: 'The EMR', links: emrPages },
  { title: 'Operations', links: [pages.operations, ...operationsPages] },
  { title: 'Scripta', links: [pages.home, pages.teams, pages.included, pages.contact] },
] as const;

export function SiteFooter() {
  const { pathname } = useLocation();
  const onContact = pathname.replace(/\/$/, '') === pages.contact.path;

  return (
    <footer className="site-footer">
      {!onContact && (
        <section className="site-footer__invite">
          <svg viewBox="8 4 24 29" aria-hidden="true">
            <path pathLength={1} d={LOGO_STROKE} />
          </svg>
          <h2>
            <SplitText>Bring a real day. We’ll run it in Scripta.</SplitText>
          </h2>
          <div className="site-footer__ask" data-reveal="rise">
            <p>
              Tell us how your team works. You’ll see your own week, with sample patients.
            </p>
            <ButtonLink variant="inverse" to={pages.contact.path}>
              Book a demo
            </ButtonLink>
          </div>
        </section>
      )}
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <Link to={pages.home.path} translate="no">
            <Logo />
            {site.name}
          </Link>
          <p>The EMR for physical, occupational and speech therapy at home.</p>
          <a className="site-footer__reach" href={site.phoneHref}>
            <Icon name="phone" />
            {site.phone}
          </a>
          <a className="site-footer__reach" href={`mailto:${site.email}`}>
            <Icon name="mail" />
            {site.email}
          </a>
        </div>
        <nav className="site-footer__nav" aria-label="All pages">
          {groups.map(({ title, links }) => (
            <div key={title}>
              <h2>{title}</h2>
              <ul>
                {links.map(({ path, label }) => (
                  <li key={path}>
                    <Link to={path} viewTransition>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <p className="site-footer__note">
          Every patient, therapist, visit and number on this site is invented. Map shapes
          from the U.S. Census Bureau.
        </p>
      </div>
    </footer>
  );
}
