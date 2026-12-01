import { mkdir, readFile, rename } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

const directory = resolve(process.argv[2] ?? 'dist/portfolio-angular/browser');
const config = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'));

for (const rule of config.rewrites.filter(({ destination }) =>
  destination.startsWith('/__pages/'),
)) {
  // Keep the prerendered files away from public path lookups. Vercel otherwise resolves
  // encoded aliases to an on-disk directory before applying the explicit route rules.
  const source = rule.statusCode === 404 ? '/__not-found/index.html' : `${rule.source}/index.html`;
  const target = resolve(directory, `.${rule.destination}`);
  await mkdir(dirname(target), { recursive: true });
  await rename(resolve(directory, `.${source}`), target);
}
