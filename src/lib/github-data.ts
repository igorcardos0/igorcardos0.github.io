// Loads the GitHub activity document at build time: public/data/github.json if valid,
// otherwise the seed parsed from docs/issues-jenkins.md. The page never ships empty.
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  assertDocument, buildDocument, parseSeedMarkdown, formatDuration, activityDate,
} from '../../scripts/lib/github.mjs';

export type Item = {
  type: 'pr' | 'issue'; repo: string; number: number; title: string;
  state: 'open' | 'merged' | 'closed'; url: string; createdAt: string;
  closedAt: string | null; mergedAt: string | null; resolutionMs: number | null;
  labels: string[]; role: 'author' | 'reviewer' | 'assignee' | 'participant';
};
export type Counts = { prsOpened: number; prsMerged: number; issuesClosed: number; reviews: number };
export type Doc = {
  generatedAt: string; source: string; login: string;
  jenkins: { repos: string[]; counts: { last30: Counts; total: Counts }; items: Item[] };
  activity: {
    totalLastYear: number;
    calendar: { date: string; count: number; level: number }[];
    commits: { repo: string; sha: string; message: string; url: string; date: string }[];
  };
};

export function loadGithubData(): Doc {
  const root = process.cwd();
  const json = resolve(root, 'public/data/github.json');
  try {
    if (existsSync(json)) return assertDocument(JSON.parse(readFileSync(json, 'utf8'))) as Doc;
  } catch (err) {
    console.warn('[github-data] invalid public/data/github.json, using the seed:', (err as Error).message);
  }
  const md = readFileSync(resolve(root, 'docs/issues-jenkins.md'), 'utf8');
  return buildDocument({ items: parseSeedMarkdown(md), source: 'seed' }) as Doc;
}

export { formatDuration, activityDate };

const dateFmts = {
  pt: new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'America/Sao_Paulo' }),
  en: new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'America/Sao_Paulo' }),
};
export const formatDate = (iso: string, lang: 'pt' | 'en' = 'pt') =>
  dateFmts[lang].format(new Date(iso)).replace(/ de /g, ' ').replace('.', '');

export const repoLabel = (repo: string) =>
  ({ 'artifactdeployer-plugin': 'Artifact Deployer', 'chucknorris-plugin': 'Chuck Norris' } as Record<string, string>)[repo] ??
  repo.replace(/-plugin$/, '').replace(/-/g, ' ');
