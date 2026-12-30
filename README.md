# EstimateSync website

This Astro site includes the public pages, articles, help, images and
component gallery. You can build and preview it without credentials.
Read [DESIGN.md](DESIGN.md) and [CONTENT.md](CONTENT.md) before editing.

## Contribute a story or demonstration

A field note and a short recording can be enough to start. Tell the editor
what the customer asked, what you changed in the app and what happened to
the price or the work order. Use fictional job data. Check the whole clip,
including notifications and audio, before sharing anything publicly.

For marketing pages, follow the
[site editor skill](.agents/skills/site-editor/SKILL.md).
An editor or agent can read it directly in this repository.

## Start a local preview

Use Node.js 24.15 or newer. From this directory run

```sh
npm ci
npm run dev
```

Open [home](http://localhost:4321/) or the
[component gallery](http://localhost:4321/gallery) on the port Astro
prints. In Codespaces use the forwarded port 5173 and the same paths.
Account and support services are outside this preview.

## Find the source

| Change | Location |
| --- | --- |
| Home | `src/pages/paint-estimate-app/index.astro` |
| Products and articles | Astro and MDX in `src/pages/paint-estimate-app/` |
| Pricing, Sample Estimate and Our Story | `src/pages/` |
| Feature pages | `src/layouts/Feature.astro`, with links in `src/config/features.mjs` |
| Help | Markdown in `docs/guide/` and `docs/reference/` |
| Page frames and reusable UI | `src/layouts/` and `src/components/` |
| Styles and gallery | `src/styles/site.css` and `src/Gallery.astro` |
| Navigation, job, captures and stores | `src/config/` |
| Images and demo clips | `public/` |
| Uncropped captures and unused clips | `recordings/`, kept in the repository but never published |

Check reserved routes in `scripts/page-rules.mjs` before adding a page.

Choose a feature page's story before choosing its layout. Check
[Feature.astro](src/layouts/Feature.astro) and the
[feature tests](tests/features.check.mjs) for required fields, links and
structured data. Quick Estimates shows how the components fit together.
Give each page its own outline. For a finished feature, update its `href`
and `summary` in `src/config/features.mjs` to link it from home.
Feature `notes` appear in preview and staging. Keep unconfirmed claims
out of published copy, including FAQ answers and metadata.

For articles, match the existing MDX layout, author, dates, jump links
and heading IDs. For help, supply `title`, `description` and `"intended URL"`
matching the file path without `.md`. Set `draft: true` for unpublished
help. Use plain Markdown. Published help feeds navigation and search.

## Check the finished pages

```sh
npm run build
npm test
npm run verify
npm run preview
```

Build runs the Markdown checks, generates static HTML and validates the
page inventory. Tests read that build. Open the URL printed by the preview
server and check the changed paths. Use a different port if dev is still
running, for example `npm run preview -- --port 4322`.

The default preview includes the gallery and disables indexing. Opening
`/` takes you to `/paint-estimate-app` in development and built previews.
Both `npm run preview` and Cloudflare Pages serve the standalone copy in
`.vitepress/dist` created by `npm run build`. Only this copy has a redirect
page at the root. Rebuild after edits to refresh the preview.
Never edit that directory, `dist` or `.public-docs-manifest.json` by hand.
Staging and production builds omit the gallery. Only production permits
indexing. No standalone build injects analytics. To check another mode,
run `npm run build:staging` or `npm run build:production`, then use matching
`SITE_MODE` for both tests and verification, e.g. `SITE_MODE=staging npm test`
and `SITE_MODE=staging npm run verify`.

## Submit a change

1. Start one branch per request from current main. Keep follow-ups on it.
2. Run the checks above. For visual edits, record both design passes in
   [DESIGN.txt](DESIGN.txt). Review the diff for unrelated files, private
   information and generated output.
3. Open a pull request describing the reader-visible change, affected
   routes and checks. Flag executable code, dependencies, lockfiles and
   configuration for owner review.
4. Wait for the Cloudflare Pages check. Use the latest preview URL from
   the check or PR comment, append each changed path and share those links.
   Verify the pages at phone and desktop widths after each update.

Owners review and publish changes separately. A preview or merged pull
request does not publish the live website.
