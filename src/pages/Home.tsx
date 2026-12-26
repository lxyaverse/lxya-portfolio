import { Link } from 'react-router-dom';
import ProjectRow from '../components/ProjectRow';
import { featured, getProject } from '../data/projects';
import type { Project } from '../data/projects';
import { person } from '../data/site';

const Home = () => (
  <div className="wrap fade">
    <section className="py-16 sm:py-24">
      <h1 tabIndex={-1} className="text-hero">
        {person.name}
      </h1>
      <p className="mt-6 max-w-read font-display text-heading">{person.pitch}</p>
      <p className="mt-6 max-w-read text-muted">{person.intro}</p>
      <p className="mt-3 max-w-read">{person.status}</p>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
        <a className="button" href={`mailto:${person.email}`}>
          Email me
        </a>
        <a className="link" href={person.resume} target="_blank" rel="noopener noreferrer">
          Open my resume
        </a>
      </div>
    </section>

    <section aria-labelledby="featured">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 pb-4">
        <h2 id="featured" className="text-heading">
          Selected work
        </h2>
        <Link to="/work" className="link">
          See all six projects
        </Link>
      </div>
      {featured.map((slug) => (
        <ProjectRow key={slug} project={getProject(slug) as Project} heading="h3" />
      ))}
    </section>
  </div>
);

export default Home;
