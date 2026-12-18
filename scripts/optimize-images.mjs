#!/usr/bin/env node
// Converts the project images to WebP (max 1600 px wide) into public/projects/<slug>/ and
// writes src/data/images.json with the final width and height of each file.
//
//   node scripts/optimize-images.mjs [srcDir]   (default: ~/portfolio-src)
//
// Sources: .shots/ (local runs, see scripts/screenshots.mjs) and the project repositories.
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const src = process.argv[2] ?? join(homedir(), 'portfolio-src');
const shots = join(root, '.shots');
const legacy = join(root, 'docs', 'imagens-v1'); // images reused from the previous site

/** [slug, name, source file, origin, optional sharp input options] */
const IMAGES = [
  ['harbor-vts', 'console', join(src, 'harbor-vts/docs/img/console.jpg'), 'repo'],
  ['harbor-vts', 'alertas', join(src, 'harbor-vts/docs/img/harbor-vts-demo.gif'), 'repo', { page: 60 }],
  ['abajur', 'escritorio-ao-vivo', join(src, 'abajur/escritorio/docs/qa/evidencias/O2-FE-02/11-escritorio-ao-vivo.png'), 'repo'],
  ['abajur', 'replay', join(src, 'abajur/escritorio/docs/qa/evidencias/O2-FE-02/22-replay.png'), 'repo'],
  ['abajur', 'metricas', join(src, 'abajur/escritorio/docs/qa/evidencias/O2-FE-02/24-metricas-sessao.png'), 'repo'],
  // Screenshot supplied by Igor (docs/imagens), replacing the old local capture.
  ['atlas', 'dashboard', join(root, 'docs/imagens/atlas-dashboard.webp'), 'igor'],
  ['donations-dashboard', 'visao-geral', join(shots, 'donations-dashboard/visao-geral.png'), 'local'],
  ['donations-dashboard', 'analise', join(shots, 'donations-dashboard/analise.png'), 'local'],
  ['faro', 'crm', join(shots, 'faro/crm.png'), 'local'],
  ['faro', 'financeiro', join(shots, 'faro/financeiro.png'), 'local'],
  ['taskflow', 'tasks', join(shots, 'taskflow/tasks.png'), 'local'],
  ['taskflow', 'dashboard', join(shots, 'taskflow/dashboard.png'), 'local'],
  ['bitenglish', 'telas', join(legacy, 'bitenglish-telas.webp'), 'site-v1'],
  ['bitenglish', 'mascote', join(src, 'bitenglish/docs/design/previews/icons/mascot.png'), 'repo'],
];

const manifest = {};
for (const [slug, name, file, origin, input] of IMAGES) {
  if (!existsSync(file)) {
    console.warn(`[images] missing ${file}`);
    continue;
  }
  let opts = input;
  if (opts?.page !== undefined) {
    const { pages = 1 } = await sharp(file).metadata();
    opts = { page: Math.min(opts.page, pages - 1) };
  }
  const outDir = join(root, 'public', 'projects', slug);
  await mkdir(outDir, { recursive: true });
  const out = join(outDir, `${name}.webp`);
  const info = await sharp(file, opts)
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 78, effort: 6 })
    .toFile(out);
  manifest[`${slug}/${name}`] = { src: `/projects/${slug}/${name}.webp`, width: info.width, height: info.height, origin };
  console.log(`[images] ${slug}/${name}.webp ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)} KB (${origin})`);
}
await mkdir(join(root, 'src', 'data'), { recursive: true });
await writeFile(join(root, 'src', 'data', 'images.json'), JSON.stringify(manifest, null, 2) + '\n');
