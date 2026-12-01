import vercelConfig from '../../../vercel.json';
// @ts-expect-error TypeScript non ricava i tipi dagli import attributes
import sitemapXml from '../../assets/seo/sitemap.xml' with { loader: 'text' };
import { routes } from './app.routes';
import { NOT_FOUND_BUILD_PATH } from './portfolio-url-serializer';

/**
 * Contratto tra tre fonti che devono restare allineate:
 * le rotte Angular, le rewrite di Vercel (200 per le pagine reali, 404 per il resto) e la sitemap.
 * Se si aggiunge un progetto o una pagina senza aggiornare vercel.json, il deep link
 * risponderebbe 404: questo test lo segnala prima del deploy.
 */
interface Rewrite {
  readonly source: string;
  readonly destination: string;
  readonly statusCode?: number;
}

const rewrites = vercelConfig.rewrites as Rewrite[];
const notFoundRewrite = rewrites.at(-1)!;

/** Le source usate sono gruppi regex senza parametri nominati: si convertono direttamente. */
const matches = (rewrite: Rewrite, path: string) => new RegExp(`^${rewrite.source}$`).test(path);
const firstRewrite = (path: string) => rewrites.find((rewrite) => matches(rewrite, path));

const appPaths = routes
  // redirectTo: '' è una stringa vuota: va confrontato con undefined, non per verità.
  .filter((route) => route.redirectTo === undefined && !route.data?.['noindex'])
  .map((route) => `/${route.path}`);

const sitemapPaths = Array.from(
  (sitemapXml as string).matchAll(/<loc>https:\/\/fabiozagaria\.com(\/[^<]*)<\/loc>/g),
  ([, path]) => path,
);

describe('routing contract (Angular, Vercel, sitemap)', () => {
  it('uses plain regex groups so the sources stay readable as regular expressions', () => {
    for (const rewrite of rewrites) expect(rewrite.source).not.toContain(':');
  });

  it('targets the HTML for every Angular page with the first matching rewrite', () => {
    expect(appPaths.length).toBeGreaterThan(10);
    for (const path of appPaths) {
      expect(firstRewrite(path), path).toEqual({
        source: path,
        destination: path === '/' ? '/index.html' : `${path}/index.html`,
      });
    }
  });

  it('answers 404 for anything else, after the real pages', () => {
    expect(notFoundRewrite).toEqual({
      source: '/(.*)',
      destination: `/${NOT_FOUND_BUILD_PATH}/index.html`,
      statusCode: 404,
    });
    for (const path of [
      '/pagina-inesistente',
      '/projects/inesistente',
      '/about/extra',
      '/ABOUT',
      '/about;test=1',
      '/projects/%6Aobflow',
      '/404',
      `/${NOT_FOUND_BUILD_PATH}`,
    ]) {
      expect(firstRewrite(path), path).toBe(notFoundRewrite);
    }
  });

  it('lists exactly the indexable pages in the sitemap', () => {
    expect([...sitemapPaths].sort()).toEqual([...appPaths].sort());
    expect(
      rewrites
        .filter((rewrite) => !rewrite.statusCode)
        .map(({ source }) => source)
        .sort(),
    ).toEqual([...appPaths].sort());
  });

  it('redirects the aliases to the canonical home page', () => {
    expect(vercelConfig.trailingSlash).toBe(false);
    expect(vercelConfig.redirects).toEqual(
      expect.arrayContaining([
        { source: '/home', destination: '/', permanent: true },
        { source: '/index.html', destination: '/', permanent: true },
      ]),
    );
  });
});
