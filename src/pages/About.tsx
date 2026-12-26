import { Fragment } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { education, experience, principles, skillGroups, wins } from '../data/about';
import type { Skill } from '../data/about';
import { getProject } from '../data/projects';
import { person } from '../data/site';

const Section = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  <section id={id} aria-labelledby={`${id}-title`} className="section grid gap-x-12 gap-y-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
    <h2 id={`${id}-title`} className="text-heading">
      {title}
    </h2>
    <div>{children}</div>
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

const About = () => (
  <div className="wrap fade">
    <header className="pt-16 sm:pt-24">
      <h1 tabIndex={-1} className="text-title">
        About
      </h1>
      <div className="mt-6 max-w-read space-y-4">
        <p className="text-subhead">
          I am a full-stack developer and a computer science undergraduate at LNMIIT Jaipur, graduating in 2028.
        </p>
        <p>
          In summer 2026 I shipped features to real users as an intern at Ascure Technologies, and worked on open-source
          telecom infrastructure as an LFX mentee at Magma Core. Alongside that, I build my own products and write down
          where they fall short.
        </p>
        <p>{person.status}</p>
      </div>
    </header>

    <Section id="experience" title="Experience">
      <ul className="space-y-10">
        {experience.map((job) => (
          <li key={job.place}>
            <h3 className="text-subhead">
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
            <h3 className="text-subhead">{school.title}</h3>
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
            <h3 className="text-subhead">{principle.title}</h3>
            <p className="mt-1 text-muted">{principle.body}</p>
          </li>
        ))}
      </ul>
    </Section>

    <Section id="skills" title="Skills">
      <p className="max-w-read text-muted">Each one is listed with where I used it.</p>
      {skillGroups.map((group) => (
        <div key={group.title} className="mt-8">
          <h3 className="text-subhead">{group.title}</h3>
          <dl className="mt-3 border-t border-rule">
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
    </Section>

    <Section id="wins" title="Results and certificates">
      <div className="space-y-8">
        {wins.map((group) => (
          <div key={group.title}>
            <h3 className="text-subhead">{group.title}</h3>
            {group.note && <p className="text-small text-muted">{group.note}</p>}
            <ul className="mt-3 border-t border-rule">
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
);

export default About;
