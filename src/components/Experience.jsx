import React from 'react';
import SectionHeader from './SectionHeader';
import { experience, education } from '../data/mock';

const Experience = () => {
  return (
    <section id="experience" className="relative overflow-hidden bg-paper-alt py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          number="02"
          label="Experience"
          title="Where I've worked"
          watermark="Experience"
          intro="A product internship, a Linux Foundation mentorship on cloud-native telecom, and a summer of open source, all inside 2026."
        />

        <ol className="mt-14 sm:mt-16">
          {experience.map((item) => (
            <li
              key={item.id}
              className="reveal grid gap-4 border-t border-rule py-8 sm:grid-cols-[11rem_1fr] sm:gap-10 sm:py-10"
            >
              <div>
                <p className="font-mono text-[0.68rem] tracking-[0.14em] text-accent">{item.period}</p>
                <p className="label mt-2">{item.location}</p>
              </div>

              <div>
                <h3 className="font-display text-2xl leading-tight text-ink sm:text-[1.75rem]">
                  {item.company}
                </h3>
                <p className="mt-1 text-base text-ink-muted">{item.role}</p>

                <ul className="mt-5 space-y-2.5">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3 text-[0.95rem] leading-relaxed text-ink-muted">
                      <span aria-hidden="true" className="mt-2.5 h-px w-4 flex-none bg-accent/70" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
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
