import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Frame, useModel, useStage } from '../blocks/Stage';
import { experience } from '../data/about';
import { getProject, projects } from '../data/projects';
import type { Slug } from '../data/projects';
import { person } from '../data/site';
import { startModel } from '../play/start';

const TURN = 7000;

const Home = () => {
  const { room, setHomeRoom } = useStage();
  const project = getProject(room) ?? projects[0];
  // The six models take turns until the visitor picks one, or presses pause.
  const [touring, setTouring] = useState(false);
  useEffect(() => setTouring(!window.matchMedia('(prefers-reduced-motion: reduce)').matches), []);

  useEffect(() => {
    if (!touring) return undefined;
    const timer = window.setTimeout(() => {
      if (document.hidden || window.scrollY > window.innerHeight * 0.6) return;
      setHomeRoom(projects[(projects.indexOf(project) + 1) % projects.length].slug);
    }, TURN);
    return () => window.clearTimeout(timer);
  }, [touring, project, setHomeRoom]);

  useModel(useMemo(() => startModel(project.slug), [project.slug]));

  const pick = (slug: Slug) => {
    setTouring(false);
    setHomeRoom(slug);
  };

  return (
    <>
      <section className="relative flex min-h-[calc(100svh-72px)] flex-col">
        <div className="wrap flex flex-1 flex-col lg:grid lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
          <div className="rise relative z-10 pt-4 lg:col-span-7 lg:row-start-1 lg:pt-10">
            <h1 tabIndex={-1} className="max-w-[9.5em] text-hero">
              Pick a project and run it
            </h1>
            <p className="mt-5 max-w-[27rem] text-lead">
              I’m {person.name}, a full-stack developer and computer science student at LNMIIT Jaipur.
            </p>
          </div>

          <Frame
            room={project.slug}
            alt={project.model}
            build
            className="-mx-5 h-[42svh] min-h-[17rem] sm:-mx-8 lg:absolute lg:bottom-[7.5rem] lg:right-0 lg:top-14 lg:mx-0 lg:h-auto lg:w-[63%]"
          />

          <div className="rise-2 rise relative z-10 mb-6 mt-5 lg:col-span-4 lg:mt-0 lg:row-start-2 lg:self-end">
            <div key={project.slug} className="swap">
              <p className="font-display text-result">{project.question}</p>
              <p className="mt-2 max-w-[24rem]">{project.summary}</p>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link to={`/work/${project.slug}`} className="button">
                Run {project.name}
              </Link>
              <button type="button" className="js-only link" onClick={() => setTouring(!touring)}>
                {touring ? 'Pause the tour' : 'Play the tour'}
              </button>
            </div>
          </div>
        </div>

        <div className="relative z-10 border-t-2 border-fg">
          <div role="group" aria-label="Choose a project" className="wrap grid grid-cols-2 gap-x-6 py-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-4 lg:py-0">
            {projects.map(({ slug, name, kind }) => (
              <button
                key={slug}
                type="button"
                aria-pressed={slug === project.slug}
                onClick={() => pick(slug)}
                className="group min-h-[48px] py-2 text-left lg:min-h-[7.25rem] lg:border-t-[10px] lg:border-transparent lg:py-4 lg:aria-pressed:border-fg"
              >
                <span className="font-semibold decoration-[3px] underline-offset-[6px] group-hover:underline group-aria-pressed:underline lg:whitespace-nowrap lg:font-display lg:text-[0.8125rem] lg:font-normal xl:text-[1.0625rem] lg:group-aria-pressed:no-underline">
                  {name}
                </span>
                <span className="hidden text-small lg:mt-1 lg:block">{kind}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="sheet" aria-labelledby="who">
        <div className="wrap grid gap-x-12 gap-y-12 py-20 lg:grid-cols-12 lg:py-32">
          <div className="lg:col-span-6">
            <h2 id="who" className="text-section">
              A student who already ships to real users
            </h2>
            <p className="mt-6 max-w-read text-lead">{person.status}</p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
              <Link to="/contact" className="button">
                Write to me
              </Link>
              <Link to="/about" className="link">
                More about me
              </Link>
            </div>
          </div>
          <ul className="space-y-8 lg:col-span-6">
            {experience.map((job) => (
              <li key={job.place} className="border-t-2 border-ink pt-4">
                <h3 className="text-lead">
                  {job.role}, {job.place}
                </h3>
                <p className="text-small text-muted">{job.when}</p>
                <p className="mt-3 max-w-read">{job.points[0]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};

export default Home;
