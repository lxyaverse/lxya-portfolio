import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import type { Project } from '../data/projects';
import { prepareFlight, startFlight } from '../lib/figureFlight';
import Figure from './Figure';

interface Props {
  project: Project;
  heading?: 'h2' | 'h3';
}

const ProjectRow = ({ project, heading: Heading = 'h2' }: Props) => {
  const row = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(prepareFlight, 1500);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <article
      ref={row}
      data-project={project.slug}
      className="group relative grid items-center gap-x-12 gap-y-6 border-t border-rule py-8 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] sm:py-12"
    >
      <div className="max-w-[17rem] sm:max-w-none">
        <Figure slug={project.slug} />
      </div>
      <div>
        <p className="text-small text-muted">{project.kind}</p>
        <Heading className="mt-1 text-heading">
          <Link
            to={`/work/${project.slug}`}
            onPointerEnter={prepareFlight}
            onFocus={prepareFlight}
            onClick={() => row.current && startFlight(project.slug, row.current)}
            className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
          >
            {project.name}
          </Link>
        </Heading>
        <p className="mt-3 max-w-read text-subhead">{project.summary}</p>
        <p className="mt-4 max-w-read text-small text-project">{project.result}</p>
      </div>
    </article>
  );
};

export default ProjectRow;
