#!/usr/bin/env node
// Fetches the public GitHub activity of the portfolio owner and writes public/data/github.json.
//
//   GITHUB_TOKEN=... node scripts/fetch-github.mjs
//
// The token is optional (read-only, public data). Without it the REST limits are much lower
// and the contribution calendar is read from the public contributions page instead of GraphQL.
// If anything fails, the last good document is kept section by section; with no previous
// document, the seed parsed from docs/issues-jenkins.md is used. The token is only read from
// the environment and never written anywhere.

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  LOGIN, ORG, assertDocument, buildDocument, mergeItems, normalizeSearchItem,
  parseContributionsHtml, parseSeedMarkdown, withLevels,
} from './lib/github.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = resolve(root, process.env.GITHUB_DATA_OUT ?? 'public/data/github.json');
const SEED = resolve(root, 'docs/issues-jenkins.md');
const TOKEN = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';
const API = process.env.GITHUB_API_URL || 'https://api.github.com';
// Lets the fallback path be tested: SIMULATE_API_FAILURE=1 makes every request fail.
const SIMULATE_FAILURE = process.env.SIMULATE_API_FAILURE === '1';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (...a) => console.log('[github]', ...a);

async function request(url, { accept = 'application/vnd.github+json', json = true, body } = {}) {
  if (SIMULATE_FAILURE) throw new Error('simulated API failure');
  const headers = {
    accept,
    'user-agent': 'portfolio-activity-fetcher',
    'x-github-api-version': '2022-11-28',
  };
  if (TOKEN) headers.authorization = `Bearer ${TOKEN}`;
  if (body) headers['content-type'] = 'application/json';
  let lastError;
  for (let attempt = 0; attempt < 5; attempt++) {
    let res;
    try {
      res = await fetch(url, { headers, method: body ? 'POST' : 'GET', body, signal: AbortSignal.timeout(20000) });
    } catch (err) {
      lastError = err;
      await sleep(1000 * 2 ** attempt);
      continue;
    }
    if (res.ok) return json ? res.json() : res.text();
    const remaining = res.headers.get('x-ratelimit-remaining');
    const reset = Number(res.headers.get('x-ratelimit-reset')) * 1000;
    const retryAfter = Number(res.headers.get('retry-after')) * 1000;
    lastError = new Error(`${res.status} ${res.statusText} for ${url}`);
    if (res.status === 403 || res.status === 429) {
      const wait = retryAfter || (remaining === '0' && reset ? reset - Date.now() + 1000 : 2000 * 2 ** attempt);
      // Do not hang a CI job for a long rate-limit window: give up and use the fallback.
      if (wait > 90000) throw new Error(`rate limited for ${Math.round(wait / 1000)} s`);
      log(`rate limited, waiting ${Math.round(wait / 1000)} s`);
      await sleep(Math.max(wait, 1000));
      continue;
    }
    if (res.status >= 500) {
      await sleep(1000 * 2 ** attempt);
      continue;
    }
    throw lastError;
  }
  throw lastError;
}

async function searchAll(q, role) {
  const items = [];
  for (let page = 1; page <= 10; page++) {
    const data = await request(`${API}/search/issues?q=${encodeURIComponent(q)}&per_page=100&page=${page}&sort=created&order=desc`);
    items.push(...data.items.map((i) => normalizeSearchItem(i, role)));
    if (data.items.length < 100 || items.length >= Math.min(data.total_count, 1000)) break;
    if (!TOKEN) await sleep(6500); // unauthenticated search: 10 requests per minute
  }
  return items;
}

async function fetchJenkinsItems() {
  const authored = await searchAll(`author:${LOGIN} org:${ORG} type:pr`, 'author');
  const reviewed = await searchAll(`reviewed-by:${LOGIN} org:${ORG} type:pr -author:${LOGIN}`, 'reviewer');
  const assigned = await searchAll(`assignee:${LOGIN} org:${ORG} type:issue`, 'assignee');
  const involved = await searchAll(`involves:${LOGIN} org:${ORG} type:issue`, 'participant');
  return mergeItems(authored, reviewed, assigned, involved);
}

async function fetchCalendar() {
  if (TOKEN) {
    const query = `query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{weeks{contributionDays{date contributionCount}}}}}}`;
    const data = await request(`${API}/graphql`, { body: JSON.stringify({ query, variables: { login: LOGIN } }) });
    const weeks = data?.data?.user?.contributionsCollection?.contributionCalendar?.weeks;
    if (!weeks) throw new Error('GraphQL calendar missing');
    return withLevels(weeks.flatMap((w) => w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount }))));
  }
  const html = await request(`https://github.com/users/${LOGIN}/contributions`, { accept: 'text/html', json: false });
  const days = parseContributionsHtml(html);
  if (days.length < 300) throw new Error(`contributions page parsed only ${days.length} days`);
  return days;
}

async function fetchCommits() {
  const data = await request(
    `${API}/search/commits?q=${encodeURIComponent(`author:${LOGIN}`)}&sort=committer-date&order=desc&per_page=30`,
  );
  return data.items.map((c) => ({
    repo: c.repository.full_name,
    sha: c.sha.slice(0, 7),
    message: String(c.commit.message).split('\n')[0].slice(0, 140),
    url: c.html_url,
    date: new Date(c.commit.committer?.date ?? c.commit.author.date).toISOString(),
  }));
}

async function readJson(path) {
  try {
    return assertDocument(JSON.parse(await readFile(path, 'utf8')));
  } catch {
    return null;
  }
}

async function seedDocument() {
  if (!existsSync(SEED)) return null;
  const items = parseSeedMarkdown(await readFile(SEED, 'utf8'));
  return buildDocument({ items, source: 'seed' });
}

async function main() {
  const previous = (await readJson(OUT)) ?? (await seedDocument());
  const results = await Promise.allSettled([fetchJenkinsItems(), fetchCalendar(), fetchCommits()]);
  const [items, calendar, commits] = results;
  for (const [name, r] of [['jenkins', items], ['calendar', calendar], ['commits', commits]]) {
    if (r.status === 'rejected') log(`${name} failed: ${r.reason?.message ?? r.reason}`);
  }
  const ok = results.filter((r) => r.status === 'fulfilled').length;
  if (ok === 0) {
    if (!previous) throw new Error('GitHub API failed and there is no previous document or seed');
    log(`all requests failed; keeping the previous document (source: ${previous.source}, ${previous.generatedAt})`);
    if (!existsSync(OUT)) {
      await mkdir(dirname(OUT), { recursive: true });
      await writeFile(OUT, JSON.stringify(previous, null, 2) + '\n');
    }
    return;
  }
  const doc = buildDocument({
    items: items.status === 'fulfilled' ? items.value : previous?.jenkins.items ?? [],
    calendar: calendar.status === 'fulfilled' ? calendar.value : previous?.activity.calendar ?? [],
    commits: commits.status === 'fulfilled' ? commits.value : previous?.activity.commits ?? [],
    source: ok === results.length ? 'api' : 'partial',
  });
  assertDocument(doc);
  await mkdir(dirname(OUT), { recursive: true });
  await writeFile(OUT, JSON.stringify(doc, null, 2) + '\n');
  log(`wrote ${OUT}: ${doc.jenkins.items.length} items, ${doc.activity.calendar.length} days, ${doc.activity.commits.length} commits (${doc.source})`);
}

main().catch((err) => {
  console.error('[github]', err.message);
  process.exit(1);
});
