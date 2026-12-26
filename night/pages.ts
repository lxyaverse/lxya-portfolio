// Every page as plain HTML. The build writes these to files, so the text is there before any script runs.
import { education, experience, principles, skillGroups, wins } from './data/about';
import { features, gallery, numbers, songs } from './data/more';
import { projects } from './data/projects';
import type { Project } from './data/projects';
import { person, SITE_URL } from './data/site';

const safe = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const each = <T>(list: readonly T[], write: (item: T, index: number) => string) => list.map(write).join('');
const out = (href: string, text: string, kind = 'link') => `<a class="${kind}" href="${href}" target="_blank" rel="noopener">${text}</a>`;
const flame = '<svg class="flame" viewBox="0 0 12 18" aria-hidden="true"><path d="M6 0c.6 3.6 5.600 5.700 5.600 11A5.600 6.200 0 0 1 .4 11C.4 8 2.700 7 3 4.200 4.400 5 5.700 3.300 6 0Z"/></svg>';

export interface Page { path: string; file: string; title: string; description: string; station: string; image: string; body: string; kind?: string }

const home = `
<div class="intro">
  <h1 tabindex="-1">I’m Lakshya Mittal. I build web products, then keep them running.</h1>
  <p>Six lanterns stand on this hill, one for each project. Open a project and its lantern lights.</p>
</div>
<nav class="six" aria-label="Projects">
  <p class="count" data-count>Pick a lantern</p>
  <ul>${each(projects, (p, i) => `<li><a href="/work/${p.slug}" data-lantern="${i}">${flame}<b>${p.name}</b><span>${p.kind}</span></a></li>`)}</ul>
</nav>`;

const work = `
<header class="top">
  <h1 tabindex="-1">Six projects</h1>
  <p class="lead">Each one has something you can try on its page.</p>
</header>
<ol class="rows">${each(projects, (p, i) => `
  <li><a href="/work/${p.slug}" data-lantern="${i}">
    <h2>${flame}${p.name}</h2>
    <p>${safe(p.summary)}</p>
    <p class="dim">${safe(p.result)}. ${p.stack.slice(0, 4).join(', ')}.</p>
  </a></li>`)}
</ol>
<p class="after">${out(`${person.github}?tab=repositories`, 'All my public code on GitHub')}</p>`;

const picture = (file: string, alt: string, caption: string, width: number, height: number, wait = true) => `
  <figure><a href="/shots/${file}-1600.webp" target="_blank" rel="noopener" aria-label="Open this picture full size"><img src="/shots/${file}-800.webp" srcset="/shots/${file}-800.webp 800w, /shots/${file}-1600.webp ${width}w" sizes="(min-width: 60rem) 44rem, 92vw" width="${width}" height="${height}" alt="${safe(alt)}"${wait ? ' loading="lazy"' : ''} decoding="async"></a>
  <figcaption>${safe(caption)}</figcaption></figure>`;

const project = (p: Project, i: number) => {
  const next = projects[(i + 1) % projects.length];
  const shots = gallery[p.slug] ?? [];
  return `
<header class="top">
  <h1 tabindex="-1">${p.name}</h1>
  <p class="lead">${safe(p.summary)}</p>
  <p class="actions">${p.liveUrl ? `${out(p.liveUrl, 'Open the live site', 'button')}${out(p.sourceUrl, 'Read the code')}` : out(p.sourceUrl, 'Read the code', 'button')}</p>
  ${p.liveNote ? `<p class="dim">Live site: ${safe(p.liveNote)}.</p>` : ''}
  <p class="lit" role="status" data-lit></p>
</header>
<dl class="numbers">${each(numbers[p.slug], (n) => `<div><dt>${safe(n.label)}</dt><dd>${n.value}</dd></div>`)}</dl>
<section class="try js-only" aria-labelledby="try"><h2 id="try">${safe(p.question)}</h2><div data-demo="${p.slug}"></div><p class="dim">${safe(p.origin)}</p></section>
<section><h2>The problem</h2>${each(p.problem, (t) => `<p>${safe(t)}</p>`)}<p>Made for: ${safe(p.audience[0].toLowerCase() + p.audience.slice(1))}</p></section>
${p.shot || shots.length ? `<section class="shots"><h2>What it looks like</h2>${p.shot ? picture(p.slug, p.shot.alt, p.shot.caption, p.shot.width, p.shot.height) : ''}${each(shots, (s) => picture(s.file, s.alt, s.caption, s.width, s.height))}</section>` : ''}
<section><h2>What you can do in it</h2><dl class="features">${each(features[p.slug], (f) => `<div><dt>${safe(f.title)}</dt><dd>${safe(f.detail)}</dd></div>`)}</dl></section>
<section><h2>How it works</h2><p>${safe(p.how.intro)}</p><ol class="steps">${each(p.how.steps, (s) => `<li><b>${safe(s.title)}</b> ${safe(s.detail)}</li>`)}</ol></section>
${p.decision ? `<section><h2>${safe(p.decision.title)}</h2>${each(p.decision.body, (t) => `<p>${safe(t)}</p>`)}</section>` : ''}
<section><h2>Does it work?</h2><ul>${each(p.proof.points, (t) => `<li>${safe(t)}</li>`)}</ul><p>${safe(p.proof.measured)}</p></section>
<section><h2>What it can’t do</h2><ul>${each(p.limits, (t) => `<li>${safe(t)}</li>`)}</ul></section>
<section><h2>Built with</h2><p>${p.stack.join(', ')}</p></section>
<a class="next" href="/work/${next.slug}" data-lantern="${(i + 1) % projects.length}"><span>Next lantern</span><b>${next.name}</b></a>`;
};

