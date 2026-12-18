import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://igorcardos0.github.io',
  output: 'static',
  build: { inlineStylesheets: 'always' },
  compressHTML: true,
});
