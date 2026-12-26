import { person, SITE_URL } from '../data/site';
import { getProject, projects } from '../data/projects';

export interface PageMeta {
  title: string;
  description: string;
  path: string;
  image: string;
  imageAlt: string;
  index: boolean;
}

const page = (path: string, title: string, description: string, image: string, index = true): PageMeta => ({
  path,
  title,
  description,
  image: `${SITE_URL}/og/${image}.png`,
  imageAlt: title,
  index,
});

export const routes = ['/', '/work', ...projects.map(({ slug }) => `/work/${slug}`), '/about', '/contact'];

export const metaFor = (pathname: string): PageMeta => {
  const path = pathname.replace(/\/+$/, '') || '/';
  const project = getProject(path.match(/^\/work\/([^/]+)$/)?.[1]);
  if (project) return page(path, `${project.name}: ${project.kind} | ${person.name}`, project.summary, project.slug);

  switch (path) {
    case '/':
      return page('/', `${person.name} | Full-stack developer`, `Six projects you can run on the page. ${person.intro}`, 'home');
    case '/work':
      return page(
        path,
        `Work | ${person.name}`,
        'Six projects by Lakshya Mittal that you can run on the page: AI tools, web apps and developer tools, each with its proof and its limits.',
        'work'
      );
    case '/about':
      return page(
        path,
        `About | ${person.name}`,
        'Experience at Ascure Technologies and Magma Core, education at LNMIIT Jaipur, skills and results.',
        'about'
      );
    case '/contact':
      return page(path, `Contact | ${person.name}`, `Email Lakshya Mittal or send a message. ${person.status}`, 'contact');
    default:
      return page('/404', `Page not found | ${person.name}`, 'This page does not exist.', 'home', false);
  }
};

/** The tags that differ between pages. Written into each page at build time. */
export const headTags = (meta: PageMeta) => {
  const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const url = SITE_URL + meta.path;
  const tags = [
    `<title>${escape(meta.title)}</title>`,
    `<meta name="description" content="${escape(meta.description)}" />`,
    `<meta name="robots" content="${meta.index ? 'index, follow, max-image-preview:large' : 'noindex'}" />`,
    `<meta property="og:title" content="${escape(meta.title)}" />`,
    `<meta property="og:description" content="${escape(meta.description)}" />`,
    `<meta property="og:image" content="${meta.image}" />`,
    `<meta property="og:image:alt" content="${escape(meta.imageAlt)}" />`,
  ];
  if (meta.index) tags.push(`<link rel="canonical" href="${url}" />`, `<meta property="og:url" content="${url}" />`);
  return tags.join('\n    ');
};

/** Keeps the title and tags right when a visitor moves between pages without a reload. */
export const applyMeta = (meta: PageMeta) => {
  const set = (selector: string, attribute: string, value: string) =>
    document.head.querySelector(selector)?.setAttribute(attribute, value);
  const url = SITE_URL + meta.path;
  document.title = meta.title;
  set('meta[name="description"]', 'content', meta.description);
  set('meta[property="og:title"]', 'content', meta.title);
  set('meta[property="og:description"]', 'content', meta.description);
  set('meta[property="og:image"]', 'content', meta.image);
  set('meta[property="og:image:alt"]', 'content', meta.imageAlt);
  set('meta[property="og:url"]', 'content', url);
  set('link[rel="canonical"]', 'href', url);
};
