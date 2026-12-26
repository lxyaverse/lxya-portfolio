// Draws the 1200 x 630 link preview for each page, using the built site's own figures and fonts.
// Run after a build: npm run build && npm run share-images
// Set CHROME to the browser's path if it is not in the usual Windows place.
import { execFileSync } from 'node:child_process';
import { mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const chrome = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const work = await mkdtemp(path.join(os.tmpdir(), 'share-'));
const media = path.resolve('build/static/media');
const names = await readdir(media);
const font = (family) => pathToFileURL(path.join(media, names.find((name) => name.startsWith(`${family}-latin-wght-normal`)))).href;
const css = await readFile('src/index.css', 'utf8');

const draw = async (name, title, line, figure = '', slug = '') => {
  const accent = slug ? css.match(new RegExp(`\\n  \\[data-project='${slug}'\\] \\{ --project: ([\\d ]+);`))[1] : '168 71 42';
  const page = path.join(work, `${name}.html`);
  await writeFile(
    page,
    `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:F;src:url(${font('fraunces')});font-weight:100 900}
@font-face{font-family:I;src:url(${font('inter')});font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#f6f3ec;color:#1c1917;font-family:I;padding:72px;display:flex;align-items:center;gap:56px}
div{flex:1}h1{font:400 ${figure ? 84 : 104}px/1 F;letter-spacing:-.02em}
p{font-size:34px;line-height:1.35;margin-top:28px;color:#625950}
b{display:block;font:400 28px F;margin-top:44px;color:#a8472a}
svg{width:460px;height:auto;color:rgb(${accent})}</style>
<div><h1>${title}</h1><p>${line}</p><b>lxyaverse.me</b></div>${figure}`
  );
  execFileSync(chrome, [
    '--headless=new', '--hide-scrollbars', '--allow-file-access-from-files', '--window-size=1200,630',
    `--user-data-dir=${path.join(work, 'profile')}`, '--virtual-time-budget=2000',
    `--screenshot=${path.resolve('public/og', `${name}.png`)}`, pathToFileURL(page).href,
  ], { stdio: 'ignore' });
};

for (const file of await readdir('build/work')) {
  const html = await readFile(path.join('build/work', file), 'utf8');
  const slug = file.replace('.html', '');
  const [, title] = html.match(/<h1[^>]*>(.*?)<\/h1>/);
  const [, line] = html.match(/name="description" content="([^"]*)"/);
  await draw(slug, title, line, html.match(/<svg viewBox="0 0 320 200".*?<\/svg>/)[0], slug);
}
await draw('home', 'Lakshya Mittal', 'I build production web products, then keep them running.');
await draw('work', 'Work', 'Six projects, each with its proof and its limits.');
await draw('about', 'About', 'Experience, education, skills and results.');
await draw('contact', 'Contact', 'Open to internships, full-stack roles and open-source work.');
await rm(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
