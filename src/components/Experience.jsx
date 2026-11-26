import React, { useRef } from 'react';
import SectionHeader from './SectionHeader';
import { WireCube } from './three/Extras';
import { useScrollUnfold } from '../hooks/useScrollFX';
import { experience, education } from '../data/mock';

const Experience = () => {
  const timelineRef = useRef(null);
  useScrollUnfold(timelineRef, '.timeline-card', (i) => ({
    rotateY: i % 2 ? -42 : 42,
    x: i % 2 ? 80 : -80,
    z: -160,
  }));

  return (
    <section id="experience" className="relative overflow-hidden bg-paper-alt py-24 sm:py-32">
      <WireCube className="right-[10%] top-28" size={100} delay={-3} />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          number="02"
          label="Experience"
          title="Where I've worked"
          watermark="Experience"
          intro="A product internship, a Linux Foundation mentorship on cloud-native telecom, and a summer of open source, all inside 2026."
        />

        <ol ref={timelineRef} className="timeline mt-14 sm:mt-16">
          {experience.map((item) => (
            <li key={item.id} className="timeline-row">
              <span aria-hidden="true" className="timeline-node">
                <span className="cube">
                  {[0, 1, 2, 3, 4, 5].map((face) => (
                    <i key={face} />
                  ))}
                </span>
              </span>

              <article className="timeline-card card-paper p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="font-mono text-[0.68rem] tracking-[0.14em] text-accent">{item.period}</p>
                  <p className="label">{item.location}</p>
                </div>

                <h3 className="mt-4 font-display text-2xl leading-tight text-ink">{item.company}</h3>
                <p className="mt-1 text-base text-ink-muted">{item.role}</p>

                <ul className="mt-5 space-y-2.5">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3 text-[0.95rem] leading-relaxed text-ink-muted">
                      <span aria-hidden="true" className="mt-2.5 h-px w-4 flex-none bg-accent/70" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>

        {/* Education */}
        <div className="mt-16 border-t border-rule pt-14 sm:mt-20">
          <div className="flex items-center gap-4 sm:gap-6">
            <span className="h-px flex-1 bg-rule" aria-hidden="true" />
            <span className="label">Education</span>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {education.map((item) => (
              <article key={item.id} className="reveal card-paper p-7 sm:p-8">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="label">{item.location}</p>
                  <p className="font-mono text-[0.68rem] tracking-[0.14em] text-accent">{item.period}</p>
                </div>

                <h3 className="mt-5 font-display text-2xl leading-tight text-ink">{item.institution}</h3>
                <p className="mt-1.5 text-base text-ink-muted">{item.degree}</p>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-muted">{item.detail}</p>

                {item.coursework.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {item.coursework.map((course) => (
                      <li
                        key={course}
                        className="rounded-full bg-paper-alt px-3 py-1 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-ink-muted"
                      >
                        {course}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
