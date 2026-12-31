import { useEffect } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router';
import { PageThread } from '@/components/layout/PageThread/PageThread';
import { SiteFooter } from '@/components/layout/SiteFooter/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader/SiteHeader';
import { findPage, notFoundTitle } from '@/config/pages';
import { useReveal } from '@/hooks/useReveal';
import { startSmoothScroll } from '@/utils/smoothScroll';
import { warmUp } from '@/utils/warmUp';

export function SiteLayout() {
  const { pathname } = useLocation();
  useReveal();

  useEffect(() => {
    if (!document.documentElement.classList.contains('motion')) return;
    return startSmoothScroll();
  }, []);

  useEffect(() => {
    if (document.documentElement.classList.contains('motion')) return warmUp();
    return undefined;
  }, [pathname]);

  useEffect(() => {
    document.title = findPage(pathname)?.title ?? notFoundTitle;
  }, [pathname]);

  return (
    <div className="site-layout">
      <a className="site-layout__skip" href="#content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="content" className="site-layout__main" tabIndex={-1}>
        <Outlet />
        <PageThread key={pathname} />
      </main>
      <SiteFooter />
      <ScrollRestoration
        getKey={({ key, pathname }) => (key === 'default' ? pathname : key)}
      />
    </div>
  );
}
