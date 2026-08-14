import React from 'react';
import SectionHeader from './SectionHeader';
import { method } from '../data/mock';

const Method = () => {
  return (
    <section id="method" className="relative overflow-hidden bg-paper-alt py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          number="04"
          label="Method"
          title="How I work"
          watermark="Method"
          intro="Six things I've come to believe, each one lifted from something already built rather than written for this page."
        />

        <div className="mt-14 grid gap-6 sm:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {method.map((item, i) => (
            <article
              key={item.id}
              className="reveal card-paper flex flex-col p-7 sm:p-8"
              style={{
                '--reveal-tilt': `${((i % 3) - 1) * 0.45}deg`,
                '--reveal-scale': '0.985',
                '--reveal-lift': '16px',
                '--reveal-delay': `${(i % 3) * 90}ms`
              }}
            >
              <span className="font-display text-4xl leading-none text-ink-faint/60">{item.index}</span>

              <h3 className="mt-6 font-display text-[1.6rem] leading-[1.15] text-ink">{item.title}</h3>

              <p className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-ink-muted">{item.body}</p>

              <p className="label mt-7 border-t border-rule/70 pt-5">From {item.source}</p>
            </article>
          ))}
        </div>

        <p className="mt-10 max-w-prose text-sm leading-relaxed text-ink-muted">
          Most of these came out of two projects and one mentorship, because those are the places where
          the questions actually got hard.
        </p>
      </div>
    </section>
  );
};

export default Method;
