import React from 'react';
import SectionHeader from './SectionHeader';
import { wins } from '../data/mock';

const Wins = () => {
  return (
    <section id="wins" className="relative overflow-hidden bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          number="05"
          label="Competitive"
          title="Wins"
          watermark="Wins"
          intro="Selections, scores, and certifications, with the issuing body named so any of it can be checked."
        />

        <ul className="mt-14 sm:mt-16">
          {wins.map((win, i) => (
            <li
              key={win.id}
              className="reveal grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 border-t border-rule py-5 sm:grid-cols-[9rem_1fr_auto] sm:py-6"
              style={{ '--reveal-delay': `${Math.min(i, 5) * 60}ms`, '--reveal-lift': '12px' }}
            >
              <span className="label order-2 sm:order-none sm:pt-1">{win.kind}</span>

              <div className="order-1 sm:order-none">
                <h3 className="font-display text-xl leading-tight text-ink sm:text-2xl">{win.title}</h3>
                <p className="mt-1 text-sm text-ink-muted">{win.org}</p>
              </div>

              <span className="order-3 font-mono text-[0.68rem] tracking-[0.14em] text-accent sm:order-none">
                {win.year}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Wins;
