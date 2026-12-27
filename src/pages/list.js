import { projects } from '../data/projects';
import { person, SITE_URL } from '../data/site';
import { COLORS } from '../scene/colors';

export const SILVER = '#c9cdd2';
export const pages = [
  { path: '/', name: 'Home', title: 'Lakshya Mittal, full-stack developer', description: `${person.pitch} ${person.intro}` },
  { path: '/work', name: 'Work', title: 'Projects by Lakshya Mittal', description: 'Six projects: an esports scouting tool, a study tutor, a multiplayer town, a freelance marketplace, a Jira app and a checker for AI agents.' },
  ...projects.map((p) => ({ path: `/work/${p.slug}`, slug: p.slug, name: p.name, colour: COLORS[p.slug], title: `${p.name}, ${p.kind[0].toLowerCase()}${p.kind.slice(1)} by Lakshya Mittal`, description: p.summary })),
  { path: '/about', name: 'About', title: 'About Lakshya Mittal', description: person.intro },
  { path: '/experience', name: 'Experience', title: 'Experience, Lakshya Mittal', description: 'Full-stack intern at Ascure Technologies, LFX 2026 mentee at Magma Core, and a computer science degree at LNMIIT Jaipur.' },
  { path: '/contact', name: 'Contact', title: 'Contact Lakshya Mittal', description: person.status },
];
export const lost = { path: '/404', name: 'Lost', title: 'Page not found, Lakshya Mittal', description: 'This page does not exist.' };
export const find = (path) => pages.find((page) => page.path === (path.length > 1 ? path.replace(/\/$/, '') : path)) ?? lost;
export { SITE_URL };
