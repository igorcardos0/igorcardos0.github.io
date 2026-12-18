// Shared, dependency-free helpers for the GitHub activity data.
// Used by scripts/fetch-github.mjs, scripts/seed-from-docs.mjs, the Astro build and the tests.

export const LOGIN = 'igorcardos0';
export const ORG = 'jenkinsci';
export const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * @typedef {'pr' | 'issue'} ItemType
 * @typedef {'open' | 'merged' | 'closed'} ItemState
 * @typedef {'author' | 'reviewer' | 'assignee' | 'participant'} ItemRole
 * @typedef {{
 *   type: ItemType, repo: string, number: number, title: string, state: ItemState,
 *   url: string, createdAt: string, closedAt: string | null, mergedAt: string | null,
 *   resolutionMs: number | null, labels: string[], role: ItemRole
 * }} Item
 */

const isoOrNull = (v) => {
  if (!v) return null;
  const d = new Date(v);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
};

/** Time from creation to merge (PRs) or close (issues); null while open. */
export function resolutionMs(createdAt, closedAt, mergedAt) {
  const end = mergedAt ?? closedAt;
  if (!createdAt || !end) return null;
  const ms = new Date(end).getTime() - new Date(createdAt).getTime();
  return Number.isFinite(ms) && ms >= 0 ? ms : null;
}

/**
 * Builds a normalized item from loose fields, validating and filling the derived ones.
 * @returns {Item}
 */
export function makeItem(f) {
  const type = f.type === 'pr' ? 'pr' : 'issue';
  const createdAt = isoOrNull(f.createdAt);
  const closedAt = isoOrNull(f.closedAt);
  const mergedAt = type === 'pr' ? isoOrNull(f.mergedAt) : null;
  let state = f.state;
  if (mergedAt) state = 'merged';
  else if (closedAt && state !== 'open') state = 'closed';
  else if (state !== 'merged' && state !== 'closed') state = 'open';
  if (!createdAt) throw new Error(`item ${f.repo}#${f.number} has no valid createdAt`);
  return {
    type,
    repo: String(f.repo),
    number: Number(f.number),
    title: String(f.title ?? '').trim(),
    state,
    url: f.url || `https://github.com/${ORG}/${f.repo}/${type === 'pr' ? 'pull' : 'issues'}/${f.number}`,
    createdAt,
    closedAt: state === 'open' ? null : closedAt ?? mergedAt,
    mergedAt,
    resolutionMs: state === 'open' ? null : resolutionMs(createdAt, closedAt ?? mergedAt, mergedAt),
    labels: Array.isArray(f.labels) ? f.labels.map(String) : [],
    role: f.role ?? 'participant',
  };
}

/** Normalizes one item of the REST search API (`/search/issues`). */
export function normalizeSearchItem(raw, role = 'participant') {
  const isPr = Boolean(raw.pull_request);
  const repo = String(raw.repository_url ?? '').split('/').pop();
  return makeItem({
    type: isPr ? 'pr' : 'issue',
    repo,
    number: raw.number,
    title: raw.title,
    state: raw.state,
    url: raw.html_url,
    createdAt: raw.created_at,
    closedAt: raw.closed_at,
    mergedAt: isPr ? raw.pull_request?.merged_at ?? null : null,
    labels: (raw.labels ?? []).map((l) => (typeof l === 'string' ? l : l.name)).filter(Boolean),
    role,
  });
}

/** Merges item lists by url, keeping the first role seen (author > reviewer > assignee > participant). */
export function mergeItems(...lists) {
  const rank = { author: 0, reviewer: 1, assignee: 2, participant: 3 };
  const map = new Map();
  for (const item of lists.flat()) {
    const prev = map.get(item.url);
    if (!prev || rank[item.role] < rank[prev.role]) map.set(item.url, item);
  }
  return [...map.values()].sort((a, b) => activityDate(b).localeCompare(activityDate(a)));
}

/** The most recent thing that happened to an item: merge, close or creation. */
export const activityDate = (i) => i.mergedAt ?? i.closedAt ?? i.createdAt;

const within = (iso, from) => iso && new Date(iso).getTime() >= from;

