import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo, sections } from '../data/mock';
import { ExtrudedName } from './three/Extras';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="overflow-hidden border-t border-rule bg-paper">
      <ExtrudedName text={personalInfo.shortName} />
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-3xl leading-tight text-ink">{personalInfo.name}</p>
            <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed text-ink-muted">
              Full-Stack Developer and CSE undergraduate at LNMIIT Jaipur, building AI-assisted web
              products and contributing to open source.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="label">Sections</p>
            <ul className="mt-4 space-y-2.5">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-[0.95rem] text-ink-muted transition-colors hover:text-accent"
                  >
                    {section.nav}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="label">Elsewhere</p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="rounded-full border border-rule p-2.5 text-ink-muted transition-colors hover:border-accent/60 hover:text-accent"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="rounded-full border border-rule p-2.5 text-ink-muted transition-colors hover:border-accent/60 hover:text-accent"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Send an email"
                className="rounded-full border border-rule p-2.5 text-ink-muted transition-colors hover:border-accent/60 hover:text-accent"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-rule pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="label">
            {year} {personalInfo.name}
          </p>
          <p className="label">React · Tailwind CSS · Vercel</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
