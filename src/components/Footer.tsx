import { person } from '../data/site';

const Footer = () => (
  <footer className="mt-24 border-t border-rule">
    <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-8 text-small">
      <p className="text-muted">
        {person.name}, {person.location}
      </p>
      <ul className="flex flex-wrap gap-x-6">
        <li>
          <a className="link" href={`mailto:${person.email}`}>
            Email
          </a>
        </li>
        <li>
          <a className="link" href={person.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </li>
        <li>
          <a className="link" href={person.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </li>
        <li>
          <a className="link" href={person.resume} target="_blank" rel="noopener noreferrer">
            Resume
          </a>
        </li>
      </ul>
    </div>
  </footer>
);

export default Footer;
