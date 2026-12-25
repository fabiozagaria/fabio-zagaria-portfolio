import assert from 'node:assert/strict';
import test from 'node:test';
import { highestVersionTag, repositoryUpdate } from './repository-updates.mjs';

const config = { repository: 'sample', kind: 'Backend' };
const commit = {
  sha: '123456789',
  html_url: 'https://github.com/fabiozagaria/sample/commit/123456789',
  commit: { author: { date: '2026-12-01T12:00:00Z' }, message: 'Latest commit\nDetails' },
};
const json = (body) => Response.json(body);

test('follows SemVer version and prerelease precedence', () => {
  const tags = ['nightly', 'v1.10.0-rc.1', 'v1.9.9', 'v1.10.0', '01.11.0'];
  assert.equal(highestVersionTag(tags.map((name) => ({ name }))), 'v1.10.0');
  assert.equal(highestVersionTag([{ name: 'nightly' }]), undefined);
  assert.equal(
    highestVersionTag(['v2.0.0-rc.2', 'v2.0.0-rc.10', 'v2.0.0-rc.099'].map((name) => ({ name }))),
    'v2.0.0-rc.10',
  );
});

test('keeps the release and the independently paginated version tag separate', async () => {
  const result = await repositoryUpdate(config, async (url) => {
    if (url.includes('/commits?')) return json([commit]);
    if (url.endsWith('/releases/latest')) {
      return json({
        tag_name: 'v1.9.0',
        html_url: 'https://github.com/fabiozagaria/sample/releases/tag/v1.9.0',
      });
    }
    if (url.endsWith('&page=1'))
      return json(Array.from({ length: 100 }, () => ({ name: 'v1.9.0' })));
    if (url.endsWith('&page=2')) return json([{ name: 'v1.10.0' }]);
    throw new Error(`Unexpected request: ${url}`);
  });
  assert.equal(result.datetime, commit.commit.author.date);
  assert.equal(result.items[0].release.name, 'v1.9.0');
  assert.equal(result.items[0].versionTag.name, 'v1.10.0');
  assert.match(result.items[0].versionTag.url, /\/tree\/v1\.10\.0$/);
});

test('missing release is normal; API errors are not treated as missing metadata', async () => {
  const request = (status) => async (url) => {
    if (url.includes('/commits?')) return json([commit]);
    if (url.includes('/tags?')) return json([]);
    return new Response(null, { status });
  };
  const result = await repositoryUpdate(config, request(404));
  assert.equal(result.items[0].release, undefined);
  assert.equal(result.items[0].versionTag, undefined);
  await assert.rejects(repositoryUpdate(config, request(403)), /GitHub API 403/);
});
