import React, { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import Bar from './parts/Bar';
import Cover from './parts/Cover';
import Footer from './parts/Footer';
import { ScrollTrigger } from './motion';
import { find, SILVER, SITE_URL } from './pages/list';
import { projects } from './data/projects';
import { still } from './scene/state';
import About from './pages/About';
import Contact from './pages/Contact';
import Experience from './pages/Experience';
import Home from './pages/Home';
import Lost from './pages/Lost';
import Project from './pages/Project';
import Work from './pages/Work';

const screens = { '/': Home, '/work': Work, '/about': About, '/experience': Experience, '/contact': Contact };

const App = ({ path: first }) => {
  const [page, setPage] = useState(() => find(first));
  const cover = useRef(null);
  const busy = useRef(false);
  const here = useRef(page.path);

  const change = useCallback(async (path, { back = false, top = 0 } = {}) => {
    const next = find(path);
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    busy.current = true;
    if (!calm) await cover.current.hide(next.name, next.colour ?? SILVER, back);
    here.current = next.path;
    flushSync(() => setPage(next));
    document.title = next.title;
    document.querySelector('meta[name=description]')?.setAttribute('content', next.description);
    document.querySelector('link[rel=canonical]')?.setAttribute('href', SITE_URL + next.path);
    scrollTo({ top, behavior: 'instant' });
    ScrollTrigger.refresh();
    scrollTo({ top, behavior: 'instant' });
    document.querySelector('main h1')?.focus({ preventScroll: true });
    if (!calm) cover.current.show(back);
    busy.current = false;
    // Back was pressed again while the cover was closing.
    if (find(location.pathname).path !== here.current) change(location.pathname, { back: true, top: history.state?.top ?? 0 });
  }, []);

  useEffect(() => {
    history.scrollRestoration = 'manual';
    const click = (event) => {
      const link = event.target.closest?.('a[href]');
      if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (link.target || link.origin !== location.origin || link.hash || /\.\w+$/.test(link.pathname)) return;
      event.preventDefault();
      if (busy.current) return;
      if (link.pathname === location.pathname) { scrollTo({ top: 0, behavior: 'smooth' }); return; }
      history.replaceState({ top: scrollY }, '');
      history.pushState({ top: 0 }, '', link.pathname);
      change(link.pathname);
    };
    const travel = (event) => { if (!busy.current && !location.hash) change(location.pathname, { back: true, top: event.state?.top ?? 0 }); };
    const leave = () => history.replaceState({ top: scrollY }, '');
    document.addEventListener('click', click);
    addEventListener('popstate', travel);
    addEventListener('pagehide', leave);
    if (history.state?.top) scrollTo({ top: history.state.top, behavior: 'instant' });
    return () => { document.removeEventListener('click', click); removeEventListener('popstate', travel); removeEventListener('pagehide', leave); };
  }, [change]);

  useEffect(() => {
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.documentElement.classList.add('ready');
    still(page.path, projects.findIndex((p) => p.slug === page.slug));
  }, [page]);

  // Over a light section the bar takes that section's colour and turns its text black.
  useEffect(() => {
    const root = document.documentElement;
    const under = new Set();
    const watch = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => (isIntersecting ? under.add(target) : under.delete(target)));
      const top = [...under].at(-1);
      root.classList.toggle('bar-ink', Boolean(top));
      if (top) root.style.setProperty('--under', getComputedStyle(top.dataset.tone === 'true' && top.firstElementChild.classList.contains('job-sheet') ? top.firstElementChild : top).backgroundColor);
    }, { rootMargin: '-36px 0px -100% 0px' });
    document.querySelectorAll('[data-tone]').forEach((node) => watch.observe(node));
    return () => { watch.disconnect(); root.classList.remove('bar-ink'); };
  }, [page]);

  const Screen = page.slug ? Project : screens[page.path] ?? Lost;
  return (
    <>
      <a className="skip" href="#main">Skip to the page</a>
      <Bar path={page.path} />
      <main id="main" key={page.path} tabIndex={-1}><Screen slug={page.slug} /></main>
      <Footer key={`foot-${page.path}`} />
      <Cover ref={cover} />
    </>
  );
};
export default App;
