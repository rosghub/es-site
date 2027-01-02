# Working on the EstimateSync website

Follow [AGENTS.md](AGENTS.md) for the shared editing and publication rules.
Read [README.md](README.md) for Astro setup, page locations, Codespaces
and Cloudflare previews. Use [CONTENT.md](CONTENT.md) for writing and
search, and [DESIGN.md](DESIGN.md) for visuals and accessibility.

For marketing work, read and follow the
[site editor skill](.agents/skills/site-editor/SKILL.md) before drafting
copy or choosing media.

For feature pages, use [FEATURE-TOURS.md](FEATURE-TOURS.md) and the shared
Feature layout. Keep detailed controls and reviewed screens in the tour.

## Two-pass review

Use [the frontend design skill](.agents/skills/frontend-design/SKILL.md)
for every visual edit, including small responsive fixes. Record both passes
in [DESIGN.txt](DESIGN.txt).

1. Before coding, compare compositions, type, color, spacing and copy.
   Explain which choice helps a painter complete the task and why.
2. Inspect the result at 320, 390, 768 and 1440 CSS pixels. Check keyboard
   access and zoom, record problems, correct them and retest.

## Working with an editor

Handle setup and checks yourself. Explain what a reader will see on each
changed page. Ask for missing facts or approved assets in plain language.
Run `npm run build`, `npm test` and `npm run verify`. Share a direct link to
each changed page where the editor can open it. In an authorized pull
request, check the latest Cloudflare preview and share the updated links
after follow-ups. Explain that publication is a separate owner action.
