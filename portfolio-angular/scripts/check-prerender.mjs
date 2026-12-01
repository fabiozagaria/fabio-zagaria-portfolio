import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { JSDOM, VirtualConsole } from 'jsdom';

const directory = resolve(process.argv[2] ?? 'dist/portfolio-angular/browser');
const origin = 'https://fabiozagaria.com';
const config = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'));
const sitemap = await readFile(resolve(directory, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
assert.ok(urls.length > 10);
assert.equal(urls.length, new Set(urls).size);

const titleByUrl = new Map();
const descriptionByUrl = new Map();
const identityByUrl = new Map();
async function checkPage(path) {
  const rule = config.rewrites.find(({ source }) => new RegExp(`^${source}$`).test(path));
  assert.ok(rule, `Missing rewrite for ${path}`);
  if (path !== '/' && !rule.statusCode) {
    await assert.rejects(readFile(resolve(directory, `.${path}/index.html`)), { code: 'ENOENT' });
  }
  const html = await readFile(resolve(directory, `.${rule.destination}`), 'utf8');
  assert.doesNotMatch(html, /fabio-zagaria-portfolio\.vercel\.app/i);
  const { window } = new JSDOM(html, { virtualConsole: new VirtualConsole() });
  try {
    const { document } = window;
    const tag = (selector) => document.querySelector(selector)?.getAttribute('content');
    const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href');
    const structured = [...document.querySelectorAll('script[type="application/ld+json"]')].flatMap(
      (script) => JSON.parse(script.textContent)['@graph'],
    );
    const heading = document.querySelector('main h1')?.textContent?.trim();
    assert.ok(heading, `Missing initial content for ${path}`);
    assert.ok(document.title, `Missing title for ${path}`);
    assert.equal(document.documentElement.lang, 'it');
    // Uno stato di caricamento nell'HTML statico coprirebbe contenuti già pronti fino all'idratazione.
    assert.equal(
      document.querySelector('[aria-busy="true"], .image-loading'),
      null,
      `Loading state in the static HTML for ${path}`,
    );

    if (rule.statusCode === 404) {
      assert.equal(heading, 'Pagina non trovata');
      assert.equal(tag('meta[name="robots"]'), 'noindex');
      assert.equal(canonical, undefined);
      assert.equal(tag('meta[name="description"]'), undefined);
      assert.equal(tag('meta[property="og:title"]'), undefined);
      assert.equal(tag('meta[name="twitter:title"]'), undefined);
      assert.equal(structured.length, 0);
      return;
    }

    const url = origin + path;
    const description = tag('meta[name="description"]');
    assert.ok(description, `Missing description for ${path}`);
    assert.equal(tag('meta[name="robots"]'), 'index, follow');
    assert.equal(canonical, url);
    assert.equal(tag('meta[property="og:url"]'), url);
    assert.equal(tag('meta[property="og:title"]'), document.title);
    assert.equal(tag('meta[name="twitter:title"]'), document.title);
    assert.equal(tag('meta[property="og:description"]'), description);
    assert.equal(tag('meta[name="twitter:description"]'), description);
    assert.match(tag('meta[property="og:image"]'), /^https:\/\/fabiozagaria\.com\//);
    assert.equal(tag('meta[name="twitter:image"]'), tag('meta[property="og:image"]'));
    assert.equal(tag('meta[name="twitter:card"]'), 'summary_large_image');
    assert.equal(
      document.querySelector('link[rel="describedby"]')?.getAttribute('href'),
      '/llms.txt',
    );
    assert.equal(
      structured.filter((node) => node['@type'] === 'ProfilePage').length,
      path === '/about' ? 1 : 0,
    );
    titleByUrl.set(path, document.title);
    descriptionByUrl.set(path, description);
    identityByUrl.set(path, structured);
  } finally {
    window.close();
  }
}

for (const url of urls) {
  assert.ok(url.startsWith(origin + '/'));
  await checkPage(new URL(url).pathname);
}
assert.equal(new Set(titleByUrl.values()).size, urls.length);
assert.equal(new Set(descriptionByUrl.values()).size, urls.length);
const home = identityByUrl.get('/');
const about = identityByUrl.get('/about');
for (const type of ['WebSite', 'Person']) {
  const id = (graph) => graph.find((entry) => entry['@type'] === type)?.['@id'];
  assert.ok(id(home));
  assert.equal(id(home), id(about));
}
assert.equal(about.find((node) => node['@type'] === 'ProfilePage').url, origin + '/about');
for (const path of ['/missing', '/404', '/about;test=1', '/projects/%6Aobflow']) {
  await checkPage(path);
}
console.log(`Verificati ${urls.length} documenti canonici e la 404 prerenderizzata.`);
