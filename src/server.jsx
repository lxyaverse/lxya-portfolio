import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { person } from './data/site';
import { lost, pages, SITE_URL } from './pages/list';

const safe = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const schema = {
  '@context': 'https://schema.org', '@type': 'Person', '@id': `${SITE_URL}/#person`, name: person.name, url: `${SITE_URL}/`, jobTitle: person.role, email: `mailto:${person.email}`,
  sameAs: [person.github, person.linkedin], alumniOf: { '@type': 'CollegeOrUniversity', name: 'The LNM Institute of Information Technology' },
  address: { '@type': 'PostalAddress', addressLocality: 'Jaipur', addressRegion: 'Rajasthan', addressCountry: 'IN' },
};

const html = (page, { css, app, fonts }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${safe(page.title)}</title>
<meta name="description" content="${safe(page.description)}">
${page === lost ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${SITE_URL}${page.path}">`}
<meta name="theme-color" content="#050505"><meta name="color-scheme" content="dark">
<meta property="og:type" content="website"><meta property="og:site_name" content="Lakshya Mittal"><meta property="og:title" content="${safe(page.title)}"><meta property="og:description" content="${safe(page.description)}"><meta property="og:url" content="${SITE_URL}${page.path}"><meta property="og:image" content="${SITE_URL}/share/${page.slug ?? (page.path === '/' ? 'home' : page.path.slice(1))}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/mark.svg" type="image/svg+xml"><link rel="icon" href="/favicon.ico" sizes="32x32"><link rel="apple-touch-icon" href="/touch-icon.png"><link rel="manifest" href="/manifest.json">
${fonts.map((file) => `<link rel="preload" href="${file}" as="font" type="font/woff2" crossorigin>`).join('')}
<script>document.documentElement.classList.add('js');setTimeout(function(){document.documentElement.classList.add('ready')},3500)</script>
<style>${css}</style>
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<script type="module" src="${app}"></script>
</head>
<body>
<canvas id="core" aria-hidden="true"></canvas>
<div id="root">${renderToString(<App path={page.path} />)}</div>
</body>
</html>
`;

export const files = (assets) => [...pages, lost].map((page) => ({ file: page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`, text: html(page, assets) }));
export const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((page) => `  <url><loc>${SITE_URL}${page.path}</loc></url>`).join('\n')}\n</urlset>\n`;
