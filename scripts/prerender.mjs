// Runs after the normal build. Writes every page as finished HTML, so the text is there
// before any JavaScript runs, and writes the sitemap from the same list of pages.
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const out = path.resolve('build');
const bundle = path.resolve('node_modules/.cache/prerender/entry-server.cjs');

await build({
  entryPoints: ['src/entry-server.tsx'],
  outfile: bundle,
  bundle: true,
  platform: 'node',
  format: 'cjs',
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
  logLevel: 'error',
});
const { default: server } = await import(pathToFileURL(bundle).href);

let template = await readFile(path.join(out, 'index.html'), 'utf8');

// The stylesheet is small, so it goes straight into the page and saves a request.
const link = template.match(/<link href="(\/static\/css\/[^"]+)" rel="stylesheet">/);
if (!link) throw new Error('Stylesheet link not found in build/index.html');
const css = (await readFile(path.join(out, link[1]), 'utf8')).replace(/\/\*# sourceMappingURL.*?\*\//, '');
const fonts = (await readdir(path.join(out, 'static/media'))).filter((name) =>
  /^special-gothic(-expanded-one)?-latin-(wght|400)-normal\..+\.woff2$/.test(name)
);
const preload = fonts
  .map((name) => `<link rel="preload" href="/static/media/${name}" as="font" type="font/woff2" crossorigin>`)
  .join('');
template = template.replace(link[0], () => `${preload}<style>${css}</style>`);

const write = async (route, file) => {
  const { html, head } = await server.render(route);
  const page = template
    .replace(/<title>.*?<\/title>/, () => head)
    .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`);
  if (!page.includes(html) || !page.includes(head)) throw new Error(`Could not fill the template for ${route}`);
  await mkdir(path.dirname(path.join(out, file)), { recursive: true });
  await writeFile(path.join(out, file), page);
};

for (const route of server.routes) await write(route, route === '/' ? 'index.html' : `${route.slice(1)}.html`);
await write('/404', '404.html');

const urls = server.routes.map((route) => `  <url><loc>${server.SITE_URL}${route}</loc></url>`).join('\n');
await writeFile(
  path.join(out, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);
await rm(path.dirname(bundle), { recursive: true });
console.log(`Prerendered ${server.routes.length} pages and the 404 page.`);
