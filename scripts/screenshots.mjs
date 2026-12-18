#!/usr/bin/env node
// Takes the project screenshots from local runs with simulated data.
//
//   node scripts/seed-demos.mjs           # once: prepares the clones with simulated data
//   (start the apps, see README "Regenerar os prints")
//   node scripts/screenshots.mjs [project...]
//
// Raw PNGs go to .shots/<slug>/ (ignored by git); `npm run images` converts them to WebP.
// Viewport 1440×900 at deviceScaleFactor 2, no browser chrome, dev overlays hidden.
import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { atlasDashboard } from './fixtures/atlas-dashboard.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const HIDE_DEV_UI = `
  nextjs-portal, [data-nextjs-toast], [data-next-badge-root], #__next-build-watcher,
  [data-testid="dev-toolbar"], .dev-toolbar { display: none !important; }
  *, *::before, *::after { caret-color: transparent !important; }
`;

/** Each project: where it runs, how to log in and which screens to keep. */
const PROJECTS = {
  'donations-dashboard': {
    base: 'http://localhost:4200',
    login: { path: '/entrar', email: 'admin@demo.local', password: 'Demo@2026' },
    shots: [
      { name: 'visao-geral', path: '/p/patas-do-sol/visao-geral' },
      // The donations table is left out on purpose: the mock generates e-mails at real
      // providers (outlook.com, yahoo.com.br) that could match real people.
      { name: 'analise', path: '/p/patas-do-sol/analise' },
    ],
  },
  faro: {
    base: 'http://localhost:3000',
    login: { path: '/login', email: 'igor@agencia.dev', password: 'demo123' },
    shots: [
      { name: 'crm', path: '/crm' },
      { name: 'financeiro', path: '/financeiro' },
    ],
  },
  taskflow: {
    base: 'http://localhost:3001',
    login: { path: '/login', email: 'admin@taskflow.local', password: 'admin123' },
    shots: [
      { name: 'tasks', path: '/tasks' },
      { name: 'dashboard', path: '/dashboard' },
    ],
  },
  // Atlas has no demo backend: it runs with NEXT_PUBLIC_DEV_MODE=true (local login) and the
  // single API call of the dashboard is answered with the simulated fixture.
  atlas: {
    base: 'http://localhost:3002',
    colorScheme: 'dark',
    login: { path: '/login', email: 'dev', password: 'dev', userSelector: 'input:not([type=password])' },
    routes: { 'http://localhost:3999/api/dashboard**': atlasDashboard },
    shots: [{ name: 'dashboard', path: '/dashboard', wait: 6000 }],
  },
};

async function login(page, base, { path, email, password, userSelector }) {
  await page.goto(base + path, { waitUntil: 'networkidle', timeout: 120000 }).catch(() => {});
  await page.locator(userSelector ?? 'input[type=email], input[name=email], input[autocomplete=username]').first().fill(email);
  await page.locator('input[type=password]').first().fill(password);
  await page.keyboard.press('Enter');
  await page.waitForURL((u) => !u.pathname.includes(path), { timeout: 60000 });
}

async function run(slug) {
  const cfg = PROJECTS[slug];
  const outDir = resolve(root, '.shots', slug);
  await mkdir(outDir, { recursive: true });
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
    colorScheme: cfg.colorScheme ?? 'light',
    locale: 'pt-BR',
    timezoneId: 'America/Sao_Paulo',
  });
  for (const [pattern, body] of Object.entries(cfg.routes ?? {})) {
    await context.route(pattern, (route) =>
      route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(body) }),
    );
  }
  const page = await context.newPage();
  await login(page, cfg.base, cfg.login);
  for (const shot of cfg.shots) {
    await page.goto(cfg.base + shot.path, { waitUntil: 'networkidle', timeout: 120000 }).catch(() => {});
    await page.addStyleTag({ content: HIDE_DEV_UI });
    await page.waitForTimeout(shot.wait ?? 3500);
    const file = resolve(outDir, `${shot.name}.png`);
    await page.screenshot({ path: file });
    console.log(`[shots] ${slug}/${shot.name}.png`);
  }
  await browser.close();
}

const wanted = process.argv.slice(2);
for (const slug of wanted.length ? wanted : Object.keys(PROJECTS)) {
  if (!PROJECTS[slug]) throw new Error(`unknown project ${slug}`);
  await run(slug);
}
