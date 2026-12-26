import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router-dom/server';
import type { StaticHandlerContext } from 'react-router-dom/server';
import { person, SITE_URL } from './data/site';
import { getProject } from './data/projects';
import type { Project } from './data/projects';
import { headTags, metaFor, routes } from './lib/meta';
import { routeTable } from './routes';

export { routes, SITE_URL };

const personId = `${SITE_URL}/#person`;

const personSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': personId,
      name: person.name,
      url: `${SITE_URL}/`,
      jobTitle: person.role,
      email: `mailto:${person.email}`,
      address: { '@type': 'PostalAddress', addressLocality: 'Jaipur', addressRegion: 'Rajasthan', addressCountry: 'IN' },
      affiliation: { '@type': 'CollegeOrUniversity', name: 'The LNM Institute of Information Technology' },
      sameAs: [person.github, person.linkedin],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: person.name,
      inLanguage: 'en',
      publisher: { '@id': personId },
    },
  ],
};

const projectSchema = (project: Project) => ({
  '@context': 'https://schema.org',
  '@type': 'SoftwareSourceCode',
  name: project.name,
  description: project.summary,
  url: `${SITE_URL}/work/${project.slug}`,
  codeRepository: project.sourceUrl,
  author: { '@type': 'Person', '@id': personId, name: person.name },
});

/** Used by scripts/prerender.mjs to turn one address into finished HTML. */
export const render = async (path: string) => {
  const handler = createStaticHandler(routeTable);
  const context = (await handler.query(new Request(SITE_URL + path))) as StaticHandlerContext;
  const router = createStaticRouter(handler.dataRoutes, context);
  const html = renderToString(
    <StrictMode>
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </StrictMode>
  );

  const project = getProject(path.split('/')[2]);
  const schema = project ? projectSchema(project) : path === '/' || path === '/about' ? personSchema : null;
  const head =
    headTags(metaFor(path)) +
    (schema ? `\n    <script type="application/ld+json">${JSON.stringify(schema)}</script>` : '');
  return { html, head };
};
