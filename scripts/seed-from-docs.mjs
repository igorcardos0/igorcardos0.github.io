#!/usr/bin/env node
// Writes public/data/github.json from docs/issues-jenkins.md only (no network).
// Useful on the very first run, or to check that the seed parses.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assertDocument, buildDocument, parseSeedMarkdown } from './lib/github.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = resolve(root, process.env.GITHUB_DATA_OUT ?? 'public/data/github.json');
const items = parseSeedMarkdown(await readFile(resolve(root, 'docs/issues-jenkins.md'), 'utf8'));
const doc = assertDocument(buildDocument({ items, source: 'seed' }));
await mkdir(dirname(out), { recursive: true });
await writeFile(out, JSON.stringify(doc, null, 2) + '\n');
console.log(`[seed] wrote ${out} with ${items.length} items`);
