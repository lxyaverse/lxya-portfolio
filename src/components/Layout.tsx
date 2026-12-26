import { useEffect, useLayoutEffect, useRef } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { prepareOnFirstMove } from '../lib/figureFlight';
import { applyMeta, metaFor } from '../lib/meta';
import Footer from './Footer';
import Header from './Header';

const Layout = () => {
  const { pathname } = useLocation();
  const previous = useRef(pathname);

  // Marks that the visitor has moved, which switches on the page fade.
  const moved = previous.current !== pathname || undefined;
  useLayoutEffect(() => {
    if (moved) document.documentElement.dataset.moved = '';
  }, [moved]);

  useEffect(prepareOnFirstMove, []);

  // After moving to another page: update the tags and hand focus to the new heading.
  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    applyMeta(metaFor(pathname));
    document.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-30 focus:rounded focus:bg-rust focus:px-4 focus:py-2 focus:text-on-rust"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" key={pathname}>
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
      <Analytics />
    </>
  );
};

export default Layout;