const names = new Map(projects.map((p) => [p.slug as string, p.name]));
const about = `
<header class="top">
  <h1 tabindex="-1">About me</h1>
  <p class="lead">${safe(person.intro)}</p>
  <p>${safe(person.status)} I live in ${person.location}.</p>
  <p class="actions">${out(person.resume, 'Open my resume', 'button')}<a class="link" href="/contact">Write to me</a></p>
</header>
<section><h2>Where I have worked</h2>${each(experience, (e) => `<article><h3>${safe(e.role)}</h3><p class="dim">${safe(e.place)}, ${e.where}. ${e.when}.</p><ul>${each(e.points, (t) => `<li>${safe(t)}</li>`)}</ul></article>`)}</section>
<section><h2>Education</h2>${each(education, (e) => `<article><h3>${safe(e.title)}</h3><p class="dim">${safe(e.place)}. ${e.when}.</p><p>${safe(e.detail)}</p></article>`)}</section>
<section><h2>How I work</h2><dl class="features">${each(principles, (p) => `<div><dt>${safe(p.title)}</dt><dd>${safe(p.body)}</dd></div>`)}</dl></section>
<section><h2>What I use, and where</h2>${each(skillGroups, (g) => `<h3>${g.title}</h3><dl class="skills">${each(g.skills, (s) => `<div><dt>${safe(s.name)}</dt><dd>${s.usedIn
  .map((u) => (typeof u === 'string' ? `<a href="/work/${u}">${names.get(u)}</a>` : u.href ? out(u.href, safe(u.label), '') : safe(u.label)))
  .join(', ')}</dd></div>`)}</dl>`)}</section>
<section><h2>Results and certificates</h2>${each(wins, (w) => `<h3>${w.title}</h3>${w.note ? `<p class="dim">${w.note}</p>` : ''}<ul>${each(w.items, (item) => `<li>${safe(item.name)} <span class="dim">${safe(item.by)}, ${item.when}</span></li>`)}</ul>`)}</section>`;

const field = (name: string, label: string, type: string, complete: string, needed = true) => `
  <p class="field"><label for="${name}">${label}</label>${type === 'area' ? `<textarea id="${name}" name="${name}" rows="6" required></textarea>` : `<input id="${name}" name="${name}" type="${type}" autocomplete="${complete}"${needed ? ' required' : ''}>`}<span class="wrong" id="${name}-wrong" hidden></span></p>`;
const contact = `
<header class="top">
  <h1 tabindex="-1">Write to me</h1>
  <p class="lead">${safe(person.status)}</p>
  <p class="actions"><a class="link" href="mailto:${person.email}">${person.email}</a>${out(person.github, 'GitHub')}${out(person.linkedin, 'LinkedIn')}</p>
</header>
<form class="js-only" data-form novalidate aria-label="Send a message">
  ${field('name', 'Your name', 'text', 'name')}${field('email', 'Your email', 'email', 'email')}${field('subject', 'Subject (optional)', 'text', 'off', false)}${field('message', 'Message', 'area', 'off')}
  <button class="button" type="submit">Send message</button>
  <p role="status" data-sent></p>
</form>`;

const lost = `
<header class="top"><h1 tabindex="-1">Nothing here but grass</h1><p class="lead">This page does not exist.</p>
<p class="actions"><a class="button" href="/">Go home</a><a class="link" href="/work">See the projects</a></p></header>`;

