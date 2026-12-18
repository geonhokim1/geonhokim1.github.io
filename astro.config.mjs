// @ts-check
import { defineConfig } from 'astro/config';

// User site (repo: geonhokim1.github.io) → no `base` needed.
export default defineConfig({
  site: 'https://geonhokim1.github.io',
  // Always emit CSS as files: the CSP allows only same-origin styles, no inline <style>.
  build: { inlineStylesheets: 'never' },
});
