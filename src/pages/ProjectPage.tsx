import { useEffect, useLayoutEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import Figure from '../components/Figure';
import { getProject, nextProject } from '../data/projects';
import type { Project } from '../data/projects';
import { land, prepareFlight, startFlight } from '../lib/figureFlight';
import NotFound from './NotFound';

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="section grid gap-x-12 gap-y-4 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
    <h2 className="text-heading">{title}</h2>
    <div className="max-w-read space-y-4">{children}</div>
  </section>
);

const Points = ({ items }: { items: string[] }) => (
  <ul className="list-disc space-y-2 pl-5 marker:text-project">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

const Story = ({ project }: { project: Project }) => {
  const figure = useRef<SVGSVGElement>(null);
  const nextCard = useRef<HTMLElement>(null);
  const { shot, how, decision, proof } = project;
  const next = nextProject(project.slug);

  useLayoutEffect(() => land(project.slug, figure.current), [project.slug]);
  useEffect(() => {
    const timer = window.setTimeout(prepareFlight, 1500);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <article className="wrap" data-project={project.slug}>
      <header className="grid items-center gap-x-12 gap-y-8 pt-12 sm:pt-16 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div className="fade">
          <p className="text-small text-muted">{project.kind}</p>
          <h1 tabIndex={-1} className="mt-2 text-title">
            {project.name}
          </h1>
          <p className="mt-4 max-w-read text-subhead">{project.summary}</p>
          <p className="mt-4 text-small text-muted">{project.stack.join(', ')}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
            {project.liveUrl && (
              <a className="button" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                Open {project.name}
              </a>
            )}
            <a className="link" href={project.sourceUrl} target="_blank" rel="noopener noreferrer">
              Read the source
            </a>
          </div>
          {project.liveNote && <p className="mt-3 text-small text-muted">Live site: {project.liveNote}.</p>}
        </div>
        <div className="relative z-10 order-first max-w-[17rem] md:order-none md:max-w-none">
          <Figure ref={figure} slug={project.slug} />
        </div>
      </header>

      <div className="fade">
        {shot && (
          <figure className="mt-12 sm:mt-16">
            <a href={`/shots/${project.slug}-1600.webp`} className="block">
              <img
                src={`/shots/${project.slug}-1600.webp`}
                srcSet={`/shots/${project.slug}-800.webp 800w, /shots/${project.slug}-1600.webp 1600w`}
                sizes="(min-width: 1152px) 1024px, 92vw"
                width={shot.width}
                height={shot.height}
                alt={shot.alt}
                className="h-auto w-full rounded border border-rule"
              />
            </a>
            <figcaption className="mt-3 max-w-read text-small text-muted">{shot.caption}</figcaption>
          </figure>
        )}

        <Section title="The problem">
          {project.problem.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="text-muted">Made for: {project.audience}</p>
        </Section>

        <section className="section">
          <h2 className="text-heading">How it works</h2>
          <p className="mt-4 max-w-read">{how.intro}</p>
          <ol className="flow mt-8 grid gap-8 lg:auto-cols-fr lg:grid-flow-col">
            {how.steps.map((step) => (
              <li key={step.title} className="relative rounded border border-rule bg-surface p-5">
                <h3 className="font-sans text-body font-semibold">{step.title}</h3>
                <p className="mt-2 text-small text-muted">{step.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        {decision && (
          <Section title="A hard decision">
            <h3 className="text-subhead">{decision.title}</h3>
            {decision.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Section>
        )}

        <Section title="Proof">
          <Points items={proof.points} />
          <p className="text-muted">
            <span className="text-ink">How it was measured: </span>
            {proof.measured}
          </p>
        </Section>

        <Section title="Limits">
          <Points items={project.limits} />
        </Section>

        <nav aria-label="Next project" className="section border-t border-rule pt-8" data-project={next.slug}>
          <article ref={nextCard} className="group relative grid grid-cols-[6rem_1fr] items-center gap-6 sm:grid-cols-[10rem_1fr]">
            <Figure slug={next.slug} />
            <div>
              <p className="text-small text-muted">Next project</p>
              <Link
                to={`/work/${next.slug}`}
                onClick={() => nextCard.current && startFlight(next.slug, nextCard.current)}
                className="mt-1 inline-block font-display text-heading underline-offset-4 after:absolute after:inset-0 group-hover:underline"
              >
                {next.name}
              </Link>
              <p className="mt-1 max-w-read text-small text-muted">{next.summary}</p>
            </div>
          </article>
        </nav>
      </div>
    </article>
  );
};

const ProjectPage = () => {
  const { slug } = useParams();
  const project = getProject(slug);
  return project ? <Story key={project.slug} project={project} /> : <NotFound />;
};

export default ProjectPage;
