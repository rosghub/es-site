# Editing EstimateSync

Read [README.md](README.md) for setup, page locations, preview commands
and pull requests. Follow [CONTENT.md](CONTENT.md) for writing, examples,
search and product claims, and [DESIGN.md](DESIGN.md) for layout, imagery,
accessibility and review.

For marketing copy, page structure or media, use the
[site editor skill](.agents/skills/site-editor/SKILL.md). If your tool
doesn't load skills automatically, read the linked file directly.
For feature pages, follow [FEATURE-TOURS.md](FEATURE-TOURS.md) and use
the shared Feature layout. Use Quick Estimates and Custom Line Items as
references. For product pages, use Estimating, Projects and Payments.

For every visual edit, including small responsive changes, use
[the frontend design skill](.agents/skills/frontend-design/SKILL.md).
Record both passes in [DESIGN.txt](DESIGN.txt). Compare alternatives before
coding. Then inspect at 320, 390, 768 and 1440 CSS pixels, check keyboard
and zoom, fix problems and record the retest. Use the gallery at `/gallery`.

Keep this repository self-contained and public. Keep secrets, private
materials, tracking and account services out. Preserve existing work and
check reserved routes in `scripts/page-rules.mjs`. Never edit generated
output. Ask before adding dependencies.

Run `npm run build`, `npm test` and `npm run verify`. Explain the reader's
experience in plain language and share direct preview links when available.
Only create a branch, commit, push or open a pull request when authorized.
Keep follow-ups on the same branch. Never force-push, push to main, merge
or deploy. Leave publication to the owner.
