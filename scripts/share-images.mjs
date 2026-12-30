// Makes the picture shown when a page is shared on LinkedIn: public/share/<page>.png, 1200 by 627.
// Run it after a build when a page is added or its heading changes. It needs Google Chrome.
import { execFile } from 'node:child_process';
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { promisify } from 'node:util';

const chrome = process.env.CHROME_PATH ?? 'google-chrome';
const root = resolve('dist/privent-website/browser');
const out = resolve('public/share');
const work = await mkdtemp(join(tmpdir(), 'share-'));
const run = promisify(execFile);

const sitemap = await readFile(join(root, 'sitemap.xml'), 'utf8');
const paths = [...sitemap.matchAll(/<loc>https:\/\/[^/]+(\/[^<]*)<\/loc>/g)].map((m) => m[1]);
const stylesheet = (await readdir(root)).find((file) => /^styles.*\.css$/.test(file));

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

async function draw(path) {
  const page = await readFile(join(root, path, 'index.html'), 'utf8');
  const heading = page
    .match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1]
    .replace(/<span[^>]*>/g, ' ')
    .replace(/<[^>]+>/g, '')
    .trim();
  const text = path === '/' ? 'You know IDIRA.<br>We know how to run it.' : heading;
  const part = (name) => page.match(new RegExp(`<${name}[ >][\\s\\S]*?</${name}>`))?.[0] ?? '';
  const scene = part('app-sketch') || part('app-scene');
  // The blog is light.
  const blog = path.startsWith('/blog');
  // The footer has the logo for dark backgrounds.
  const logo = (page.match(/<app-logo[ >][\s\S]*?<\/app-logo>/g)?.at(blog ? 0 : -1) ?? '')
    .replace('src="images/', `src="file://${root}/images/`)
    .replace('loading="lazy"', '');
  const name = path.slice(1).replaceAll('/', '-') || 'home';
  const file = join(work, `${name}.html`);

  await writeFile(
    file,
    `<!doctype html><meta charset="utf-8">
    <link rel="stylesheet" href="file://${join(root, stylesheet)}">
    ${(page.match(/<style[\s\S]*?<\/style>/g) ?? []).join('')}
    <style>
      body { margin: 0; width: 1200px; height: 627px; padding: 64px 72px; color: #fff; overflow: hidden;
        display: flex; flex-direction: column; justify-content: space-between; }
      main { display: flex; align-items: center; justify-content: space-between; gap: 48px; }
      h1 { font-size: ${text.length > 60 ? 58 : 68}px; line-height: 1.12; max-width: ${scene ? 660 : 1000}px; }
      app-scene { display: block !important; width: 330px !important; flex: none; }
      app-sketch { width: 500px !important; max-width: none !important; flex: none; }
      app-logo { zoom: 1.6; }
      body:has(.blog) { color: var(--color-navy); }
      body:has(.blog) h1 { font-size: ${text.length > 60 ? 50 : 58}px; max-width: 580px; }
      footer { display: flex; align-items: center; justify-content: space-between; font-size: 28px; }
    </style>
    <body class="${blog ? '' : 'navy-field'}">
      <div${blog ? ' class="blog"' : ''}>${logo}</div>
      <main><h1>${text}</h1>${scene}</main>
      <footer><span>IDIRA (CyberArk) specialists</span><span>privent.co.uk</span></footer>`,
  );
  await run(chrome, [
    '--headless',
    '--no-sandbox',
    '--hide-scrollbars',
    '--allow-file-access-from-files',
    `--user-data-dir=${join(work, name)}`,
    '--window-size=1200,627',
    '--virtual-time-budget=2000',
    `--screenshot=${join(out, `${name}.png`)}`,
    `file://${file}`,
  ]);
}

// Four at a time, because each picture opens its own browser.
const queue = [...paths];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let path = queue.shift(); path; path = queue.shift()) await draw(path);
  }),
);
await rm(work, { recursive: true, force: true });
console.log(`public/share: ${paths.length} pictures`);
