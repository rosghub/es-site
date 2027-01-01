# Designing for a painter on site

A painter standing in a living room should be able to spot the repair,
understand its cost and see who needs to know about it. Choose a similarly
specific task for each section. Use [CONTENT.md](CONTENT.md) for the story
and [DESIGN.txt](DESIGN.txt) for past decisions and review notes.

## Start with the work

- Give the strongest position to the evidence. On home, pair the estimate
  and sample actions with a measured room. On a phone, put the drawing
  directly after the actions. Keep estimating the most detailed walkthrough.
- Match the composition to the question. A dimensioned elevation explains
  missing measurements. A ledger explains a balance. A marked scope line
  shows what changed between a proposal and a work order. Avoid repeating
  equal feature cards or inserting decorative counters and carousels.
- Keep the original EstimateSync banner. Use the shared header, navigation,
  footer and store actions in `src/layouts/Base.astro`. Keep console access
  visible on phones. Reuse `src/components` and check states in `/gallery`.
  Add gallery examples for new reusable patterns.
- Use consistent line drawings, labeled dimensions and restrained color.
  Pair a diagram with its explanation or calculation in reading order.
  Keep essential information readable without the illustration.

## Feature tours

Use [the feature tour template](FEATURE-TOURS.md). Keep the continuous
reading column, chapter index, keyed editor screen and shared viewer.
Compare the page to Quick Estimates and Custom Line Items on desktop and
mobile. Check each label against the actual control, including when the
labels move below the screenshot. Keep screenshots in the chapter even
when they can also be browsed in the viewer.

## Fit the layout to the evidence

Choose a visual that makes the decision clear. Try a calculation
beside a short explanation, a marked line on a document or a clip showing a
change. Reserve a row of screens for states a reader needs to compare.
Avoid a run of identical text-and-phone sections or a gallery of leftovers.

Never add prose to fill the height of a phone. Allow white space, use a
readable crop or change the layout. At phone width, keep each claim close
to its evidence. Check how far the reader has to scroll to see the result.

Reuse the shared download section and store controls. Avoid page-specific
signup forms, extra download bands and changes to shared layouts just to
accommodate a single draft.

## Type, color and space

Use [site.css](src/styles/site.css) as the source of shared styles.

| Role | Color | Use |
| --- | --- | --- |
| Ink | `#1e2d4a` | Headings, structure and primary text |
| Muted ink | `#4e5f7a` | Supporting copy |
| Gold | `#f5a623` | Primary action with ink text |
| Teal | `#1a9e8f` | Diagram details with labels |
| Paper | `#faf8f4` | Page background |
| White | `#ffffff` | Documents and working surfaces |

Use condensed, heavy Archivo for display and Commissioner for reading.
Start body copy at 1.125rem with 1.56 line height. Aim for 60–70 characters
per line in prose. Align copy left and amounts right with tabular figures.

Use an 8px spacing rhythm, 20px phone gutters and a 12-column grid up to
1200px. Leave more room between ideas than between rows of one document.
On narrow screens, stack rows with their labels. Reflow and edit copy
before shrinking type. Keep totals, units and exclusions together.

## App captures

Use `src/components/Capture.astro`. Give each slot a takeaway and describe
the device, orientation, screen, state, fictional values, crop and focal
detail. The reader should understand the outcome even before an image is
available. Keep the description for anything a partial capture omits.

Use only a reviewed capture of that exact scene. Crop and resize only.
Never retouch, splice or simulate app UI. Keep real people, customer data,
emails, IDs and private links out of frame. Save a metadata-free PNG and
a 288px-wide copy in `public/captures`. Register the dimensions, paths and
descriptive alt text in `src/config/captures.mjs` and pass the entry as
`image`. Leave `public/screenshots` for existing inbound links.

Update the page's placements in [capture tests](tests/captures.check.mjs).
Keep the registered image and responsive copy together. If the scene
doesn't fit the current registry, use a description until it can be
supported. Don't bypass the checks with a raw image or mislabel the job.

## App demonstrations

Use [PhoneDemo.astro](src/components/PhoneDemo.astro) when the transition
matters. Show one change from the starting state to a legible result. A
still works well for a total the reader needs time to inspect. Apply the
same privacy and accuracy checks to every frame, the poster and audio.

Keep the reviewed MP4 and its poster together in `public/video`. Pass the
actual dimensions, a descriptive label and a caption explaining the
outcome. Check poster and clip framing, keyboard play and pause, muted
playback, reduced motion and any timestamp controls. The native player
waits for a reader to start it and works without scripts. Explain the
result in text even when the clip never plays.

## Review every visual edit twice

Use [the frontend design skill](.agents/skills/frontend-design/SKILL.md).
Append both passes to [DESIGN.txt](DESIGN.txt), including the page and
task. Keep review notes suitable for a public repository.

1. **Before coding**, compare at least two approaches to the task. Consider
   hierarchy, type, color, spacing, copy and mobile reading order. Record
   the tradeoff and what you changed in the proposed design. For marketing
   work, name the closest product page and the decision each visual helps
   the reader make.
2. **After building**, inspect the changed pages and affected shared states
   at 320, 390, 768 and 1440 CSS pixels and with enlarged text. Check for
   clipping, sideways page scrolling and unreadable labels. Try touch,
   keyboard, visible focus, contrast and reduced motion. Exercise relevant
   menus, FAQ, search, calculator and sample tabs, including error states.
   Check that controls expose their state and work without color alone.
   For marketing pages, compare reading order and density with the
   reference page. Record observations, fixes, retest results and any
   conditions you couldn't check.
