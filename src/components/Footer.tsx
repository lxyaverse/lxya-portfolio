import { person } from '../data/site';

const links = [
  { label: 'Email', href: `mailto:${person.email}` },
  { label: 'GitHub', href: person.github },
  { label: 'LinkedIn', href: person.linkedin },
  { label: 'Resume', href: person.resume },
];

const Footer = () => (
  <footer className="relative z-[2] bg-room">
    <div className="wrap flex flex-wrap items-end justify-between gap-x-12 gap-y-6 py-12">
      <p className="max-w-[30rem]">
        Made by {person.name} in {person.location.split(',')[0]}. Every page here is built from the same 720 blocks, drawn with Three.js.
      </p>
      <ul className="flex flex-wrap gap-x-6">
        {links.map(({ label, href }) => (
          <li key={label}>
            <a className="link" href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  </footer>
);

export default Footer;
