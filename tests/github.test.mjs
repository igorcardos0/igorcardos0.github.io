import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import {
  assertDocument, buildDocument, computeCounts, formatAgo, formatDuration, makeItem, mergeItems,
  normalizeSearchItem, parseContributionsHtml, parseSeedMarkdown, resolutionMs, withLevels,
} from '../scripts/lib/github.mjs';

const H = 3600_000;
const D = 24 * H;

const searchPr = {
  repository_url: 'https://api.github.com/repos/jenkinsci/artifactdeployer-plugin',
  number: 191,
  title: 'Delete the remote artifacts',
  state: 'closed',
  html_url: 'https://github.com/jenkinsci/artifactdeployer-plugin/pull/191',
  created_at: '2026-12-18T02:41:10Z',
  closed_at: '2026-12-18T03:47:15Z',
  pull_request: { merged_at: '2026-12-18T03:47:15Z' },
  labels: [{ name: 'bug' }],
};

describe('normalizeSearchItem', () => {
  it('maps a merged pull request to the common schema', () => {
    const item = normalizeSearchItem(searchPr, 'author');
    expect(item).toEqual({
      type: 'pr',
      repo: 'artifactdeployer-plugin',
      number: 191,
      title: 'Delete the remote artifacts',
      state: 'merged',
      url: searchPr.html_url,
      createdAt: '2026-12-18T02:41:10.000Z',
      closedAt: '2026-12-18T03:47:15.000Z',
      mergedAt: '2026-12-18T03:47:15.000Z',
      resolutionMs: 66 * 60_000 + 5_000,
      labels: ['bug'],
      role: 'author',
    });
  });

  it('keeps a closed but unmerged PR as closed', () => {
    const item = normalizeSearchItem({ ...searchPr, pull_request: { merged_at: null } });
    expect(item.state).toBe('closed');
    expect(item.mergedAt).toBeNull();
  });

  it('maps an open issue with no resolution time', () => {
    const { pull_request, ...issue } = searchPr;
    const item = normalizeSearchItem({ ...issue, state: 'open', closed_at: null });
    expect(item.type).toBe('issue');
    expect(item.state).toBe('open');
    expect(item.resolutionMs).toBeNull();
    expect(item.url).toContain('/pull/191'); // html_url is kept as given
  });
});

describe('resolutionMs and formatDuration', () => {
  it('prefers mergedAt over closedAt', () => {
    expect(resolutionMs('2026-01-01T00:00:00Z', '2026-01-03T00:00:00Z', '2026-01-02T00:00:00Z')).toBe(D);
  });
  it('formats ranges in Portuguese', () => {
    expect(formatDuration(10 * 60_000)).toBe('10 min');
    expect(formatDuration(20_000)).toBe('1 min');
    expect(formatDuration(4 * H)).toBe('4 h');
    expect(formatDuration(47 * H)).toBe('47 h');
    expect(formatDuration(2 * D)).toBe('2 dias');
    expect(formatDuration(90 * D)).toBe('3 meses');
    expect(formatDuration(366 * D * 1.5)).toBe('18 meses');
    expect(formatDuration(12 * 365.25 * D)).toBe('12 anos');
    expect(formatDuration(1 * 365.25 * D * 2.2)).toBe('2 anos');
    expect(formatDuration(null)).toBe('');
  });
  it('formats "há X"', () => {
    const now = Date.parse('2026-12-18T12:00:00Z');
    expect(formatAgo('2026-12-18T11:30:00Z', now)).toBe('há 30 min');
    expect(formatAgo('2026-12-18T11:59:30Z', now)).toBe('agora');
  });
});

