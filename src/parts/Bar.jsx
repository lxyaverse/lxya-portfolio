import React, { useEffect, useRef, useState } from 'react';
import { person } from '../data/site';
import { gsap } from '../motion';
import { Letters, Out } from './Text';
import Music from './Music';

export const links = [['/', 'Home'], ['/about', 'About'], ['/work', 'Work'], ['/experience', 'Experience'], ['/contact', 'Contact']];

const Bar = ({ path }) => {
  const [open, setOpen] = useState(false);
  const menu = useRef(null);
  const button = useRef(null);
  const first = useRef(true);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (first.current) { first.current = false; return undefined; }
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const time = calm ? 0 : 1;
    document.documentElement.classList.toggle('menu-open', open);
    document.querySelectorAll('main, footer').forEach((node) => { node.inert = open; });
    const line = gsap.timeline();
    if (open) {
      line.set(menu.current, { visibility: 'visible' })
        .fromTo(menu.current, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7 * time, ease: 'expo.inOut' })
        .fromTo(menu.current.querySelectorAll('.menu-list .ch > span'), { yPercent: 110 }, { yPercent: 0, duration: 0.7 * time, stagger: 0.012, ease: 'expo.out' }, 0.32 * time)
        .fromTo(menu.current.querySelectorAll('.menu-foot > *'), { opacity: 0 }, { opacity: 1, duration: 0.4 * time, stagger: 0.05 }, 0.6 * time);
    } else {
      line.to(menu.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.5 * time, ease: 'expo.inOut' }).set(menu.current, { visibility: 'hidden' });
    }
    const keys = (event) => { if (event.key === 'Escape') { setOpen(false); button.current.focus(); } };
    if (open) addEventListener('keydown', keys);
    return () => { removeEventListener('keydown', keys); line.progress(1); };
  }, [open]);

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
              <li key={to}><a href={to} aria-label={label} aria-current={path === to ? 'page' : undefined} onClick={() => { if (path === to) setOpen(false); }}><Letters>{label}</Letters></a></li>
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
