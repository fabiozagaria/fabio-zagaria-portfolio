import { writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import repositories from '../src/app/data/portfolio-repositories.json' with { type: 'json' };

const username = 'fabiozagaria';
const outputPath = 'src/assets/data/repository-updates.json';

function dateLabel(date) {
  return new Intl.DateTimeFormat('it-IT', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Rome',
  }).format(date);
}

async function github(repository, path, { allowNotFound = false, request = fetch } = {}) {
  const response = await request(`https://api.github.com/repos/${username}/${repository}/${path}`, {
    headers: {
      Accept: 'application/vnd.github+json',
      ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
    },
  });
  if (allowNotFound && response.status === 404) return null;
  if (!response.ok) throw new Error(`GitHub API ${response.status} per ${repository} (${path})`);
  return response.json();
}

// Confronta i tag per precedenza SemVer, non per data o ordine alfabetico.
const semver =
  /^v?(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$/;
const digits = /^\d+$/;

function compareVersion(a, b) {
  for (let i = 0; i < 3; i++) {
    if (a.core[i] !== b.core[i]) return a.core[i] > b.core[i] ? 1 : -1;
  }
  if (!a.pre || !b.pre) return Number(!a.pre) - Number(!b.pre);
  for (let i = 0; i < Math.min(a.pre.length, b.pre.length); i++) {
    const left = a.pre[i];
    const right = b.pre[i];
    if (left === right) continue;
    const leftNumber = digits.test(left);
    const rightNumber = digits.test(right);
    if (leftNumber && rightNumber) return BigInt(left) > BigInt(right) ? 1 : -1;
    if (leftNumber !== rightNumber) return leftNumber ? -1 : 1;
    return left > right ? 1 : -1;
  }
  return a.pre.length - b.pre.length;
}

export function highestVersionTag(tags) {
  let best;
  for (const { name } of tags) {
    const match = semver.exec(name);
    if (!match) continue;
    const pre = match[4]?.split('.');
    if (pre?.some((part) => /^0\d+$/.test(part))) continue;
    const candidate = { name, core: match.slice(1, 4).map(BigInt), pre };
    if (!best || compareVersion(candidate, best) > 0) best = candidate;
  }
  return best?.name;
}

async function latestTag(repository, request) {
  const tags = [];
  for (let page = 1; ; page++) {
    const batch = await github(repository, `tags?per_page=100&page=${page}`, { request });
    if (!Array.isArray(batch)) throw new Error(`Risposta tag non valida per ${repository}`);
    tags.push(...batch);
    if (batch.length < 100) break;
  }
  const name = highestVersionTag(tags);
  return name
    ? { name, url: `https://github.com/${username}/${repository}/tree/${encodeURIComponent(name)}` }
    : undefined;
}

export async function repositoryUpdate({ repository, kind }, request = fetch) {
  const payload = await github(repository, 'commits?per_page=1', { request });
  if (!Array.isArray(payload)) throw new Error(`Risposta GitHub non valida per ${repository}`);
  const [commit] = payload;
  if (!commit) return null;

  const [release, versionTag] = await Promise.all([
    github(repository, 'releases/latest', { allowNotFound: true, request }),
    latestTag(repository, request),
  ]);
  if (release && (typeof release.tag_name !== 'string' || typeof release.html_url !== 'string')) {
    throw new Error(`Risposta release non valida per ${repository}`);
  }
  const datetime = commit.commit.committer?.date ?? commit.commit.author.date;
  const date = new Date(datetime);

  return {
    repository,
    datetime,
    dateLabel: dateLabel(date),
    items: [
      {
        kind,
        release: release ? { name: release.tag_name, url: release.html_url } : undefined,
        versionTag,
        hash: commit.sha.slice(0, 7),
        message: commit.commit.message.split('\n')[0],
        dateLabel: dateLabel(date),
        url: commit.html_url,
      },
    ],
  };
}

async function main() {
  const results = [];
  const failures = [];
  for (const repository of repositories) {
    try {
      const update = await repositoryUpdate(repository);
      if (update) results.push(update);
    } catch (error) {
      failures.push(error.message);
    }
  }

  if (failures.length) {
    throw new Error(`Aggiornamento interrotto, nessun dato pubblicato. ${failures.join('; ')}`);
  }

  if (results.length === 0) {
    throw new Error('Nessun repository idoneo trovato, nessun dato pubblicato.');
  }

  await writeFile(outputPath, `${JSON.stringify(results, null, 2)}\n`);
  console.log(`Aggiornati ${results.length} repository in ${outputPath}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
