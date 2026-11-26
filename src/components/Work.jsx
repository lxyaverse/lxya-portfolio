import React, { useRef } from 'react';
import { ArrowUpRight, Github, Search } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { WireCube } from './three/Extras';
import TiltCard from './ui/TiltCard';
import { useScrollUnfold } from '../hooks/useScrollFX';
import { projects } from '../data/mock';

/**
 * Panel tints, one per project. The class strings are written out in full
 * because Tailwind scans source text and cannot see a name built at runtime.
 */
const TONES = {
  indigo: {
    panel: 'bg-[#edf0fa] dark:bg-[#191d2b]',
    bar: 'bg-[#4a5fa5] dark:bg-[#8fa2e0]',
    mark: 'text-[#4a5fa5] dark:text-[#8fa2e0]'
  },
  moss: {
    panel: 'bg-[#edf3ed] dark:bg-[#182119]',
    bar: 'bg-[#4a7350] dark:bg-[#8ab892]',
    mark: 'text-[#4a7350] dark:text-[#8ab892]'
  },
  clay: {
    panel: 'bg-[#f7eee9] dark:bg-[#261914]',
    bar: 'bg-[#a35638] dark:bg-[#dd8a67]',
    mark: 'text-[#a35638] dark:text-[#dd8a67]'
  }
};

const Work = () => {
  const listRef = useRef(null);
  useScrollUnfold(listRef, '.unfold', () => ({ rotateX: 28, y: 60, z: -220 }));

  return (
    <section id="work" className="relative overflow-hidden bg-paper py-24 sm:py-32">
      <WireCube className="right-[6%] top-40" size={80} delay={-6} />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          number="01"
          label="Selected work"
          title="Things I built"
          watermark="Work"
          intro="An adaptive AI tutor, a library of interactive labs, and a companion that helps students decide before they spend."
        />

        <div ref={listRef} className="mt-16 space-y-20 sm:mt-20 sm:space-y-24">
          {projects.map((project, i) => {
            const tone = TONES[project.tone] || TONES.clay;

            return (
              <article
                key={project.id}
                className="unfold relative"
              >
                {/* project name, ghosted behind the heading */}
                <span
                  aria-hidden="true"
                  className="watermark -top-10 left-10 hidden text-[clamp(4rem,9vw,7.5rem)] sm:left-14 sm:block"
                >
                  {project.title}
                </span>

                <div className="relative">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span className="font-mono text-[0.68rem] tracking-[0.2em] text-accent">
                        {project.index}
                      </span>
                      <div>
                        <h3 className="font-display text-4xl leading-tight text-ink sm:text-5xl">
                          {project.title}
                        </h3>
                        <p className="label mt-2">{project.subtitle}</p>
                      </div>
                    </div>

                    <span className="label">
                      {project.year}
                      {project.duration ? ` · ${project.duration}` : ''}
                    </span>
                  </div>

                  <div className="mt-7 h-px w-full bg-rule" aria-hidden="true" />

                  {/* bento: description spans both rows, stats and links fill the right */}
                  <div className="mt-6 grid gap-3 sm:gap-4 lg:grid-cols-12">
                    <TiltCard className="lg:col-span-5 lg:row-span-2" max={4}>
                      <div
                        className={`relative flex h-full flex-col overflow-hidden rounded-2xl p-6 sm:p-7 ${tone.panel}`}
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute inset-y-6 left-0 w-[3px] rounded-full ${tone.bar}`}
                        />
                        <Search className={`h-4 w-4 ${tone.mark}`} aria-hidden="true" />
                        <p className="mt-5 font-display text-lg leading-relaxed text-ink sm:text-xl">
                          {project.description}
                        </p>

                        {project.proof && (
                          <p className="mt-8 pt-5 text-sm leading-relaxed text-ink-muted lg:mt-auto">
                            <span className="label mr-2 text-ink-faint">Proof</span>
                            {project.proof}
                          </p>
                        )}
                      </div>
                    </TiltCard>

                    <div className="tile lg:col-span-4">
                      <span className="tile-label">{project.metricLabel}</span>
                      <p
                        className={`mt-2 font-display leading-none text-ink ${
                          project.metricValue.length > 10
                            ? 'text-3xl sm:text-4xl'
                            : 'text-4xl sm:text-5xl'
                        }`}
                      >
                        {project.metricValue}
                      </p>
                      <span
                        aria-hidden="true"
                        className={`mt-4 block h-[3px] w-12 rounded-full ${tone.bar}`}
                      />
                    </div>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tile group justify-between transition-colors duration-200 hover:border-accent/60 lg:col-span-2"
                      aria-label={`Open the live ${project.title} site`}
                    >
                      <span className="flex items-start justify-between gap-2">
                        <span className="text-sm text-ink-muted">Visit</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-ink-faint transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="mt-6 font-display text-xl leading-none text-ink">Live</span>
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tile items-center justify-center transition-colors duration-200 hover:border-accent/60 lg:col-span-1"
                      aria-label={`Open the ${project.title} source on GitHub`}
                    >
                      <Github
                        className="h-5 w-5 text-ink-muted transition-colors duration-200 hover:text-accent"
                        aria-hidden="true"
                      />
                    </a>

                    <div className="tile lg:col-span-3">
                      <span className="tile-label">Built for</span>
                      <p className="mt-3 font-display text-lg leading-snug text-ink">
                        {project.builtFor}
                      </p>
                    </div>

                    <div className="tile lg:col-span-4">
                      <span className="tile-label">Built with</span>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full bg-paper-alt px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-ink-muted"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-16 max-w-prose text-sm leading-relaxed text-ink-muted">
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
