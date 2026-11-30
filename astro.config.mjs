// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL and BASE_PATH are filled in automatically by the GitHub Pages
// workflow (.github/workflows/deploy.yml). Locally they fall back to defaults,
// so `npm run dev` always serves the site at http://localhost:4321/.
//
// If you add a custom domain later (e.g. womensmassageonwheels.com), GitHub
// Pages reports it to the workflow and these values update on their own.
const site = process.env.SITE_URL || 'http://localhost:4321';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
