// Draws a still picture of every block model with a clear background. The pages show these before
// the 3D has loaded, and wherever it cannot run. Usage: node scripts/posters.mjs [room ...]
// Set CHROME to the browser's path if it is not in the usual Windows place.
import { execFile } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
import { build } from 'esbuild';

const run = promisify(execFile);
const chrome = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const all = ['driftline', 'synapse-ai', 'maplewood', 'bridgr', 'decisiongraph', 'proofrail', 'work', 'about', 'contact', 'lost'];
const rooms = process.argv.slice(2).length ? process.argv.slice(2) : all;
const work = await mkdtemp(path.join(os.tmpdir(), 'posters-'));
const { outputFiles } = await build({ entryPoints: ['scripts/posters-entry.ts'], bundle: true, write: false, minify: true, format: 'iife' });
const page = path.join(work, 'page.html');
await writeFile(
  page,
  `<!doctype html><meta charset="utf-8"><style>${await readFile('src/rooms.css', 'utf8')}body{margin:0}</style><body><div id="root"></div><script>${outputFiles[0].text.replace(/<\/script/g, '<\\/script')}</script>`
);
await mkdir('public/posters', { recursive: true });

const draw = async (room) => {
  const { stdout } = await run(
    chrome,
    ['--headless=new', '--use-angle=d3d11', '--ignore-gpu-blocklist', `--user-data-dir=${path.join(work, room)}`, '--window-size=1400,1100',
      '--virtual-time-budget=8000', '--dump-dom', `${pathToFileURL(page).href}#${room},1200,900`],
    { maxBuffer: 1 << 27, timeout: 60000 }
  );
  const picture = stdout.match(/data-picture="data:image\/webp;base64,([^"]+)"/);
  if (!picture) throw new Error(`No picture for ${room}: ${stdout.slice(-300)}`);
  const bytes = Buffer.from(picture[1], 'base64');
  await writeFile(`public/posters/${room}.webp`, bytes);
  console.log(`${room} ${Math.round(bytes.length / 1024)} KB`);
};
for (let i = 0; i < rooms.length; i += 5) await Promise.all(rooms.slice(i, i + 5).map(draw));
await rm(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }).catch(() => {});
