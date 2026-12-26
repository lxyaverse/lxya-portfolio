import type { ComponentType, ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Frame } from '../blocks/Stage';
import { getProject, nextProject } from '../data/projects';
import type { Project, Slug } from '../data/projects';
import Bridgr from '../play/Bridgr';
import DecisionGraph from '../play/DecisionGraph';
import Driftline from '../play/Driftline';
import Maplewood from '../play/Maplewood';
import ProofRail from '../play/ProofRail';
import Synapse from '../play/Synapse';
import NotFound from './NotFound';

const play: Record<Slug, ComponentType> = {
  driftline: Driftline,
  'synapse-ai': Synapse,
  maplewood: Maplewood,
  bridgr: Bridgr,
  decisiongraph: DecisionGraph,
  proofrail: ProofRail,
};

const Points = ({ items }: { items: string[] }) => (
  <ul className="mt-6 space-y-4">
    {items.map((item) => (
      <li key={item} className="border-t border-rule pt-4">
        {item}
      </li>
    ))}
  </ul>
);

const Block = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <section className={`wrap ${className}`}>{children}</section>
);

const Story = ({ project }: { project: Project }) => {
  const Play = play[project.slug];
  const { shot, how, decision, proof } = project;
  const next = nextProject(project.slug);

  return (
    <article>
      <header className="wrap grid gap-x-12 pb-14 lg:min-h-[calc(100svh-72px)] lg:grid-cols-12 lg:pb-16">
        <div className="contents lg:col-span-5 lg:block lg:pt-8">
          <div className="rise relative z-10 pt-4 lg:pt-0">
            <h1 tabIndex={-1} className="text-title lg:whitespace-nowrap">
              {project.name}
            </h1>
            <p className="mt-4 max-w-read text-lead">{project.summary}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-6">
              {project.liveUrl && (
                <a className="link font-semibold" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  Open the live site
                </a>
              )}
              <a className="link" href={project.sourceUrl} target="_blank" rel="noopener noreferrer">
                Read the source
              </a>
            </div>
            {project.liveNote && <p className="text-small">Live site: {project.liveNote}.</p>}
          </div>

          <section aria-labelledby="try" className="rise rise-2 js-only relative z-10 order-last mt-6 lg:mt-10">
            <h2 id="try" className="mb-4 text-result">
              {project.question}
            </h2>
            <Play />
            <p className="mt-6 max-w-read text-small">{project.origin}</p>
          </section>
        </div>

        <Frame
          room={project.slug}
          alt={project.model}
          className="-mx-5 mt-4 h-[46svh] min-h-[19rem] sm:-mx-8 lg:sticky lg:top-0 lg:col-span-7 lg:-mr-12 lg:ml-0 lg:mt-0 lg:h-[calc(100svh-104px)] lg:min-h-[32rem]"
        />
      </header>

      <div className="sheet space-y-24 py-20 lg:space-y-32 lg:py-32">
        <Block className="grid gap-x-12 gap-y-6 lg:grid-cols-12">
          <h2 className="text-section lg:col-span-4">The problem</h2>
          <div className="lg:col-span-8">
            <p className="max-w-[46rem] text-[clamp(1.375rem,2.3vw,2rem)] leading-[1.35]">{project.problem[0]}</p>
            {project.problem.slice(1).map((paragraph) => (
              <p key={paragraph} className="mt-6 max-w-read">
                {paragraph}
              </p>
            ))}
            <p className="mt-6 max-w-read text-muted">Made for: {project.audience}</p>
          </div>
        </Block>

        {shot && (
          <Block>
            <figure>
              <a href={`/shots/${project.slug}-1600.webp`} className="block">
                <img
                  src={`/shots/${project.slug}-1600.webp`}
                  srcSet={`/shots/${project.slug}-800.webp 800w, /shots/${project.slug}-1600.webp 1600w`}
                  sizes="(min-width: 1472px) 1376px, 92vw"
                  width={shot.width}
                  height={shot.height}
                  loading="lazy"
                  alt={shot.alt}
                  className="h-auto w-full rounded border border-rule"
                />
              </a>
              <figcaption className="mt-3 max-w-read text-small text-muted">{shot.caption}</figcaption>
            </figure>
          </Block>
        )}

        <Block>
          <h2 className="text-section">How it works</h2>
          <p className="mt-4 max-w-read text-lead">{how.intro}</p>
          <ol className="mt-10 grid gap-x-8 gap-y-8 lg:auto-cols-fr lg:grid-flow-col">
            {how.steps.map((step) => (
              <li key={step.title} className="border-t-[10px] border-accent pt-4">
                <h3 className="text-lead">{step.title}</h3>
                <p className="mt-2 text-muted">{step.detail}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 max-w-read text-muted">Built with {project.stack.join(', ')}.</p>
        </Block>
      </div>

      {decision && (
        <section className="relative z-[2] bg-room">
          <div className="wrap grid gap-x-12 gap-y-8 py-20 lg:grid-cols-12 lg:py-28">
            <h2 className="text-section lg:col-span-6">{decision.title}</h2>
            <div className="max-w-read space-y-5 lg:col-span-6">
              {decision.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="sheet py-20 lg:py-32">
        <Block className="grid gap-x-16 gap-y-16 lg:grid-cols-2">
          <div>
            <h2 className="text-section">What proves it</h2>
            <Points items={proof.points} />
            <p className="mt-6 max-w-read text-muted">{proof.measured}</p>
          </div>
          <div>
            <h2 className="text-section">Where it falls short</h2>
            <Points items={project.limits} />
          </div>
        </Block>
      </div>

      <nav aria-label="Next project" className="room group overflow-hidden" data-room={next.slug} style={{ zIndex: 2 }}>
        <div className="wrap grid items-center gap-x-12 lg:grid-cols-12">
          <div className="pt-14 lg:col-span-5 lg:pt-0">
            <p>Next project</p>
            <Link to={`/work/${next.slug}`} className="mt-1 inline-block font-display text-title decoration-[5px] underline-offset-8 after:absolute after:inset-0 group-hover:underline">
              {next.name}
            </Link>
            <p className="mt-3 max-w-[26rem] text-lead">{next.question}</p>
          </div>
          <img
            src={`/posters/${next.slug}.webp`}
            width={1200}
            height={900}
            loading="lazy"
            alt=""
            className="h-auto w-full transition-transform duration-500 ease-out group-hover:-translate-y-2 lg:col-span-7"
          />
        </div>
      </nav>
    </article>
  );
};

const ProjectPage = () => {
  const { slug } = useParams();
  const project = getProject(slug);
  return project ? <Story key={project.slug} project={project} /> : <NotFound />;
};

export default ProjectPage;
