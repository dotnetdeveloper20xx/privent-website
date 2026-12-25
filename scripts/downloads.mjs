// Makes the PDFs in public/downloads by printing their pages, so page and PDF always say the same.
// Run it after a build when the checklist or the sample report changes. It needs Google Chrome.
import { execFile } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, resolve } from 'node:path';
import { promisify } from 'node:util';

const DOWNLOADS = {
  'cyberark-health-check-checklist': 'privent-cyberark-health-check-checklist.pdf',
  'sample-report': 'privent-sample-assessment-report.pdf',
};
const TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

const chrome = process.env.CHROME_PATH ?? 'google-chrome';
const root = 'dist/privent-website/browser';
const out = resolve('public/downloads');
const profile = await mkdtemp(join(tmpdir(), 'downloads-'));
await mkdir(out, { recursive: true });

const server = createServer(async (request, response) => {
  const path = new URL(request.url, 'http://localhost').pathname;
  const file = extname(path) ? path : join(path, 'index.html');
  try {
    const body = await readFile(join(root, file));
    response.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' });
    response.end(body);
  } catch {
    response.writeHead(404).end();
  }
});
await new Promise((ready) => server.listen(0, '127.0.0.1', ready));

for (const [page, file] of Object.entries(DOWNLOADS)) {
  await promisify(execFile)(chrome, [
    '--headless',
    '--no-sandbox',
    '--no-pdf-header-footer',
    `--user-data-dir=${profile}`,
    '--virtual-time-budget=5000',
    `--print-to-pdf=${join(out, file)}`,
    `http://127.0.0.1:${server.address().port}/${page}`,
  ]);
  console.log(join(out, file));
}
server.close();
await rm(profile, { recursive: true, force: true });
