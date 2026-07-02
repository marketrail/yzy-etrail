import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://yzy.etrailwebspace.online',
  build: { inlineStylesheets: 'auto' },
  compressHTML: true,
});
