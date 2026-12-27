// Lists every prerendered page in sitemap.xml, skipping redirects and pages marked noindex.
// A page without its own sharing picture gets the one of the home page.
import { access, copyFile, readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, join, relative, sep } from 'node:path';

const root = 'dist/privent-website/browser';
const origin = 'https://privent.co.uk';

const files = (await readdir(root, { recursive: true })).filter((f) => f.endsWith('index.html'));
const urls = [];
for (const file of files) {
  const html = await readFile(join(root, file), 'utf8');
  if (/http-equiv="refresh"/i.test(html) || /name="robots" content="noindex/i.test(html)) continue;
  const path = relative('.', dirname(file)).split(sep).join('/');
  urls.push(path ? `${origin}/${path}` : `${origin}/`);
}
urls.sort();

for (const url of urls) {
  const name = url.slice(origin.length + 1).replaceAll('/', '-') || 'home';
  const picture = join(root, 'share', `${name}.png`);
  await access(picture).catch(async () => {
    console.warn(`No sharing picture for ${url}. Run "npm run share-images" to make one.`);
    await copyFile(join(root, 'share/home.png'), picture).catch(() => undefined);
  });
}

await writeFile(
  join(root, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((url) => `  <url><loc>${url}</loc></url>`)
    .join('\n')}\n</urlset>\n`,
);
console.log(`sitemap.xml: ${urls.length} pages`);
