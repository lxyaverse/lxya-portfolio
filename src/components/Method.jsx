import React, { useState } from 'react';
import SectionHeader from './SectionHeader';
import { WireCube } from './three/Extras';
import { method } from '../data/mock';

const Method = () => {
  const [flipped, setFlipped] = useState(null);

  return (
    <section id="method" className="relative overflow-hidden bg-paper-alt py-24 sm:py-32">
      <WireCube className="right-[8%] top-24" size={110} />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          number="04"
          label="Method"
          title="How I work"
          watermark="Method"
          intro="Five things I've come to believe, each one lifted from something already built rather than written for this page."
        />

        <div className="mt-14 grid gap-6 sm:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {method.map((item, i) => (
            <div key={item.id} className="reveal" style={{ '--reveal-delay': `${(i % 3) * 90}ms` }}>
              <button
                type="button"
                className={`flip ${flipped === item.id ? 'flip-on' : ''}`}
                onClick={() => setFlipped(flipped === item.id ? null : item.id)}
                aria-pressed={flipped === item.id}
              >
                <span className="flip-inner">
                  <span className="flip-face card-paper">
                    <span className="font-display text-6xl leading-none text-accent">{item.index}</span>
                    <span className="mt-auto block font-display text-[1.6rem] leading-[1.15] text-ink">
                      {item.title}
                    </span>
                    <span className="label mt-5 block">Flip to read</span>
                  </span>

                  <span className="flip-face flip-back card-paper">
                    <span className="block text-[0.95rem] leading-relaxed text-ink-muted">{item.body}</span>
                    <span className="label mt-auto block border-t border-rule/70 pt-5">From {item.source}</span>
                  </span>
                </span>
              </button>
            </div>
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
