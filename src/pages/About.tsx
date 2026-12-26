import { Fragment, useMemo } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { targetModel } from '../blocks/models';
import { Frame, useModel } from '../blocks/Stage';
import { education, experience, principles, skillGroups, wins } from '../data/about';
import type { Skill } from '../data/about';
import { getProject } from '../data/projects';
import { person } from '../data/site';

const Section = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  <section id={id} aria-labelledby={`${id}-title`} className="wrap grid gap-x-12 gap-y-8 lg:grid-cols-12">
    <h2 id={`${id}-title`} className="text-section lg:col-span-4">
      {title}
    </h2>
    <div className="lg:col-span-8">{children}</div>
  </section>
);

const UsedIn = ({ skill }: { skill: Skill }) => (
  <>
    {skill.usedIn.map((place, index) => (
      <Fragment key={typeof place === 'string' ? place : place.label}>
        {index > 0 && ', '}
        {typeof place === 'string' ? (
          <Link to={`/work/${place}`} className="link-inline">
            {getProject(place)?.name}
          </Link>
        ) : place.href ? (
          <a href={place.href} target="_blank" rel="noopener noreferrer" className="link-inline">
            {place.label}
          </a>
        ) : (
          place.label
        )}
      </Fragment>
    ))}
  </>
);

const About = () => {
  useModel(useMemo(targetModel, []));
  return (
    <>
      <header className="wrap grid items-center gap-x-12 pb-14 lg:min-h-[calc(100svh-72px)] lg:grid-cols-12 lg:pb-8">
        <div className="rise relative z-10 pt-4 lg:col-span-6 lg:pt-0">
          <h1 tabIndex={-1} className="text-title">
            Lakshya is Hindi for target
          </h1>
          <div className="mt-6 max-w-read space-y-4">
            <p className="text-lead">
              I am a full-stack developer and a computer science undergraduate at LNMIIT Jaipur, graduating in 2028.
            </p>
            <p>
              In summer 2026 I shipped features to real users as an intern at Ascure Technologies, and worked on
              open-source telecom infrastructure as an LFX mentee at Magma Core. Alongside that, I build my own products
              and write down where they fall short.
            </p>
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3">
            <a className="button" href={person.resume} target="_blank" rel="noopener noreferrer">
              Open my resume
            </a>
            <Link to="/contact" className="link">
              Write to me
            </Link>
          </div>
        </div>
        <Frame room="about" alt="An archery target made of blocks, with an arrow in the middle." className="mt-8 h-[22rem] lg:col-span-6 lg:mt-0 lg:h-[calc(100svh-120px)]" />
      </header>

      <div className="sheet space-y-24 py-20 lg:space-y-32 lg:py-32">
    <Section id="experience" title="Experience">
      <ul className="space-y-10">
        {experience.map((job) => (
          <li key={job.place}>
            <h3 className="text-lead">
              {job.role}, {job.place}
            </h3>
            <p className="mt-1 text-small text-muted">
              {job.when}. {job.where}.
            </p>
            <ul className="mt-3 max-w-read list-disc space-y-2 pl-5 marker:text-muted">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>

    <Section id="education" title="Education">
      <ul className="space-y-8">
        {education.map((school) => (
          <li key={school.title}>
            <h3 className="text-lead">{school.title}</h3>
            <p className="mt-1 text-small text-muted">
              {school.place}. {school.when}.
            </p>
            <p className="mt-3 max-w-read">{school.detail}</p>
          </li>
        ))}
      </ul>
    </Section>

    <Section id="how-i-work" title="How I work">
      <ul className="max-w-read space-y-6">
        {principles.map((principle) => (
          <li key={principle.title}>
            <h3 className="text-lead">{principle.title}</h3>
            <p className="mt-1 text-muted">{principle.body}</p>
          </li>
        ))}
      </ul>
    </Section>

    <Section id="skills" title="Skills">
      <p className="max-w-read text-muted">Each one is listed with where I used it.</p>
      <div className="mt-8 grid gap-x-12 gap-y-12 xl:grid-cols-2">
      {skillGroups.map((group) => (
        <div key={group.title}>
          <h3 className="text-lead">{group.title}</h3>
          <dl className="mt-3 border-t-2 border-ink">
            {group.skills.map((skill) => (
              <div key={skill.name} className="grid gap-x-6 border-b border-rule py-3 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                <dt>{skill.name}</dt>
                <dd className="text-small leading-7 text-muted">
                  <UsedIn skill={skill} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
      </div>
    </Section>

    <Section id="wins" title="Results and certificates">
      <div className="grid gap-x-12 gap-y-12 xl:grid-cols-2">
        {wins.map((group) => (
          <div key={group.title}>
            <h3 className="text-lead">{group.title}</h3>
            {group.note && <p className="text-small text-muted">{group.note}</p>}
            <ul className="mt-3 border-t-2 border-ink">
              {group.items.map((item) => (
                <li key={item.name} className="border-b border-rule py-3 sm:flex sm:justify-between sm:gap-x-6">
                  <span>{item.name}</span>
                  <span className="block text-small leading-7 text-muted sm:text-right">
                    {item.by}, {item.when}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
      </div>
    </>
  );
};

export default About;