export const pages: Page[] = [
  { path: '/', file: 'index.html', title: 'Lakshya Mittal, full-stack developer', description: `${person.pitch} ${person.intro}`, station: 'home', image: 'home', body: home, kind: 'home' },
  { path: '/work', file: 'work.html', title: 'Projects by Lakshya Mittal', description: 'Six projects: an esports scouting tool, a study tutor, a multiplayer town, a freelance marketplace, a Jira app and a checker for AI agents.', station: 'work', image: 'work', body: work },
  ...projects.map((p, i) => ({ path: `/work/${p.slug}`, file: `work/${p.slug}.html`, title: `${p.name}, ${p.kind.toLowerCase()} by Lakshya Mittal`, description: p.summary, station: `lantern${i}`, image: `lantern${i}`, body: project(p, i) })),
  { path: '/about', file: 'about.html', title: 'About Lakshya Mittal', description: person.intro, station: 'about', image: 'about', body: about },
  { path: '/contact', file: 'contact.html', title: 'Contact Lakshya Mittal', description: person.status, station: 'contact', image: 'contact', body: contact },
];
export const missing: Page = { path: '/404', file: '404.html', title: 'Page not found, Lakshya Mittal', description: 'This page does not exist.', station: 'lost', image: 'lost', body: lost };

const nav = [['/work', 'Work'], ['/about', 'About'], ['/contact', 'Contact']];
const schema = {
  '@context': 'https://schema.org', '@type': 'Person', '@id': `${SITE_URL}/#person`, name: person.name, url: `${SITE_URL}/`, jobTitle: person.role, email: `mailto:${person.email}`,
  sameAs: [person.github, person.linkedin], alumniOf: { '@type': 'CollegeOrUniversity', name: 'The LNM Institute of Information Technology' },
  address: { '@type': 'PostalAddress', addressLocality: 'Jaipur', addressRegion: 'Rajasthan', addressCountry: 'IN' },
};

export const html = (page: Page, files: { css: string; app: string; fonts: string[] }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${safe(page.title)}</title>
<meta name="description" content="${safe(page.description)}">
${page === missing ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${SITE_URL}${page.path}">`}
<meta name="theme-color" content="#050607"><meta name="color-scheme" content="dark">
<meta property="og:type" content="website"><meta property="og:site_name" content="Lakshya Mittal"><meta property="og:title" content="${safe(page.title)}"><meta property="og:description" content="${safe(page.description)}"><meta property="og:url" content="${SITE_URL}${page.path}"><meta property="og:image" content="${SITE_URL}/world/${page.image}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="manifest" href="/manifest.json">
${each(files.fonts, (f) => `<link rel="preload" href="${f}" as="font" type="font/woff2" crossorigin>`)}
<script>document.documentElement.classList.add('js')</script>
<style>${files.css}</style>
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<script type="module" src="${files.app}"></script>
</head>
<body>
<a class="skip" href="#main">Skip to the page</a>
<picture id="still" aria-hidden="true"><source media="(max-aspect-ratio: 4/5)" srcset="/world/${page.image}-tall.webp"><img src="/world/${page.image}.webp" alt="" width="1600" height="900" fetchpriority="high"></picture>
<canvas id="world" aria-hidden="true"></canvas>
<div id="shade" aria-hidden="true"></div>
<header id="bar">
  <a class="name" href="/">Lakshya Mittal</a>
  <a class="lamps js-only" href="/work" aria-label="Lanterns">${each(projects, () => flame)}</a>
  <div class="music js-only">
    <button type="button" id="music-button" aria-expanded="false" aria-controls="music" aria-label="Music"><svg class="bars" viewBox="0 0 20 20" aria-hidden="true"><rect x="2" y="9" width="4" height="8"/><rect x="8" y="3" width="4" height="14"/><rect x="14" y="6" width="4" height="11"/></svg><span>Music</span></button>
    <div id="music" role="group" aria-label="Choose a song" hidden>
      <ul>${each(songs, (s) => `<li><button type="button" data-song="${s.file}" data-title="${s.title}" aria-label="Play ${s.title}"><svg viewBox="0 0 14 14" aria-hidden="true"><path class="play" d="M2 .8v12.400L13 7z"/><path class="pause" d="M1.500 1h4v12h-4zM8.500 1h4v12h-4z"/></svg><span>${s.title}</span><i>${s.length}</i></button></li>`)}</ul>
      <p class="volume"><label for="volume">Volume</label><input id="volume" type="range" min="0" max="1" step="0.05" value="0.4"></p>
      <p role="status" data-song-status></p>
    </div>
  </div>
  <button type="button" id="menu-button" class="js-only" aria-expanded="false" aria-controls="menu">Menu</button>
  <nav id="menu" aria-label="Main">${each(nav, ([to, label]) => `<a href="${to}"${page.path === to || page.path.startsWith(`${to}/`) ? ` aria-current="${page.path === to ? 'page' : 'true'}"` : ''}>${label}</a>`)}${out(person.resume, 'Resume', '')}</nav>
</header>
<main id="main" class="${page.kind ?? 'inner'}" data-station="${page.station}" data-image="${page.image}">${page.body}</main>
<div id="tag" aria-hidden="true"></div>
</body>
</html>
`;
export { SITE_URL };
