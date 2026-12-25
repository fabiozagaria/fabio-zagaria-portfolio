import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright';

const root = resolve('dist/portfolio-angular/browser');
const { rewrites } = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'));
const sitemap = await readFile(resolve(root, 'sitemap.xml'), 'utf8');
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname);
const privacyPath = '/assets/privacy.html';
const missingPath = '/privacy-regression-missing-page';
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

const server = createServer(async (req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname;
  const file = resolve(root, '.' + path);
  if (!file.startsWith(root + sep) && file !== root) {
    res.writeHead(400).end();
    return;
  }
  const asset = await readFile(file).catch(() => undefined);
  if (asset) {
    res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
    res.end(asset);
    return;
  }
  const rule = rewrites.find(({ source }) => new RegExp(`^${source}$`).test(path));
  try {
    const html = await readFile(resolve(root, '.' + rule.destination));
    res.writeHead(rule.statusCode ?? 200, { 'Content-Type': types['.html'] });
    res.end(html);
  } catch {
    res.writeHead(500).end();
  }
});

let browser;
let origin;
before(async () => {
  await new Promise((ready) => server.listen(0, '127.0.0.1', ready));
  origin = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch({ executablePath: process.env.PRIVACY_CHROMIUM });
});
after(async () => {
  await browser?.close();
  await new Promise((done) => server.close(done));
});

async function withAudit(run) {
  const context = await browser.newContext({ reducedMotion: 'reduce', serviceWorkers: 'block' });
  const unexpected = [];
  const responses = [];
  const errors = [];
  try {
    const page = await context.newPage();
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('response', (response) => {
      responses.push(
        response.headerValues('set-cookie').then((values) => {
          if (values.length) unexpected.push(`Set-Cookie: ${response.url()}`);
        }),
      );
    });
    await context.route('**/*', (route) => {
      const request = route.request();
      const { origin: host, pathname } = new URL(request.url());
      if (host !== origin || pathname.startsWith('/_vercel/') || request.method() !== 'GET') {
        unexpected.push(`${request.method()} ${request.url()}`);
        return route.abort();
      }
      return route.continue();
    });
    await run(page);
    await page.waitForLoadState('networkidle');
    await Promise.all(responses);
    assert.deepEqual(errors, [], 'Browser errors');
    assert.deepEqual(unexpected, [], 'Unexpected requests or cookie headers');
    assert.deepEqual(await context.cookies(), []);
    assert.deepEqual(await page.evaluate(() => Object.keys(sessionStorage)), []);
    assert.equal(await page.locator('iframe, frame, embed, object').count(), 0);
  } finally {
    await context.close();
  }
}

for (const path of [...paths, privacyPath, missingPath]) {
  test(`clean visit to ${path}`, async () => {
    await withAudit(async (page) => {
      const response = await page.goto(origin + path);
      assert.equal(response.status(), path === missingPath ? 404 : 200);
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.evaluate(() => document.fonts.ready);
      await page.waitForLoadState('networkidle');
      assert.deepEqual(await page.evaluate(() => Object.keys(localStorage)), []);
      if (path === privacyPath) {
        assert.equal(await page.locator('html').getAttribute('lang'), 'it');
        assert.equal(await page.locator('section[lang="en"] h2').textContent(), 'Privacy notice');
        assert.equal(await page.locator('a[href^="mailto:"]').count(), 2);
      }
    });
  });
}

test('explicit language and theme choices stay local and survive navigation and reload', async () => {
  await withAudit(async (page) => {
    await page.goto(origin);
    await page.locator('.c-language-toggle button').last().click();
    await page.locator('.theme-toggle').click();
    const readPreferences = () => page.evaluate(() => ({ ...localStorage }));
    const preferences = await readPreferences();
    assert.deepEqual(Object.keys(preferences).sort(), ['color-theme', 'portfolio-language']);
    assert.equal(preferences['portfolio-language'], 'en');
    assert.match(preferences['color-theme'], /^(dark|light)$/);
    const menuToggle = page.locator('.c-nav__toggle');
    if (await menuToggle.isVisible()) await menuToggle.click();
    await page.locator('#nav-menu a[href="/contact"]').click();
    await page.waitForURL('**/contact');
    await page.reload();
    assert.equal(await page.locator('html').getAttribute('lang'), 'en');
    assert.deepEqual(await readPreferences(), preferences);
  });
});
