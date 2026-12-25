// Rappresentazioni per agenti e LLM derivate dall'HTML prerenderizzato.
// L'HTML è la fonte: il Markdown riporta ciò che resta nell'accessibility tree della pagina.
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { JSDOM, VirtualConsole } from 'jsdom';
import TurndownService from 'turndown';

export const ORIGIN = 'https://fabiozagaria.com';
const SITE_NAME = ' | Fabio Zagaria';

/** Indirizzo della versione Markdown di una pagina, secondo llmstxt.org. */
export function markdownPath(path) {
  return path === '/' ? '/index.html.md' : `${path}.md`;
}

/** Percorsi canonici serviti da Vercel, con il file HTML prerenderizzato di ciascuno. */
export function canonicalDocuments(config) {
  return config.rewrites
    .filter(({ statusCode }) => !statusCode)
    .map(({ source, destination }) => ({ path: source, file: destination }));
}

/**
 * Contenuti che non arrivano alle tecnologie assistive non arrivano neanche agli agenti.
 * `data-agent-skip` marca ciò che è vero solo nel momento della build (età relative) o è interfaccia.
 */
const HIDDEN = [
  '[aria-hidden="true"]',
  '[hidden]',
  '[data-agent-skip]',
  'nav',
  'script',
  'style',
  'template',
  'noscript',
  'canvas',
  'svg',
  'button',
  'iframe',
  'video',
  'img[alt=""]',
].join(', ');

function converter() {
  const service = new TurndownService({
    headingStyle: 'atx',
    bulletListMarker: '-',
    codeBlockStyle: 'fenced',
    emDelimiter: '_',
  });
  service.addRule('definitionTerm', {
    filter: 'dt',
    replacement: (content) => `\n\n**${content.trim()}**\n`,
  });
  service.addRule('definitionDescription', {
    filter: 'dd',
    replacement: (content) => `${content.trim()}\n`,
  });
  return service;
}

const turndown = converter();

function absolute(document) {
  for (const element of document.querySelectorAll('a[href], img[src]')) {
    const attribute = element.tagName === 'A' ? 'href' : 'src';
    const value = element.getAttribute(attribute);
    if (!value || value.startsWith('#') || value.startsWith('mailto:')) continue;
    element.setAttribute(attribute, new URL(value, `${ORIGIN}/`).href);
  }
}

const NEW_TAB = /\s*\([^()]*nuova scheda\)$|\s+in una nuova scheda$/i;

/** Nome accessibile di un link, senza l'avviso sulla nuova scheda, che a un agente non serve. */
export function accessibleName(link) {
  const label = link.getAttribute('aria-label')?.replace(NEW_TAB, '').trim();
  return label || link.textContent.trim().replace(/\s+/g, ' ');
}

const BLOCK = new Set(
  'ADDRESS ARTICLE ASIDE BLOCKQUOTE DD DETAILS DIV DL DT FIGCAPTION FIGURE FOOTER FORM H1 H2 H3 H4 H5 H6 HEADER HR LI MAIN NAV OL P PRE SECTION SUMMARY TABLE TBODY TD TH THEAD TR UL'.split(
    ' ',
  ),
);

/** Toglie i commenti di Angular (`<!---->`), che altrimenti separano elementi contigui nel DOM. */
function removeComments(root) {
  const walker = root.ownerDocument.createTreeWalker(root, 128 /* NodeFilter.SHOW_COMMENT */);
  const comments = [];
  while (walker.nextNode()) comments.push(walker.currentNode);
  for (const comment of comments) comment.remove();
}

/** Avvisi per i lettori di schermo dentro i link, come «(apre l'immagine intera in una nuova scheda)». */
function removeNewTabHints(root) {
  for (const element of root.querySelectorAll('a *:not(img)')) {
    if (/^\(?[^()]*nuova scheda\)?$/i.test(element.textContent.trim())) element.remove();
  }
}

/** Il CSS separa gli elementi in riga che Angular scrive senza spazi; nel testo li separa un punto mediano. */
function separateInlineSiblings(root) {
  // I componenti Angular (tag con trattino) contengono blocchi: non sono testo in riga.
  const inline = (element) =>
    !BLOCK.has(element.tagName) && !element.tagName.includes('-') && element.textContent.trim();
  for (const element of root.querySelectorAll('*')) {
    const next = element.nextSibling;
    if (next?.nodeType !== 1 || !inline(element) || !inline(next)) continue;
    // Nei titoli le parti sono spezzate solo dal layout, come il nome su due righe della home.
    const separator = element.closest('h1, h2, h3, h4, h5, h6') ? ' ' : ' · ';
    element.after(root.ownerDocument.createTextNode(separator));
  }
}

