import React, { useCallback, useEffect, useState } from 'react';
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react';
import { personalInfo, sections } from '../data/mock';

const STORAGE_KEY = 'lm-theme';

const getInitialTheme = () => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'dark' || stored === 'light') return stored;
  } catch (error) {
    /* storage unavailable, fall through to the media query */
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const Navbar = () => {
  const [theme, setTheme] = useState(getInitialTheme);
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState('work');

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch (error) {
      /* nothing to persist to, the class is already applied */
    }
  }, [theme]);

  // Highlight the section currently under the top of the viewport.
  useEffect(() => {
    const ids = sections.map((section) => section.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry) => setActive(entry.target.id));
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );

    ids
      .map((id) => document.getElementById(id))
      .filter(Boolean)
      .forEach((node) => observer.observe(node));

    return () => observer.disconnect();
  }, []);

  const go = useCallback((event, id) => {
    event.preventDefault();
    const node = document.getElementById(id);
    if (node) node.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setIsOpen(false);
  }, []);

  return (
    <>
      <a
        href="#work"
        onClick={(event) => go(event, 'work')}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:text-on-accent"
      >
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5">
        <nav
          aria-label="Primary"
          className="mx-auto flex max-w-5xl items-center gap-3 rounded-full border border-rule/70 bg-surface/85 px-4 py-2.5 backdrop-blur-xl sm:px-5"
          style={{ boxShadow: 'var(--shadow-card)' }}
        >
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setIsOpen(false);
            }}
            className="font-display text-lg tracking-tight text-ink"
          >
            {personalInfo.initials}
          </a>

          <ul className="mx-auto hidden items-center gap-1 md:flex">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={(event) => go(event, section.id)}
                  aria-current={active === section.id ? 'true' : undefined}
                  className={`rounded-full px-3.5 py-2 text-sm transition-colors duration-200 lg:px-4 ${
                    active === section.id
                      ? 'bg-paper-alt text-ink'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {section.nav}
                </a>
              </li>
            ))}
          </ul>

          <div className="ml-auto flex items-center gap-2 md:ml-0">
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-medium text-on-accent transition-all duration-200 hover:brightness-110 sm:inline-flex"
            >
              Resume
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="rounded-full p-2 text-ink-muted transition-colors duration-200 hover:bg-paper-alt hover:text-ink"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              className="rounded-full p-2 text-ink-muted transition-colors duration-200 hover:bg-paper-alt hover:text-ink md:hidden"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {isOpen && (
          <div
            className="mx-auto mt-2 max-w-5xl overflow-hidden rounded-3xl border border-rule/70 bg-surface/95 p-2 backdrop-blur-xl md:hidden"
            style={{ boxShadow: 'var(--shadow-card)' }}
          >
            <ul>
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    onClick={(event) => go(event, section.id)}
                    className="flex items-baseline gap-3 rounded-2xl px-4 py-3 text-ink-muted transition-colors hover:bg-paper-alt hover:text-ink"
                  >
                    <span className="font-mono text-[0.62rem] text-accent">{section.number}</span>
                    {section.nav}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 flex items-center justify-center gap-1.5 rounded-2xl bg-accent px-4 py-3 text-sm font-medium text-on-accent"
            >
              Resume
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </header>
    </>
  );
};

export default Navbar;
