# Women's Massage on Wheels

Website for Ciara Roth, LMT, built with [Astro](https://astro.build) and
deployed to GitHub Pages.

> **Just updating prices, text or photos?** See **[EDITING.md](EDITING.md)**.
> No coding or installs needed.
>
> **New to all this and want to work on your own computer?** Start with
> **[GETTING-STARTED.md](GETTING-STARTED.md)**: installing everything, previewing,
> publishing, and using Claude Code.

## Requirements

- Node.js **22.23.4+** (24 LTS recommended; see `.nvmrc`). With nvm:
  `nvm install 24 && nvm use 24`

## Scripts

| Command           | What it does                                                    |
| ----------------- | --------------------------------------------------------------- |
| `npm install`     | Install dependencies (first time only)                          |
| `npm run dev`     | Local dev server with live reload at http://localhost:4321      |
| `npm start`       | Same as `dev`, and opens your browser                           |
| `npm run host`    | Dev server reachable from phones/tablets on the same Wi-Fi      |
| `npm run build`   | Type-check + validate content, then build the site to `dist/`   |
| `npm run preview` | Serve the built `dist/` locally to test the production version  |
| `npm run check`   | Type-check and validate content only                            |
| `npm run clean`   | Delete build output and caches                                  |

## Project layout

```
content/                 ← all editable copy (see EDITING.md)
  settings.yaml            contact details & links used site-wide
  services/*.md            one file per service (filename number = order)
  pages/*.md               text for each page
public/                  ← static files served as-is (images/, favicon.svg)
src/
  content.config.ts        schemas that validate /content (friendly build errors)
  lib/content.ts           content loaders + helpers (base-aware url(), *accent*)
  layouts/BaseLayout.astro html shell, meta tags, scroll-reveal script
  components/              header, footer, cards, CTA, waves, marquee
  components/art/          hero composition, arch frames, gazebo illustration
  pages/                   routes: /, /services, /about, /contact, 404
  styles/theme.css         color & font tokens
  styles/global.css        base type, buttons, reveal/draw animations
```

## Design notes

- **Palette:** "desert rose": petal pink, rosewood and berry, coral sunset and
  sage, with a dusk-violet booking band and footer and an orchid, rose and
  coral sky wash (tokens in `src/styles/theme.css`). Text/background pairs
  meet WCAG AA.
- **Imagery:** Ciara's logo (portrait medallion, footer, share image), adobe
  arch frames, soft-focus floral backgrounds and a desert-twilight booking band.
  All photos are CC0 (see `IMAGE-CREDITS.md`).
- **Background photos & contrast:** `PageBackdrop.astro` keeps one fixed,
  blurred photo behind the page and crossfades to another when a section with
  `data-backdrop` reaches mid-screen, so photos never overlap. A "dusk sky"
  wash (lavender, blush, peach) sits on top at 90% across the 74rem text
  column and 70% in the outer margins (no text there). Tinted bands
  (`.section--sand`) are one masked layer including their edges, so there are
  no seams. `.has-page-backdrop` darkens the secondary text colors so every
  text color stays ≥ 4.5:1 over the darkest washed pixel of every current
  photo, on the page and inside bands (measured). Photos are removed under
  `prefers-contrast: more` and `forced-colors`. Re-measure if you add a much
  darker photo.
- **Type:** Fraunces (a variable font, using the `SOFT` and `WONK` axes for
  the italic accents) with Figtree for body text. Self-hosted via Fontsource.
- **Motion:** morphing blobs, slow photo drift inside the hero arch and booking
  band (page backgrounds are still and only crossfade), a turning text ring, per-page line
  art beside titles (`IntroMotif.astro`: sways/glows, never spins), line drawings that
  sketch in on scroll (`.draw` + `pathLength="1"`), a word marquee, and
  cross-page view transitions. Everything respects `prefers-reduced-motion`,
  and scroll reveals only hide content once JS has loaded.
- **Accessibility:** skip link, landmarks, `aria-current` nav, keyboard/Escape
  mobile menu, visible focus rings, decorative SVGs hidden from assistive tech,
  descriptive link text on repeated "Book online" links.

## Deployment (GitHub Pages)

`.github/workflows/deploy.yml` builds and publishes on every push to `main`.

One-time setup:

1. Push this project to a GitHub repository (branch `main`).
2. In the repo: **Settings → Pages → Build and deployment → Source:
   GitHub Actions**.
3. Push (or run the workflow from the **Actions** tab). The site appears at
   `https://<user>.github.io/<repo>/`.

The workflow reads the Pages URL and base path from `actions/configure-pages`
and passes them to Astro as `SITE_URL` / `BASE_PATH`, so project sites,
user sites and custom domains all work without config changes. Always build
internal links with `url()` from `src/lib/content.ts` so the base path is kept.

**Custom domain:** add it under Settings → Pages, and point DNS as GitHub
describes. No code changes needed.
