// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL and BASE_PATH are filled in automatically by the GitHub Pages
// workflow (.github/workflows/deploy.yml). Locally they fall back to defaults,
// so `npm run dev` always serves the site at http://localhost:4321/.
//
// If you add a custom domain later (e.g. womensmassageonwheels.com), GitHub
// Pages reports it to the workflow and these values update on their own.
// GitHub can report the address as http://, so published builds always use
// https:// (better for search engines and link previews). Local stays http.
const rawSite = process.env.SITE_URL || 'http://localhost:4321';
const site = /^http:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/.test(rawSite)
  ? rawSite
  : rawSite.replace(/^http:\/\//, 'https://');
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