/** Counters for the last `days` days and in total. */
export function computeCounts(items, now = Date.now(), days = 30) {
  const from = now - days * DAY_MS;
  const authoredPrs = items.filter((i) => i.type === 'pr' && i.role === 'author');
  const reviews = items.filter((i) => i.type === 'pr' && i.role === 'reviewer');
  const issues = items.filter((i) => i.type === 'issue' && i.state === 'closed');
  const pick = (all) => ({
    prsOpened: authoredPrs.filter((i) => all || within(i.createdAt, from)).length,
    prsMerged: authoredPrs.filter((i) => i.mergedAt && (all || within(i.mergedAt, from))).length,
    issuesClosed: issues.filter((i) => all || within(i.closedAt, from)).length,
    reviews: reviews.filter((i) => all || within(activityDate(i), from)).length,
  });
  return { last30: pick(false), total: pick(true) };
}

/** "8 min", "4 h", "2 dias", "3 meses", "12 anos". */
const UNITS = {
  pt: { days: 'dias', months: 'meses', year: 'ano', years: 'anos', now: 'agora', ago: (s) => `há ${s}` },
  en: { days: 'days', months: 'months', year: 'year', years: 'years', now: 'just now', ago: (s) => `${s} ago` },
};

export function formatDuration(ms, lang = 'pt') {
  if (ms == null || !Number.isFinite(ms) || ms < 0) return '';
  const u = UNITS[lang] ?? UNITS.pt;
  const min = ms / 60000;
  if (min < 60) return `${Math.max(1, Math.round(min))} min`;
  const h = min / 60;
  if (h < 48) return `${Math.round(h)} h`;
  const d = h / 24;
  if (d < 60) return `${Math.round(d)} ${u.days}`;
  const mo = d / 30.44;
  if (mo < 24) return `${Math.round(mo)} ${u.months}`;
  const y = Math.floor(d / 365.25);
  return `${y} ${y === 1 ? u.year : u.years}`;
}

/** "há 5 min", "há 3 h", "há 2 dias" (or "5 min ago" in English). */
export function formatAgo(iso, now = Date.now(), lang = 'pt') {
  const ms = now - new Date(iso).getTime();
  if (!Number.isFinite(ms)) return '';
  const u = UNITS[lang] ?? UNITS.pt;
  if (ms < 60000) return u.now;
  return u.ago(formatDuration(ms, lang));
}

const STATE_WORDS = {
  open: 'open', aberto: 'open', aberta: 'open',
  merged: 'merged', mergeado: 'merged', mergeada: 'merged',
  closed: 'closed', fechado: 'closed', fechada: 'closed', resolvido: 'closed', resolvida: 'closed',
};

/**
 * Parses docs/issues-jenkins.md into normalized items.
 * Accepts a markdown table with the columns
 * `tipo | repo | número | título | estado | criado | fechado | mergeado | papel`
 * (header names in Portuguese or English, any order), and, as a fallback, loose lines
 * that contain a GitHub URL of a jenkinsci pull request or issue.
 */
export function parseSeedMarkdown(md) {
  const items = [];
  const lines = md.split(/\r?\n/);
  let header = null;
  const col = (cells, ...names) => {
    for (const n of names) {
      const idx = header.indexOf(n);
      if (idx >= 0) return cells[idx]?.trim() ?? '';
    }
    return '';
  };
  for (const line of lines) {
    const t = line.trim();
    if (t.startsWith('|')) {
      const cells = t.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      if (cells.every((c) => /^:?-{2,}:?$/.test(c))) continue;
      const lower = cells.map((c) => c.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''));
      if (!header && lower.some((c) => ['tipo', 'type'].includes(c))) {
        header = lower;
        continue;
      }
      if (!header) continue;
      const rawType = col(cells, 'tipo', 'type').toLowerCase();
      const number = parseInt(col(cells, 'numero', 'number', '#').replace(/\D/g, ''), 10);
      const repo = col(cells, 'repo', 'repositorio', 'repository');
      if (!repo || !Number.isFinite(number)) continue;
      const nil = (v) => (v && v !== '-' && v !== '—' ? v : null);
      items.push(
        makeItem({
          type: rawType.startsWith('pr') || rawType.startsWith('pull') ? 'pr' : 'issue',
          repo,
          number,
          title: col(cells, 'titulo', 'title'),
          state: STATE_WORDS[col(cells, 'estado', 'state').toLowerCase()] ?? 'open',
          createdAt: col(cells, 'criado', 'created', 'createdat'),
          closedAt: nil(col(cells, 'fechado', 'closed', 'closedat')),
          mergedAt: nil(col(cells, 'mergeado', 'merged', 'mergedat')),
          url: nil(col(cells, 'url', 'link')),
          labels: col(cells, 'labels', 'rotulos').split(',').map((s) => s.trim()).filter(Boolean),
          role: col(cells, 'papel', 'role') || 'participant',
        }),
      );
      continue;
    }
    const m = t.match(/https:\/\/github\.com\/jenkinsci\/([\w.-]+)\/(pull|issues)\/(\d+)/);
    if (m && !items.some((i) => i.url === m[0])) {
      const date = t.match(/\d{4}-\d{2}-\d{2}(T[\d:]+Z)?/);
      if (!date) continue;
      items.push(
        makeItem({
          type: m[2] === 'pull' ? 'pr' : 'issue',
          repo: m[1],
          number: Number(m[3]),
          title: t.replace(m[0], '').replace(/^[-*]\s*/, '').replace(date[0], '').replace(/[|()[\]]/g, ' ').trim(),
          state: /merg/i.test(t) ? 'merged' : /fechad|closed|resolvid/i.test(t) ? 'closed' : 'open',
          createdAt: date[0],
          closedAt: /merg|fechad|closed|resolvid/i.test(t) ? date[0] : null,
          mergedAt: /merg/i.test(t) ? date[0] : null,
          url: m[0],
          role: m[2] === 'pull' ? 'author' : 'participant',
        }),
      );
    }
  }
  return mergeItems(items);
}

