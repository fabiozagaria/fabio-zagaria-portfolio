// Verifica dopo la build che HTML, Markdown, llms.txt, llms-full.txt e header HTTP raccontino la stessa cosa.
import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { JSDOM, VirtualConsole } from 'jsdom';
import { canonicalDocuments, markdownPath, ORIGIN, readDocument } from './ai-files.mjs';

const directory = resolve(process.argv[2] ?? 'dist/portfolio-angular/browser');
const config = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'));
const read = (path) => readFile(resolve(directory, `.${path}`), 'utf8');
const exists = (path) =>
  access(resolve(directory, `.${path}`)).then(
    () => true,
    () => false,
  );

const sitemap = await read('/sitemap.xml');
const sitemapPaths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  ([, url]) => new URL(url).pathname,
);
const documents = canonicalDocuments(config);
assert.deepEqual(
  documents.map(({ path }) => path).sort(),
  [...sitemapPaths].sort(),
  'Pagine canoniche di vercel.json e sitemap divergono',
);

const index = await read('/llms.txt');
const full = await read('/llms-full.txt');
const lines = index.split('\n');
const entry = /^- \[([^\]]+)\]\((https:\/\/[^)\s]+)\)(?:: (.+))?$/;
const entries = lines.map((line) => line.match(entry)).filter(Boolean);
const indexUrls = entries.map(([, , url]) => url);

// Struttura llmstxt.org v2.1: un solo H1, poi il riassunto in blockquote, poi sezioni H2 di soli link.
assert.equal(lines[0], '# Fabio Zagaria');
assert.equal(lines.filter((line) => line.startsWith('# ')).length, 1);
assert.match(
  lines.find((line) => line.trim() && !line.startsWith('#')),
  /^> \S/,
);
for (const section of index.split(/^## .+$/m).slice(1)) {
  const items = section.split('\n').filter((line) => line.trim());
  assert.ok(items.length, 'Sezione di llms.txt vuota');
  for (const line of items) {
    assert.match(line, entry, line);
    assert.equal(line.match(/\]\(/g).length, 1, `Un solo link per voce: ${line}`);
  }
}
assert.equal(new Set(indexUrls).size, indexUrls.length, 'Link duplicati in llms.txt');
assert.ok(full.startsWith(index.trimEnd()), 'llms-full.txt deve iniziare con llms.txt');

// Ogni link interno di llms.txt porta a un file pubblicato.
for (const url of indexUrls.filter((url) => url.startsWith(ORIGIN))) {
  const { pathname } = new URL(url);
  assert.ok(
    await exists(pathname === '/' ? '/index.html' : pathname),
    `Link interno senza file: ${url}`,
  );
}

// Il badge porta un'età calcolata al momento della build: è escluso con data-agent-skip.
const STALE = /Commit recente/;
for (const document of documents) {
  const page = await readDocument(directory, document);
  const markdown = await read(markdownPath(document.path));

  // Il Markdown pubblicato è quello derivato dall'HTML pubblicato.
  assert.equal(markdown, page.markdown, `Markdown non aggiornato per ${document.path}`);
  assert.ok(
    markdown.includes(`# ${page.heading}\n`),
    `H1 assente nel Markdown di ${document.path}`,
  );
  assert.doesNotMatch(
    markdown,
    STALE,
    `Età relativa calcolata in build nel Markdown di ${document.path}`,
  );
  assert.doesNotMatch(markdown, /!\[\]\(/, `Immagine senza testo alternativo in ${document.path}`);
  assert.doesNotMatch(
    markdown,
    /nuova scheda/i,
    `Avviso per i lettori di schermo in ${document.path}`,
  );
  assert.doesNotMatch(
    markdown,
    /\]\([^)\s]+\)\[/,
    `Link attaccati senza separatore in ${document.path}`,
  );
  assert.doesNotMatch(
    markdown,
    /localhost|vercel\.app\/__|\/__pages\//,
    `Indirizzo interno in ${document.path}`,
  );
  assert.ok(full.includes(markdown.trimEnd()), `${document.path} manca in llms-full.txt`);

  // Indice: ogni pagina compare con la sua versione Markdown; i progetti con lo stato mostrato.
  const listed = entries.find(([, , url]) => url === page.markdownUrl);
  assert.ok(listed, `${page.markdownUrl} manca in llms.txt`);
  if (document.path.startsWith('/projects/')) {
    assert.ok(page.status, `Stato assente nell'HTML di ${document.path}`);
    assert.equal(listed[1], page.heading);
    assert.ok(
      listed[3].endsWith(`Stato: ${page.status}.`),
      `Stato divergente per ${document.path}`,
    );
    assert.ok(markdown.includes(page.status), `Stato assente nel Markdown di ${document.path}`);
    for (const link of page.links) {
      assert.ok(indexUrls.includes(link.url), `${link.kind} di ${document.path} manca in llms.txt`);
      assert.ok(
        markdown.includes(`](${link.url})`),
        `${link.url} manca nel Markdown di ${document.path}`,
      );
    }
  }

  // Discovery: <link> nell'HTML e header Link su Vercel puntano agli stessi file.
  const html = await readFile(resolve(directory, `.${document.file}`), 'utf8');
  const { window } = new JSDOM(html, { virtualConsole: new VirtualConsole() });
  const head = window.document.head;
  const alternate = head.querySelector('link[rel="alternate"][type="text/markdown"]');
  assert.equal(
    alternate?.getAttribute('href'),
    markdownPath(document.path),
    `alternate Markdown in ${document.path}`,
  );
  assert.equal(alternate?.getAttribute('hreflang'), 'it');
  assert.equal(head.querySelector('link[rel="describedby"]')?.getAttribute('href'), '/llms.txt');
  window.close();

  const rule = config.headers.find(({ source }) => source === document.path);
  const link = rule?.headers.find(({ key }) => key === 'Link')?.value;
  assert.equal(
    link,
    `<${markdownPath(document.path)}>; rel="alternate"; type="text/markdown"; hreflang="it", </llms.txt>; rel="describedby"`,
    `Header Link di ${document.path}`,
  );
}

// La 404 non ha una versione Markdown né un header Link.
assert.equal(await exists('/404.md'), false);
const markdownRule = config.headers.find(({ source }) =>
  new RegExp(`^${source}$`).test('/about.md'),
);
assert.equal(
  markdownRule?.headers.find(({ key }) => key === 'Content-Type')?.value,
  'text/markdown; charset=utf-8',
);
assert.equal(markdownRule.headers.find(({ key }) => key === 'X-Robots-Tag')?.value, 'noindex');

// Fatti minimi che un agente deve poter ricavare con una sola richiesta a llms.txt.
assert.match(index, /^> .*Junior Backend Developer/m);
assert.ok(index.includes('## Progetti') && index.includes('## Repository'));
assert.match(index, /Stato: Concluso\./);
assert.match(index, /Stato: In sviluppo\./);
assert.match(
  index,
  /\[Intelligenza Umana\]\(https:\/\/fabiozagaria\.com\/intelligenza-umana\.md\)/,
);

console.log(
  `Verificate ${documents.length} versioni Markdown, llms.txt (${entries.length} voci) e llms-full.txt.`,
);
