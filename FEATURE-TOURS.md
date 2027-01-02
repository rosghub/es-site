# Building a feature tour

Use [Feature.astro](src/layouts/Feature.astro) for every feature page.
A tour shows how one part of EstimateSync works. A painter should be able to
browse the screens, find a setting and see what changes when they use it.

Use [Quick Estimates](src/pages/paint-estimate-app/quick-estimates.astro)
as the starting point. For methods, comparisons and exceptions, see
[Custom line items](src/pages/paint-estimate-app/production-rate-calculations.astro).
The preview gallery at `/gallery` shows the shared components together.

## Plan the chapters

Inventory the supplied text, screenshots and recordings first. Group them by
screen, action or setting. Keep the useful details, including default values,
overrides, units, exclusions and who sees the result. Preserve the reviewed
media when revising a page. Put each example next to the control it explains.

Use the feature name as the heading and one sentence to describe what the
tour covers. Open with an annotated screen. Follow with short chapters in
the order a painter would explore the app. Give each a descriptive title
such as “Paint coverage and rounding”. Skip repeated pitches and recaps.
Let the material determine the number of chapters and total length.
The product page word target and single buying question apply only to
product pages. Tours can cover several related actions in depth.

Keep the main explanations visible. A reader who skips every video should
still understand the controls. Save FAQ for remaining questions. Keep app
download actions in the shared header and closing section.

## Build the page

1. Create the Astro page under `src/pages/paint-estimate-app/`. Use the
   [feature registry](src/config/features.mjs) for its label and URL. Give a
   finished entry a `homeLink` with short, descriptive link text. Use it
   with the entry’s `href` beside the relevant example on the
   [homepage](src/pages/paint-estimate-app/index.astro). For example, the
   room editor tour follows the setup and repairs example. Preserve existing
   URLs.
2. Pass the registry entry as `feature`, search `title` and `description`,
   visible `headline` and `intro`, and `questions` as pairs of strings. Include
   the shared `tryApp()` answer. Optional `drawing` values are `room` and
   `paint`. Keep owner questions in `notes` for preview and staging only.
3. Add a `FeatureSection` for each chapter inside `Feature`. Use unique,
   stable IDs. Keep existing links such as `how-it-works`, even when moving
   their content. The layout builds the index from headings, collects the
   screenshots in reading order and supplies the FAQ, search metadata,
   related links and store controls. Reserve `faq` and `download` for it.

For example, the opening chapter can use this structure.

```astro
<FeatureSection id="editor" title="The room editor">
  <AnnotatedScreen
    image={captures.livingRoom}
    title="Living room editor"
    fields={[
      { at: 7, label: "Dimensions", text: "The ceiling measures 230 ft²." },
      { at: 40, label: "Repairs", text: "Fill nail holes takes one hour." },
    ]}
  />
</FeatureSection>
```

## Choose a pattern for each chapter

- **Anatomy of a screen.** Use `AnnotatedScreen` with two or three fields.
  Each `at` is the vertical percentage from the top of the original image.
  Check the markers at both widths. Keep the image itself intact.
- **Single capture.** Give `Capture` a registered `image`, a short
  `tourTitle` for the viewer and a `takeaway` for the caption. Describe
  the visible setting or result. Use `class="pair center"` on a wrapper
  for copy and a capture, `pair examples` for two related examples or
  `trio` for three related screens. They stack in source order on phones.
- **A recording.** Use `PhoneDemo` with a reviewed clip, poster, dimensions,
  descriptive label and caption. For multiple changes, wrap it in
  `TourDemo` with `slot="clip"` on the player. Pass ordered `cues` with
  `seconds`, `title` and `text`. Start at zero and check every timestamp.
  Put the introduction in the default slot and a result in `slot="after"`.
- **Methods or calculations.** Use `TourTable` with `headings` and
  matching `rows`. The first cell names the row. For short field
  descriptions, use a definition list with `class="fields"` and a
  `div` around each term and definition. Keep units beside amounts.
- **Drawings.** Pair a plan or a dimensioned diagram with its explanation.
  Use the [shared job](src/config/job.mjs) for Maple Street numbers.
  Label separate examples clearly.

## Review before opening a PR

Follow [DESIGN.md](DESIGN.md) for media, privacy and the two design passes.
Check the chapter menu, keyboard focus, picture enlargement, previous and
next, Escape, timestamps, native video controls and FAQ. Without scripts the
chapters, image links and player controls should remain usable. Check
reading order, text enlargement and the positions of the screen markers.

Update [capture placements](tests/captures.check.mjs) in reading order and
[feature checks](tests/features.check.mjs) for page-specific behavior.
Add new shared patterns to [the gallery](src/Gallery.astro). Run the
[site checks](README.md#check-the-finished-pages).
