import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { boxModel } from '../blocks/models';
import { Frame, useModel } from '../blocks/Stage';
import { categoryLabels, projects } from '../data/projects';
import type { Category } from '../data/projects';

const filters = Object.entries(categoryLabels) as [Category, string][];

const Work = () => {
  const [params, setParams] = useSearchParams();
  // The page is built with every project; a filter in the address applies once it has loaded.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  useModel(useMemo(boxModel, []));

  const asked = params.get('type') as Category | null;
  const type = ready && asked && asked in categoryLabels ? asked : null;
  const shown = type ? projects.filter((project) => project.categories.includes(type)) : projects;

  const choose = (next: Category | null) => setParams(next ? { type: next } : {}, { replace: true, preventScrollReset: true });

  const filterButton = (value: Category | null, label: string) => (
    <button key={label} type="button" aria-pressed={type === value} onClick={() => choose(value)} className="chip">
      {label}
    </button>
  );

  return (
    <>
      <header className="wrap grid items-center gap-x-12 pb-12 pt-4 lg:min-h-[34rem] lg:grid-cols-12 lg:pt-0">
        <div className="rise relative z-10 lg:col-span-7">
          <h1 tabIndex={-1} className="text-title">
            Six projects came out of this box
          </h1>
          <p className="mt-5 max-w-read text-lead">
            Open one and its page lets you run the idea first. After that come the problem, the proof and the limits.
          </p>
          <div role="group" aria-label="Filter projects" className="js-only mt-7 flex flex-wrap gap-2">
            {filterButton(null, 'All')}
            {filters.map(([value, label]) => filterButton(value, label))}
          </div>
          <p role="status" className="sr-only">
            {ready ? `${shown.length} projects shown` : ''}
          </p>
        </div>
        <Frame room="work" alt="A solid box of 720 blocks in six colours. A few slide out like drawers." className="mt-8 h-[19rem] lg:col-span-5 lg:mt-0 lg:h-[30rem]" />
      </header>

      <ul className="relative z-[2] grid lg:grid-cols-2">
        {shown.map((project, i) => (
          <li
            key={project.slug}
            data-room={project.slug}
            className={`room group overflow-hidden ${i % 3 === 0 || (shown.length % 3 === 2 && i === shown.length - 1 && i % 3 === 1) ? 'lg:col-span-2' : ''}`}
          >
            <article className={`flex h-full flex-col-reverse ${i % 3 === 0 ? 'lg:grid lg:grid-cols-12 lg:items-center' : ''}`}>
              <div className={`px-5 pb-10 sm:px-8 lg:pb-14 lg:pl-12 ${i % 3 === 0 ? 'lg:col-span-5 lg:pt-14 2xl:pl-[max(3rem,calc((100vw-92rem)/2+3rem))]' : ''}`}>
                <h2 className={i % 3 === 0 ? 'text-title' : 'text-section'}>
                  <Link to={`/work/${project.slug}`} className="decoration-[5px] underline-offset-8 after:absolute after:inset-0 group-hover:underline">
                    {project.name}
                  </Link>
                </h2>
                <p className="mt-3 max-w-[30rem] text-lead">{project.summary}</p>
                <p className="mt-4 max-w-[30rem]">{project.result}.</p>
              </div>
              <img
                src={`/posters/${project.slug}.webp`}
                width={1200}
                height={900}
                loading={i ? 'lazy' : 'eager'}
                alt=""
                className={`h-auto w-full object-contain transition-transform duration-500 ease-out group-hover:-translate-y-2 ${i % 3 === 0 ? 'lg:col-span-7 lg:max-h-[42rem]' : 'lg:max-h-[32rem]'}`}
              />
            </article>
          </li>
        ))}
      </ul>
    </>
  );
};

export default Work;
