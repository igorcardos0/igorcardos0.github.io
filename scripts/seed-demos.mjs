#!/usr/bin/env node
// Prepares the local clones (outside this repository) for the screenshots with simulated data only.
//
//   node scripts/seed-demos.mjs [srcDir]     (default: ~/portfolio-src)
//
// - Faro: the demo mock is rewritten so no business name or domain can match a real company:
//   every domain becomes <name>.example and brand names are replaced by invented ones.
// - TaskFlow: demo mode needs a SESSION_SECRET; a random one is written to the clone's .env.local.
// - Donations Dashboard: its MSW mock already generates fictitious donors; nothing to change.
// Nothing here is committed to the project repositories.
import { readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import { homedir } from 'node:os';
import { join } from 'node:path';

const src = process.argv[2] ?? join(homedir(), 'portfolio-src');

// --- Faro -------------------------------------------------------------------
const faroMock = join(src, 'faro', 'shared', 'mock');
const RENAMES = [
  ['Smart Fit Sumaré Centro', 'Academia Pulso Sumaré'],
  ['Odonto Prime Campinas', 'Clínica Dente de Leão'],
  ['Auto Center Itu', 'Oficina Engrenagem Itu'],
  ['CrossBox Indaiatuba', 'Box Treino Livre'],
  ['Pizzaria Napolitana Itu', 'Pizzaria Forno Azul'],
  ['Restaurante Cantina Toscana', 'Cantina Vila Fictícia'],
];
if (existsSync(faroMock)) {
  for (const file of ['leads.ts', 'misc.ts', 'crm.ts', 'projects.ts', 'proposals.ts', 'board.ts', 'finance.ts']) {
    const path = join(faroMock, file);
    if (!existsSync(path)) continue;
    let text = await readFile(path, 'utf8');
    for (const [from, to] of RENAMES) text = text.split(from).join(to);
    text = text.replace(/\b([a-z0-9-]+)\.(com\.br|imb\.br)\b/g, '$1.example');
    await writeFile(path, text);
  }
  console.log('[seed] Faro mock rewritten with invented names and .example domains');
}

// --- TaskFlow ---------------------------------------------------------------
const taskflowEnv = join(src, 'taskflow-pwa', '.env.local');
if (existsSync(join(src, 'taskflow-pwa'))) {
  const example = await readFile(join(src, 'taskflow-pwa', '.env.example'), 'utf8');
  const env = example
    .replace(/^NEXT_PUBLIC_DEMO_MODE=.*$/m, 'NEXT_PUBLIC_DEMO_MODE=true')
    .replace(/^SESSION_SECRET=.*$/m, `SESSION_SECRET=${randomBytes(48).toString('base64')}`);
  await writeFile(taskflowEnv, env);
  console.log('[seed] TaskFlow .env.local written (demo mode, random local session secret)');
}