describe('computeCounts', () => {
  const now = Date.parse('2026-12-18T12:00:00Z');
  const items = [
    makeItem({ type: 'pr', repo: 'a', number: 1, title: 't', state: 'closed', createdAt: '2026-12-10', closedAt: '2026-12-11', mergedAt: '2026-12-11', role: 'author' }),
    makeItem({ type: 'pr', repo: 'a', number: 2, title: 't', state: 'open', createdAt: '2026-12-17', role: 'author' }),
    makeItem({ type: 'pr', repo: 'a', number: 3, title: 't', state: 'closed', createdAt: '2026-01-01', closedAt: '2026-01-02', mergedAt: '2026-01-02', role: 'author' }),
    makeItem({ type: 'pr', repo: 'a', number: 4, title: 't', state: 'closed', createdAt: '2026-12-01', closedAt: '2026-12-02', mergedAt: '2026-12-02', role: 'reviewer' }),
    makeItem({ type: 'issue', repo: 'a', number: 5, title: 't', state: 'closed', createdAt: '2014-12-17', closedAt: '2026-12-18', role: 'assignee' }),
    makeItem({ type: 'issue', repo: 'a', number: 6, title: 't', state: 'open', createdAt: '2026-12-17', role: 'assignee' }),
  ];
  it('counts the last 30 days and the total separately', () => {
    expect(computeCounts(items, now)).toEqual({
      last30: { prsOpened: 2, prsMerged: 1, issuesClosed: 1, reviews: 1 },
      total: { prsOpened: 3, prsMerged: 2, issuesClosed: 1, reviews: 1 },
    });
  });
});

describe('mergeItems', () => {
  it('deduplicates by url and keeps the strongest role, newest first', () => {
    const a = makeItem({ type: 'issue', repo: 'r', number: 1, title: 'x', state: 'open', createdAt: '2026-01-01', role: 'participant' });
    const b = { ...a, role: 'assignee' };
    const c = makeItem({ type: 'issue', repo: 'r', number: 2, title: 'y', state: 'open', createdAt: '2026-02-01' });
    expect(mergeItems([a], [b, c]).map((i) => [i.number, i.role])).toEqual([[2, 'participant'], [1, 'assignee']]);
  });
});

describe('parseSeedMarkdown', () => {
  it('parses the repository seed file into valid items', () => {
    const md = readFileSync(new URL('../docs/issues-jenkins.md', import.meta.url), 'utf8');
    const items = parseSeedMarkdown(md);
    expect(items).toHaveLength(13);
    const pr = items.find((i) => i.number === 191);
    expect(pr).toMatchObject({ type: 'pr', state: 'merged', role: 'author', repo: 'artifactdeployer-plugin' });
    expect(pr.url).toBe('https://github.com/jenkinsci/artifactdeployer-plugin/pull/191');
    const open = items.find((i) => i.number === 198);
    expect(open.state).toBe('open');
    expect(open.closedAt).toBeNull();
    assertDocument(buildDocument({ items, source: 'seed' }));
  });

  it('accepts loose lines with a URL and a date', () => {
    const items = parseSeedMarkdown('- https://github.com/jenkinsci/chucknorris-plugin/pull/12 Fix fact mergeado 2026-12-01');
    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({ type: 'pr', repo: 'chucknorris-plugin', number: 12, state: 'merged' });
  });

  it('accepts English headers in any order', () => {
    const md = '| repo | number | type | title | state | created |\n|---|---|---|---|---|---|\n| x | 3 | issue | T | closed | 2026-01-01 |';
    expect(parseSeedMarkdown(md)[0]).toMatchObject({ type: 'issue', number: 3, state: 'closed', repo: 'x' });
  });
});

describe('contributions calendar', () => {
  it('parses the public contributions page', () => {
    const html = `
      <td tabindex="0" data-ix="0" aria-selected="false" data-date="2026-12-16" id="contribution-day-component-2-51" data-level="0" class="ContributionCalendar-day"></td>
      <td tabindex="0" data-ix="0" aria-selected="false" data-date="2026-12-17" id="contribution-day-component-3-51" data-level="3" class="ContributionCalendar-day"></td>
      <tool-tip id="t1" for="contribution-day-component-2-51" popover="manual">No contributions on December 16th.</tool-tip>
      <tool-tip id="t2" for="contribution-day-component-3-51" popover="manual">1,204 contributions on December 17th.</tool-tip>`;
    expect(parseContributionsHtml(html)).toEqual([
      { date: '2026-12-16', count: 0, level: 0 },
      { date: '2026-12-17', count: 1204, level: 3 },
    ]);
  });
  it('derives levels when the source has none', () => {
    const cal = withLevels([{ date: 'a', count: 0 }, { date: 'b', count: 1 }, { date: 'c', count: 10 }]);
    expect(cal.map((d) => d.level)).toEqual([0, 1, 4]);
  });
});

describe('assertDocument', () => {
  it('rejects broken documents', () => {
    expect(() => assertDocument({})).toThrow();
    expect(() => assertDocument({ generatedAt: 'x', jenkins: { items: [] }, activity: { calendar: [], commits: [] } })).toThrow();
  });
});
