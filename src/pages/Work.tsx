import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProjectRow from '../components/ProjectRow';
import { categoryLabels, projects } from '../data/projects';
import type { Category } from '../data/projects';

const filters = Object.entries(categoryLabels) as [Category, string][];

const Work = () => {
  const [params, setParams] = useSearchParams();
  // The page is built with every project; a filter in the address applies once it has loaded.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  const asked = params.get('type') as Category | null;
  const type = ready && asked && asked in categoryLabels ? asked : null;
  const shown = type ? projects.filter((project) => project.categories.includes(type)) : projects;

  const choose = (next: Category | null) =>
    setParams(next ? { type: next } : {}, { replace: true, preventScrollReset: true });

  const filterButton = (value: Category | null, label: string) => (
    <button
      key={label}
      type="button"
      aria-pressed={type === value}
      onClick={() => choose(value)}
      className="min-h-[44px] text-small text-muted underline-offset-8 hover:underline aria-pressed:text-rust aria-pressed:underline"
    >
      {label}
    </button>
  );

  return (
    <div className="wrap fade">
      <header className="pb-8 pt-16 sm:pt-24">
        <h1 tabIndex={-1} className="text-title">
          Work
        </h1>
        <p className="mt-4 max-w-read text-muted">
          Six projects. Each page covers the problem, how it works, what proves it and where it falls short.
        </p>
        <div role="group" aria-label="Filter projects" className="js-only mt-6 flex flex-wrap gap-x-8">
          {filterButton(null, 'All')}
          {filters.map(([value, label]) => filterButton(value, label))}
        </div>
        <p role="status" className="sr-only">
          {ready ? `${shown.length} projects shown` : ''}
        </p>
      </header>
      {shown.map((project) => (
        <ProjectRow key={project.slug} project={project} />
      ))}
    </div>
  );
};

export default Work;
