// Genera nella build Markdown delle pagine, /llms.txt e /llms-full.txt dall'HTML prerenderizzato.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import {
  canonicalDocuments,
  llmsFullTxt,
  llmsTxt,
  markdownPath,
  readDocument,
} from './ai-files.mjs';

const directory = resolve(process.argv[2] ?? 'dist/portfolio-angular/browser');
const config = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'));

const pages = [];
for (const document of canonicalDocuments(config))
  pages.push(await readDocument(directory, document));

for (const page of pages) {
  const target = resolve(directory, `.${markdownPath(page.path)}`);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, page.markdown);
}
const index = llmsTxt(pages);
await writeFile(resolve(directory, 'llms.txt'), index);
await writeFile(resolve(directory, 'llms-full.txt'), llmsFullTxt(index, pages));
console.log(`Generati ${pages.length} documenti Markdown, llms.txt e llms-full.txt.`);