/** Legge un documento prerenderizzato e ne ricava metadati, semantica e Markdown. */
export async function readDocument(directory, { path, file }) {
  // Vercel usa i documenti impacchettati sotto /__pages/; Netlify serve le cartelle generate da Angular.
  const html = await readFile(resolve(directory, `.${file}`), 'utf8').catch((error) => {
    if (error.code !== 'ENOENT') throw error;
    return readFile(resolve(directory, `.${path === '/' ? '' : path}/index.html`), 'utf8');
  });
  const { window } = new JSDOM(html, { virtualConsole: new VirtualConsole() });
  try {
    const { document } = window;
    const main = document.querySelector('main');
    if (!main) throw new Error(`Manca <main> in ${file}`);
    absolute(document);
    const meta = (name) => document.querySelector(`meta[name="${name}"]`)?.getAttribute('content');
    const structured = [...document.querySelectorAll('script[type="application/ld+json"]')].flatMap(
      (script) => JSON.parse(script.textContent)['@graph'] ?? [],
    );

    const content = main.cloneNode(true);
    for (const element of content.querySelectorAll(HIDDEN)) element.remove();
    const status = content.querySelector('[data-status]')?.getAttribute('data-status') ?? null;
    const links = [...content.querySelectorAll('a[data-link-kind]')].map((link) => ({
      kind: link.getAttribute('data-link-kind'),
      label: link.textContent.trim().replace(/\s+/g, ' '),
      url: link.href,
    }));
    const documents = [...content.querySelectorAll('a[href*=".pdf"]')]
      .filter((link) => new URL(link.href).pathname.startsWith('/assets/documents/'))
      .map((link) => ({ label: accessibleName(link), url: link.href }));
    const email = content.querySelector('a[href^="mailto:"]')?.getAttribute('href')?.slice(7);
    for (const link of content.querySelectorAll('a[aria-label]')) {
      link.textContent = accessibleName(link);
    }
    removeComments(content);
    removeNewTabHints(content);
    separateInlineSiblings(content);
    const heading = content.querySelector('h1')?.textContent.trim().replace(/\s+/g, ' ') ?? '';
    const body = turndown
      .turndown(content.innerHTML)
      .replace(/\n{3,}/g, '\n\n')
      .trim();

    return {
      path,
      url: ORIGIN + (path === '/' ? '/' : path),
      markdownUrl: ORIGIN + markdownPath(path),
      title: path === '/' ? 'Home' : document.title.replace(SITE_NAME, '').trim(),
      heading,
      description: meta('description') ?? '',
      status,
      links,
      documents,
      email,
      structured,
      markdown: `${body}\n\n---\n\nVersione HTML: <${ORIGIN + (path === '/' ? '/' : path)}>. Indice del sito: <${ORIGIN}/llms.txt>.\n`,
    };
  } finally {
    window.close();
  }
}

const isProject = (page) => page.path.startsWith('/projects/');

const PROFILES = {
  'github.com': 'GitHub',
  'linkedin.com': 'LinkedIn',
  'x.com': 'X',
  'instagram.com': 'Instagram',
  'threads.com': 'Threads',
  'tiktok.com': 'TikTok',
  'youtube.com': 'YouTube',
};
const profileName = (url) => {
  const host = new URL(url).hostname.replace(/^www\./, '');
  return PROFILES[host] ?? host;
};

/** /llms.txt secondo la proposta llmstxt.org v2.1: un titolo, un riassunto, note e liste di link. */
export function llmsTxt(pages) {
  const home = pages.find((page) => page.path === '/');
  const person = home.structured.find((node) => node['@type'] === 'Person');
  const email = pages.map((page) => page.email).find(Boolean);
  const entry = (name, url, note) => `- [${name}](${url})${note ? `: ${note}` : ''}`;
  const unique = (items) => [...new Map(items.map((item) => [item.url, item])).values()];
  const projects = pages.filter(isProject);
  const linksOf = (kind) =>
    unique(
      projects.flatMap((page) =>
        page.links
          .filter((link) => link.kind === kind)
          .map((link) => ({ ...link, name: `${page.heading} · ${link.label}` })),
      ),
    );

  const sections = [
    [
      'Pagine',
      pages
        .filter((page) => !isProject(page))
        .map((page) => entry(page.title, page.markdownUrl, page.description)),
    ],
    [
      'Progetti',
      projects.map((page) =>
        entry(page.heading, page.markdownUrl, `${page.description} Stato: ${page.status}.`),
      ),
    ],
    ['Demo', linksOf('demo').map((link) => entry(link.name, link.url))],
    ['Documentazione API', linksOf('api-docs').map((link) => entry(link.name, link.url))],
    ['Repository', linksOf('repository').map((link) => entry(link.name, link.url))],
    [
      'Documenti',
      unique(pages.flatMap((page) => page.documents)).map((item) => entry(item.label, item.url)),
    ],
    ['Profili', (person.sameAs ?? []).map((url) => entry(profileName(url), url))],
    [
      'Altre risorse',
      [
        entry(
          'Contesto completo',
          `${ORIGIN}/llms-full.txt`,
          'questo indice seguito dal Markdown di tutte le pagine.',
        ),
        entry('Sitemap', `${ORIGIN}/sitemap.xml`, 'pagine indicizzabili.'),
      ],
    ],
  ].filter(([, items]) => items.length);

  return [
    `# ${person.name}`,
    '',
    `> ${person.description}`,
    '',
    `${person.jobTitle} a ${person.address.addressLocality}. Il sito è in italiano; le stesse pagine sono disponibili in inglese dal selettore della lingua. Ogni pagina ha una versione Markdown generata dall'HTML pubblicato, con lo stesso indirizzo seguito da \`.md\` (\`/index.html.md\` per la home). Gli stati dei progetti sono quelli mostrati nelle pagine.${email ? ` Contatto: ${email}.` : ''}`,
    '',
    ...sections.flatMap(([title, items]) => [`## ${title}`, '', ...items, '']),
  ].join('\n');
}

/** /llms-full.txt: l'indice seguito dal Markdown di ogni pagina, senza navigazione né footer. */
export function llmsFullTxt(index, pages) {
  return (
    [
      index.trimEnd(),
      ...pages.map((page) => `\n\n<!-- Fonte: ${page.url} -->\n\n${page.markdown.trimEnd()}`),
    ].join('') + '\n'
  );
}
