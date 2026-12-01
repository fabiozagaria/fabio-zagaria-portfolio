// @ts-expect-error TypeScript non ricava i tipi dagli import attributes
import indexHtml from '../../index.html' with { loader: 'text' };
// @ts-expect-error TypeScript non ricava i tipi dagli import attributes
import sitemapXml from '../../assets/seo/sitemap.xml' with { loader: 'text' };
import { PROJECTS } from '../data/projects.data';
import identity from './portfolio-identity.json';

const SITE = 'https://fabiozagaria.com';

type Node = Record<string, unknown> & { '@id'?: string; '@type'?: string };

const html = indexHtml as string;
const graph: Node[] = identity['@graph'];
const byType = (type: string) => graph.find((node) => node['@type'] === type)!;
const ref = (value: unknown) => (value as { '@id': string })['@id'];

/** Tutti i riferimenti { "@id": ... } annidati nel grafo. */
function references(value: unknown): string[] {
  if (Array.isArray(value)) return value.flatMap(references);
  if (value && typeof value === 'object') {
    const entries = Object.entries(value);
    if (entries.length === 1 && entries[0][0] === '@id') return [entries[0][1] as string];
    return entries.flatMap(([key, inner]) => (key === '@id' ? [] : references(inner)));
  }
  return [];
}

describe('structured data (JSON-LD)', () => {
  it('links WebSite, ProfilePage and Person through resolvable @id references', () => {
    const ids = graph.map((node) => node['@id']);
    for (const id of references(graph)) expect(ids, id).toContain(id);

    const website = byType('WebSite');
    const profile = byType('ProfilePage');
    const person = byType('Person');
    expect(ref(profile['mainEntity'])).toBe(person['@id']);
    expect(ref(profile['isPartOf'])).toBe(website['@id']);
    expect(ref(person['mainEntityOfPage'])).toBe(profile['@id']);
    expect(ref(website['publisher'])).toBe(person['@id']);
  });

  it('describes the professional profile and matches site and social identity', () => {
    const person = byType('Person');
    expect(person['name']).toBe('Fabio Zagaria');
    expect(byType('ProfilePage')['url']).toBe(`${SITE}/about`);
    expect(byType('WebSite')['url']).toBe(`${SITE}/`);
    expect(html).toContain(`<link rel="canonical" href="${SITE}/" />`);
    expect(html).toContain(`<meta property="og:image" content="${person['image']}" />`);
    expect(person['sameAs']).toContain('https://github.com/fabiozagaria');
  });
});

// llms.txt, llms-full.txt e le versioni Markdown sono generati dopo la build:
// li verifica `npm run test:prerender` (scripts/check-ai-files.mjs).
describe('sitemap', () => {
  const sitemapUrls = Array.from(
    (sitemapXml as string).matchAll(/<loc>([^<]+)<\/loc>/g),
    ([, u]) => u,
  );

  it('lists every project of the data with its own page, from which the AI files are generated', () => {
    for (const project of PROJECTS) expect(sitemapUrls).toContain(`${SITE}/projects/${project.id}`);
    expect(html).toContain('<link rel="describedby" href="/llms.txt" />');
  });
});
