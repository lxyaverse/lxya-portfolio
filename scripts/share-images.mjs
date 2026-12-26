// Draws the 1200 x 630 link preview for each page from its room colour, its title and its still picture.
// Run after a build: npm run build && npm run share-images
// Set CHROME to the browser's path if it is not in the usual Windows place.
import { execFile } from 'node:child_process';
import { mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { promisify } from 'node:util';

const run = promisify(execFile);
const chrome = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const work = await mkdtemp(path.join(os.tmpdir(), 'share-'));
const media = path.resolve('build/static/media');
const names = await readdir(media);
const font = (start) => pathToFileURL(path.join(media, names.find((name) => name.startsWith(start) && name.endsWith('.woff2')))).href;
const rooms = await readFile('src/rooms.css', 'utf8');

// Where each picture sits so that it clears the words.
const place = {
  about: 'right:-130px;bottom:-24px;width:800px',
  contact: 'right:-24px;bottom:-10px;width:640px',
  maplewood: 'right:-30px;bottom:-40px;width:730px',
  bridgr: 'right:-24px;bottom:-40px;width:730px',
};

const draw = async (name, room, title, line) => {
  const page = path.join(work, `${name}.html`);
  await writeFile(
    page,
    `<!doctype html><meta charset="utf-8"><style>${rooms}
@font-face{font-family:D;src:url(${font('special-gothic-expanded-one-latin-400')})}
@font-face{font-family:S;src:url(${font('special-gothic-latin-wght')});font-weight:400 700}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;position:relative;background:rgb(var(--room));color:rgb(var(--room-ink));font:400 33px/1.35 S}
div{position:absolute;left:64px;top:60px;width:${title.length > 13 ? 640 : 720}px;z-index:1}
h1{font:400 ${title.length > 13 ? 74 : 86}px/1 D;letter-spacing:-.02em}
p{margin-top:24px;width:440px}b{position:absolute;left:64px;bottom:52px;font:400 26px D}
img{position:absolute;${place[room] ?? 'right:-20px;bottom:-30px;width:780px'}}</style>
<body data-room="${room}"><div><h1>${title}</h1><p>${line}</p></div><b>lxyaverse.me</b><img src="${pathToFileURL(path.resolve('public/posters', `${room}.webp`)).href}">`
  );
  await run(chrome, [
    '--headless=new', '--hide-scrollbars', '--allow-file-access-from-files', '--window-size=1200,630',
    `--user-data-dir=${path.join(work, `profile-${name}`)}`, '--virtual-time-budget=2000',
    `--screenshot=${path.resolve('public/og', `${name}.png`)}`, pathToFileURL(page).href,
  ]);
};

const jobs = [
  ['home', 'driftline', 'Pick a project and run it', 'Lakshya Mittal, full-stack developer'],
  ['work', 'work', 'Six projects came out of this box', 'Open one and run it'],
  ['about', 'about', 'Lakshya is Hindi for target', 'Full-stack developer, LNMIIT Jaipur'],
  ['contact', 'contact', 'Write to me', 'Open to internships, full-stack roles and open-source work'],
];
for (const file of await readdir('build/work')) {
  const html = await readFile(path.join('build/work', file), 'utf8');
  const slug = file.replace('.html', '');
  jobs.push([slug, slug, html.match(/<h1[^>]*>(.*?)<\/h1>/)[1], html.match(/name="description" content="([^"]*)"/)[1]]);
}
for (let i = 0; i < jobs.length; i += 5) await Promise.all(jobs.slice(i, i + 5).map((job) => draw(...job)));
await rm(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }).catch(() => {});
