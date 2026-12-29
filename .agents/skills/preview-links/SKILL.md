---
name: preview-links
description: >-
  List the public pages a pull request changes as a table of Cloudflare
  preview links, each marked New or Updated with a short description. Use when
  the user asks for preview links, changed pages, or a page-by-page summary of
  a pull request.
---

# Preview links

Build a table of every public page the pull request changes, linked to its
Cloudflare preview. Use the pull request the user names, or the open one for
the current branch. This is read-only: don't edit files, comment on the pull
request or push.

## Find the preview

Read the pull request's head commit and the Cloudflare Pages comment or check.
Use the **Preview URL** for that commit, such as
`https://4c8fd733.es-site-eqy.pages.dev`, not the Branch Preview URL. If the
latest commit has no successful deployment yet, say so instead of linking to
an older preview.

## Find the changed pages

1. Read the full diff against the merge base. Don't rely on the pull request
   description, which may be out of date.
2. Map each changed page source to its public route using the page locations
   in [README.md](../../../README.md).
3. For changed components, layouts, styles, config and public assets, find the
   pages that use them. Include a page only if the change alters what a reader
   sees there. An optional setting that a page doesn't use doesn't count.
4. Leave out `/gallery`, which is not in production, and changes to
   repository guides, tests or tooling.
5. Request each preview link and confirm it returns the expected page.
   Checking the status alone isn't enough, because a missing route can also
   return 200.

## Reply

Give one table in this form, with new pages first:

| Page | Status | What changed |
|---|---|---|
| [/paint-estimate-app/quick-estimates](https://4c8fd733.es-site-eqy.pages.dev/paint-estimate-app/quick-estimates) | New | A feature page about estimating room by room during a walkthrough. It has a phone demo video, a two-pass walkthrough drawing, numbered steps, room-defaults screenshots and an FAQ. |
| [/paint-estimate-app](https://4c8fd733.es-site-eqy.pages.dev/paint-estimate-app) | Updated | Adds a "Designed for Quick Estimates" link and a one-line summary below the four job steps, pointing to the new page. |

- **Page:** the public route as the link text, linked to the same route on the
  preview.
- **Status:** `New` if the route doesn't exist on the base branch, otherwise
  `Updated`.
- **What changed:** one or two plain sentences on what a reader will see, not
  how the code changed.

Leave out review notes, preview-only content and pages that aren't public. If
no public page changed, say that instead of giving an empty table. Mention a
removed page or a link that failed in one line below the table.
