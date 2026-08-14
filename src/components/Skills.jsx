import React from 'react';
import SectionHeader from './SectionHeader';
import { skillGroups } from '../data/mock';

const Skills = () => {
  return (
    <section id="skills" className="relative overflow-hidden bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          number="03"
          label="Skills"
          title="What I work with"
          watermark="Skills"
          intro="Listed without proficiency percentages, because a number I invented for myself proves nothing. Everything here appears in the projects and roles above."
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-rule/70 bg-rule/70 sm:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <div
              key={group.id}
              className="reveal bg-paper p-7 sm:p-8"
              style={{ '--reveal-delay': `${(i % 3) * 80}ms` }}
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[0.62rem] tracking-[0.16em] text-accent">
                  {String(group.id).padStart(2, '0')}
                </span>
                <h3 className="font-display text-xl leading-tight text-ink">{group.title}</h3>
              </div>

              <ul className="mt-5 space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="text-[0.95rem] leading-relaxed text-ink-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
