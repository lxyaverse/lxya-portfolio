import React from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { projects } from '../data/mock';

const Work = () => {
  return (
    <section id="work" className="relative overflow-hidden bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          number="01"
          label="Work"
          title="Things I built"
          watermark="Work"
          intro="Two products carried past the prototype stage: one moves money between strangers, the other tells a student whether they can afford the thing in their cart."
        />

        <div className="mt-14 grid gap-6 sm:mt-16 lg:grid-cols-2">
          {projects.map((project, i) => (
            <article
              key={project.id}
              className="reveal card-paper group flex flex-col p-7 transition-transform duration-500 sm:p-9"
              style={{ transform: `rotate(${i % 2 === 0 ? '-0.5' : '0.5'}deg)` }}
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-display text-4xl leading-none text-ink-faint/60">{project.index}</span>
                <span className="label">{project.year}</span>
              </div>

              <h3 className="mt-6 font-display text-3xl leading-tight text-ink">{project.title}</h3>
              <p className="label mt-2">{project.subtitle}</p>

              <p className="mt-5 text-base leading-relaxed text-ink-muted">{project.description}</p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full bg-paper-alt px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-ink-muted"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-rule/70 pt-6">
                <span className="chip-accent">
                  Proof
                  <span className="text-ink-muted">{project.proof}</span>
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="chip-link"
                  aria-label={`Open the live ${project.title} site`}
                >
                  Live site
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="chip-link"
                  aria-label={`Open the ${project.title} source on GitHub`}
                >
                  <Github className="h-3 w-3" aria-hidden="true" />
                  Source
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-10 max-w-prose text-sm leading-relaxed text-ink-muted">
          More in progress on{' '}
          <a
            href="https://github.com/lxyaverse"
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline"
          >
            GitHub
          </a>
          , including open-source work from GSSoC 2026.
        </p>
      </div>
    </section>
  );
};

export default Work;