/** Builds the full data document from its parts. */
export function buildDocument({ items, calendar = [], commits = [], source, now = Date.now() }) {
  const repos = [...new Set(items.map((i) => i.repo))].sort();
  return {
    generatedAt: new Date(now).toISOString(),
    source,
    login: LOGIN,
    jenkins: { repos, counts: computeCounts(items, now), items },
    activity: {
      totalLastYear: calendar.reduce((s, d) => s + (d.count ?? 0), 0),
      calendar,
      commits,
    },
  };
}

/** Minimal structural validation of a data document. Throws on a bad document. */
export function assertDocument(doc) {
  if (!doc || typeof doc !== 'object') throw new Error('document is not an object');
  if (Number.isNaN(new Date(doc.generatedAt).getTime())) throw new Error('bad generatedAt');
  if (!Array.isArray(doc.jenkins?.items)) throw new Error('jenkins.items missing');
  for (const i of doc.jenkins.items) {
    for (const k of ['type', 'repo', 'number', 'title', 'state', 'url', 'createdAt']) {
      if (i[k] === undefined || i[k] === null || i[k] === '') throw new Error(`item missing ${k}`);
    }
    if (!['pr', 'issue'].includes(i.type)) throw new Error(`bad type ${i.type}`);
    if (!['open', 'merged', 'closed'].includes(i.state)) throw new Error(`bad state ${i.state}`);
  }
  if (!Array.isArray(doc.activity?.calendar) || !Array.isArray(doc.activity?.commits)) {
    throw new Error('activity missing');
  }
  return doc;
}

/** Parses the public contributions page (github.com/users/<login>/contributions) into a calendar. */
export function parseContributionsHtml(html) {
  const tips = new Map();
  for (const m of html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    const n = m[2].match(/^(\d[\d,]*) contribution/);
    tips.set(m[1], n ? parseInt(n[1].replace(/,/g, ''), 10) : 0);
  }
  const days = [];
  for (const m of html.matchAll(/<td[^>]*class="ContributionCalendar-day"[^>]*>/g)) {
    const tag = m[0];
    const date = tag.match(/data-date="([\d-]+)"/)?.[1];
    const id = tag.match(/id="([^"]+)"/)?.[1];
    const level = parseInt(tag.match(/data-level="(\d)"/)?.[1] ?? '0', 10);
    if (date) days.push({ date, count: tips.get(id) ?? 0, level });
  }
  return days.sort((a, b) => a.date.localeCompare(b.date));
}

/** Assigns 0–4 levels to a calendar relative to its busiest day, when the source has none. */
export function withLevels(calendar) {
  const max = Math.max(0, ...calendar.map((d) => d.count));
  return calendar.map((d) => ({
    ...d,
    level: d.level ?? (d.count === 0 || max === 0 ? 0 : Math.min(4, Math.ceil((4 * d.count) / max))),
  }));
}
