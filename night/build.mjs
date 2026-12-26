// Builds the site into build/. With --serve it also runs it on http://localhost:3000 and rebuilds when a file changes.
import { cp, mkdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { watch } from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { build } from 'esbuild';

process.chdir(path.join(import.meta.dirname, '..'));
const serve = process.argv.includes('--serve');
const out = 'build';

// Only these three may reach the browser. They are public by design.
const env = {};
for (const file of ['.env', '.env.local']) {
  const text = await readFile(file, 'utf8').catch(() => '');
  for (const [, key, value] of text.matchAll(/^\s*(REACT_APP_EMAILJS_\w+)\s*=\s*"?([^"\r\n]*)"?\s*$/gm)) env[key] = value;
}
const define = Object.fromEntries(['SERVICE_ID', 'TEMPLATE_ID', 'PUBLIC_KEY'].map((name) => {
  const key = `REACT_APP_EMAILJS_${name}`;
  return [`process.env.${key}`, JSON.stringify(process.env[key] ?? env[key] ?? '')];
}));

async function make() {
  const began = Date.now();
  await rm(out, { recursive: true, force: true });
  await cp('public', out, { recursive: true });
  const shared = { bundle: true, minify: !serve, logLevel: 'error', loader: { '.woff2': 'file' }, assetNames: '[name]-[hash]', entryNames: '[name]-[hash]', chunkNames: '[name]-[hash]', outdir: `${out}/static`, publicPath: '/static', metafile: true };
  const [app, css, text] = await Promise.all([
    build({ ...shared, entryPoints: ['night/app.ts'], format: 'esm', splitting: true, target: 'es2021', define: { ...define, 'process.env.NODE_ENV': '"production"' } }),
    build({ ...shared, entryPoints: ['night/style.css'], write: false }),
    build({ entryPoints: ['night/pages.ts'], bundle: true, format: 'esm', platform: 'node', write: false, logLevel: 'error' }),
  ]);
  const { pages, missing, html, SITE_URL } = await import(`data:text/javascript;base64,${Buffer.from(text.outputFiles[0].text).toString('base64')}`);
  const fonts = [];
  for (const file of css.outputFiles) if (file.path.endsWith('.woff2')) { await writeFile(file.path, file.contents); fonts.push(`/static/${path.basename(file.path)}`); }
  const files = {
    css: css.outputFiles.find((file) => file.path.endsWith('.css')).text.trim(),
    app: `/static/${path.basename(Object.keys(app.metafile.outputs).find((name) => /\/app-[^/]+\.js$/.test(name)))}`,
    fonts,
  };
  for (const page of [...pages, missing]) {
    await mkdir(path.dirname(path.join(out, page.file)), { recursive: true });
    await writeFile(path.join(out, page.file), html(page, files));
  }
  await writeFile(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((page) => `  <url><loc>${SITE_URL}${page.path}</loc></url>`).join('\n')}\n</urlset>\n`);
  console.log(`Built ${pages.length} pages and the 404 page in ${Date.now() - began} ms.`);
}
await make();

if (serve) {
  const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.pdf': 'application/pdf', '.json': 'application/json', '.xml': 'application/xml', '.txt': 'text/plain' };
  const port = Number(process.env.PORT) || 3000;
  http.createServer(async (request, response) => {
    const name = decodeURIComponent(new URL(request.url, 'http://x').pathname);
    const base = path.resolve(out);
    const tries = name === '/' ? ['index.html'] : [name, `${name}.html`];
    for (const one of tries) {
      const file = path.join(base, one);
      if (!file.startsWith(base) || !(await stat(file).catch(() => null))?.isFile()) continue;
      const data = await readFile(file);
      const type = types[path.extname(file)] ?? 'application/octet-stream';
      const part = /^bytes=(\d*)-(\d*)$/.exec(request.headers.range ?? '');
      if (part) {
        const from = Number(part[1] || 0), to = Math.min(data.length - 1, part[2] ? Number(part[2]) : data.length - 1);
        response.writeHead(206, { 'Content-Type': type, 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${from}-${to}/${data.length}`, 'Content-Length': to - from + 1 });
        response.end(data.subarray(from, to + 1));
      } else { response.writeHead(200, { 'Content-Type': type, 'Accept-Ranges': 'bytes', 'Content-Length': data.length, 'Cache-Control': 'no-cache' }); response.end(data); }
      return;
    }
    response.writeHead(404, { 'Content-Type': types['.html'] });
    response.end(await readFile(path.join(base, '404.html')));
  }).listen(port, '127.0.0.1', () => console.log(`Open http://localhost:${port}`));
  let timer;
  for (const folder of ['night', 'public']) watch(folder, { recursive: true }, () => { clearTimeout(timer); timer = setTimeout(() => make().catch((error) => console.error(error.message)), 250); });
}
