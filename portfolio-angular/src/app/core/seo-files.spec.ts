// @ts-expect-error TypeScript non ricava i tipi dagli import attributes
import indexHtml from '../../index.html' with { loader: 'text' };
// @ts-expect-error TypeScript non ricava i tipi dagli import attributes
import llmsTxt from '../../assets/seo/llms.txt' with { loader: 'text' };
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

describe('llms.txt', () => {
  const text = llmsTxt as string;
  const lines = text.split(/\r?\n/);
  const entry = /^- \[[^\]]+\]\((https:\/\/[^)\s]+)\)(?:: .+)?$/;
  const links = lines.flatMap((line) => line.match(entry)?.[1] ?? []);
  const sitemapUrls = Array.from(
    (sitemapXml as string).matchAll(/<loc>([^<]+)<\/loc>/g),
    ([, u]) => u,
  );

  it('uses the llmstxt.org v2.1 heading, summary and independently enumerable links', () => {
    expect(lines[0]).toBe('# Fabio Zagaria');
    expect(lines.find((line) => line.trim() !== '' && !line.startsWith('#'))).toMatch(/^> /);
    expect(lines.filter((line) => /^# /.test(line))).toHaveLength(1);
    const firstSection = lines.findIndex((line) => line.startsWith('## '));
    expect(firstSection).toBeGreaterThan(1);
    for (const section of text.split(/^## .+$/m).slice(1)) {
      const entries = section.split(/\r?\n/).filter((line) => line.trim());
      expect(entries.length).toBeGreaterThan(0);
      for (const line of entries) {
        expect(line, line).toMatch(entry);
        expect(line.match(/\]\(/g), line).toHaveLength(1);
      }
    }
    expect(new Set(links).size).toBe(links.length);
    expect(html).toContain('<link rel="describedby" href="/llms.txt" />');
  });

  it('presents every project of the site with its own page', () => {
    for (const project of PROJECTS) expect(links).toContain(`${SITE}/projects/${project.id}`);
  });

  it('contains every URL in the sitemap as a standalone entry', () => {
    for (const url of sitemapUrls) expect(links, url).toContain(url);
  });

  it('links only pages listed in the sitemap or files published by the site', () => {
    const files = [
      '/sitemap.xml',
      '/assets/privacy.html',
      '/assets/documents/CV.pdf',
      '/assets/documents/CV-en.pdf',
      '/assets/documents/Attestato_LabForWeb_Fabio_Zagaria.pdf',
      '/assets/documents/Attestato_PCAcademy_Fabio_Zagaria.pdf',
    ].map((path) => SITE + path);
    for (const url of links.filter((link) => link.startsWith(SITE)))
      expect([...sitemapUrls, ...files], url).toContain(url);
  });
});
