// @ts-expect-error TypeScript non ricava i tipi dagli import attributes
import indexHtml from '../../index.html' with { loader: 'text' };
// @ts-expect-error TypeScript non ricava i tipi dagli import attributes
import llmsTxt from '../../assets/seo/llms.txt' with { loader: 'text' };
// @ts-expect-error TypeScript non ricava i tipi dagli import attributes
import sitemapXml from '../../assets/seo/sitemap.xml' with { loader: 'text' };
import { PROJECTS } from '../data/projects.data';

const SITE = 'https://fabiozagaria.com';

type Node = Record<string, unknown> & { '@id'?: string; '@type'?: string };

const html = indexHtml as string;
const graph = (
  JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)![1]) as {
    '@graph': Node[];
  }
)['@graph'];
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

  it('describes the home page and matches canonical and social metadata', () => {
    const person = byType('Person');
    expect(person['name']).toBe('Fabio Zagaria');
    expect(byType('ProfilePage')['url']).toBe(`${SITE}/`);
    expect(html).toContain(`<link rel="canonical" href="${SITE}/" />`);
    expect(html).toContain(`<meta property="og:image" content="${person['image']}" />`);
    expect(person['sameAs']).toContain('https://github.com/fabiozagaria');
  });
});

describe('llms.txt', () => {
  const text = llmsTxt as string;
  const lines = text.split(/\r?\n/);
  const links = Array.from(text.matchAll(/\]\((https:\/\/[^)\s]+)\)/g), ([, url]) => url);
  const sitemapUrls = Array.from(
    (sitemapXml as string).matchAll(/<loc>([^<]+)<\/loc>/g),
    ([, u]) => u,
  );

  it('follows the llmstxt.org layout: H1, summary blockquote, then H2 link sections', () => {
    expect(lines[0]).toBe('# Fabio Zagaria');
    expect(lines.find((line) => line.trim() !== '' && !line.startsWith('#'))).toMatch(/^> /);
    expect(lines.filter((line) => /^#{3,} /.test(line))).toEqual([]);
    const sections = lines.filter((line) => line.startsWith('## '));
    expect(sections.at(-1)).toBe('## Optional');
    const firstSection = lines.findIndex((line) => line.startsWith('## '));
    for (const line of lines.slice(firstSection).filter((l) => l.startsWith('- ')))
      expect(line, line).toMatch(/^- \[[^\]]+\]\(https:\/\/[^)]+\)/);
  });

  it('presents every project of the site with its own page', () => {
    for (const project of PROJECTS) expect(links).toContain(`${SITE}/projects/${project.id}`);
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
