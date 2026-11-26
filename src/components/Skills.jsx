import React from 'react';
import SectionHeader from './SectionHeader';
import TiltCard from './ui/TiltCard';
import SkillGlobe from './three/SkillGlobe';
import { skillGroups } from '../data/mock';

const globeItems = skillGroups.slice(0, 5).flatMap((group) => group.items);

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

        <SkillGlobe items={globeItems} />

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <div key={group.id} className="reveal" style={{ '--reveal-delay': `${(i % 3) * 80}ms` }}>
              <TiltCard className="h-full" max={9}>
                <div className="card-paper depth-card h-full p-7 sm:p-8">
                  <div className="depth-lift flex items-baseline gap-3">
                    <span className="font-mono text-[0.62rem] tracking-[0.16em] text-accent">
                      {String(group.id).padStart(2, '0')}
                    </span>
                    <h3 className="font-display text-xl leading-tight text-ink">{group.title}</h3>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-rule/70 bg-paper-alt px-3 py-1.5 text-sm text-ink-muted"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
