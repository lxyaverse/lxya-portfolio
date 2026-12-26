import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { nav, person } from '../data/site';

const toggleTheme = () => {
  const root = document.documentElement;
  const theme = root.classList.toggle('dark') ? 'dark' : 'light';
  try {
    window.localStorage.setItem('lm-theme', theme);
  } catch (error) {
    // Storage can be blocked; the theme still changes for this visit.
  }
};

const linkStyle =
  'flex min-h-[44px] items-center text-small underline-offset-8 hover:underline aria-[current=page]:text-rust aria-[current=page]:underline';

const Header = () => {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const close = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);

  return (
    <header className="sticky top-0 z-20 border-b border-rule bg-paper">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6">
        <Link to="/" className="flex min-h-[64px] items-center font-display text-subhead">
          {person.name}
        </Link>

        <div className="flex items-center gap-2 sm:order-last">
          <button
            type="button"
            onClick={toggleTheme}
            className="js-only grid h-11 w-11 place-items-center text-muted hover:text-ink"
            aria-label="Switch between light and dark theme"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
              <circle cx="10" cy="10" r="7.5" />
              <path d="M10 2.5a7.5 7.5 0 0 1 0 15z" fill="currentColor" stroke="none" />
            </svg>
          </button>
          <button
            ref={button}
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="site-nav"
            className="js-only min-h-[44px] px-2 text-small underline-offset-8 hover:underline sm:hidden"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>

        <nav
          id="site-nav"
          aria-label="Main"
          className={`${open ? 'block' : 'hidden'} w-full border-t border-rule py-2 sm:ml-auto sm:block sm:w-auto sm:border-0 sm:py-0`}
        >
          <ul className="sm:flex sm:gap-8">
            {nav.map(({ to, label }) => (
              <li key={to}>
                <NavLink to={to} className={linkStyle}>
                  {label}
                </NavLink>
              </li>
            ))}
            <li>
              <a href={person.resume} target="_blank" rel="noopener noreferrer" className={linkStyle}>
                Resume
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
