import React, { useEffect, useRef, useState } from 'react';
import { person } from '../data/site';
import { gsap } from '../motion';
import { Letters, Out } from './Text';
import Music from './Music';
import { projects } from '../data/projects';
import { S } from '../scene/state';

export const links = [['/', 'Home'], ['/about', 'About'], ['/work', 'Work'], ['/experience', 'Experience'], ['/contact', 'Contact']];

/** In the open menu the core answers the link you are on. */
const core = { x: 0.8, y: 0.5, size: 0.56, open: 0.14, focus: 0, spin: 1, lines: 0.5, dim: 1, band: 0, globe: 0, field: 0, far: 0, tied: 0 };
const poses = {
  '/': { open: 0.05 },
  '/about': { open: 0.05, size: 0.4, globe: 1 },
  '/work': { open: 0.55, size: 0.5, focus: 1 },
  '/experience': { x: 0.85, y: 0.42, open: 0.05, size: 0.4, band: 1 },
  '/contact': { open: 1.1, size: 0.46 },
};
const lean = (to, projectNow) => {
  if (to === '/work') Object.assign(S, { piece: projectNow, tint: projectNow }); else S.tint = -1;
  gsap.to(S, { ...core, ...poses[to], duration: 0.9, ease: 'expo.out', overwrite: true });
};

const Bar = ({ path }) => {
  const [open, setOpen] = useState(false);
  const menu = useRef(null);
  const button = useRef(null);
  const first = useRef(true);
  const kept = useRef(null); // where the page had the core before the menu took it
  const turn = useRef(0);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (first.current) { first.current = false; return undefined; }
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const time = calm ? 0 : 1;
    document.documentElement.classList.toggle('menu-open', open);
    document.querySelectorAll('main, footer').forEach((node) => { node.inert = open; });
    const line = gsap.timeline();
    const withCore = !calm && matchMedia('(min-width: 56rem)').matches;
    if (open) {
      if (withCore) {
        kept.current = { path, pose: { ...S } };
        document.documentElement.classList.add('menu-core');
        lean(path.startsWith('/work') ? '/work' : poses[path] ? path : '/', turn.current);
      }
      line.set(menu.current, { visibility: 'visible' })
        .fromTo(menu.current, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7 * time, ease: 'expo.inOut' })
        .fromTo(menu.current.querySelectorAll('.menu-list .ch > span'), { yPercent: 110 }, { yPercent: 0, duration: 0.7 * time, stagger: 0.012, ease: 'expo.out' }, 0.32 * time)
        .fromTo(menu.current.querySelectorAll('.menu-foot > *'), { opacity: 0 }, { opacity: 1, duration: 0.4 * time, stagger: 0.05 }, 0.6 * time);
    } else {
      const { path: from, pose } = kept.current ?? {};
      if (pose && from === path) { S.tint = pose.tint; S.piece = pose.piece; gsap.to(S, { ...pose, duration: 0.7, ease: 'expo.out', overwrite: true }); }
      kept.current = null;
      line.call(() => document.documentElement.classList.remove('menu-core'), [], 0.32 * time);
      line.to(menu.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.5 * time, ease: 'expo.inOut' }, 0).set(menu.current, { visibility: 'hidden' });
    }
    const keys = (event) => { if (event.key === 'Escape') { setOpen(false); button.current.focus(); } };
    if (open) addEventListener('keydown', keys);
    return () => { removeEventListener('keydown', keys); line.progress(1); };
  }, [open]);

  const point = (to) => { if (!kept.current) return; turn.current = (turn.current + 1) % projects.length; lean(to, turn.current); };

  return (
    <>
      <header className="bar">
        <a className="bar-name" href="/" aria-label="Lakshya Mittal, home">Lakshya Mittal</a>
        <nav className="bar-links" aria-label="Main">
          {links.slice(1).map(([to, label]) => (
            <a key={to} href={to} aria-current={path === to ? 'page' : path.startsWith(`${to}/`) ? 'true' : undefined}><span data-text={label}>{label}</span></a>
          ))}
        </nav>
        <Music />
        <button ref={button} type="button" className="menu-button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <i aria-hidden="true" /><span>{open ? 'Close' : 'Menu'}</span>
        </button>
      </header>
      <div id="menu" className="menu" ref={menu}>
        <nav aria-label="Full menu">
          <ul className="menu-list">
            {links.map(([to, label]) => (
              <li key={to}><a href={to} aria-label={label} aria-current={path === to ? 'page' : undefined} onPointerEnter={() => point(to)} onFocus={() => point(to)} onClick={() => { if (path === to) setOpen(false); }}><Letters>{label}</Letters></a></li>
            ))}
          </ul>
        </nav>
        <p className="menu-foot">
          <a className="link" href={`mailto:${person.email}`}>{person.email}</a>
          <Out href={person.github}>GitHub</Out>
          <Out href={person.linkedin}>LinkedIn</Out>
          <Out href={person.resume}>Resume</Out>
        </p>
      </div>
    </>
  );
};
export default Bar;
