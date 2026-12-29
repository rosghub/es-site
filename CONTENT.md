# Writing for painting contractors

Write for someone checking a bid on a phone between rooms. Start with the
decision they face. Name the surface, quantity or scope change and show
what happens next. For example, “Fill the nail holes before painting.
That hour of prep goes into the estimate and the crew’s work order.”

Use familiar trade terms, active verbs and sentence case. Keep most
paragraphs to one or two sentences. Give each heading a useful question
or outcome. Explain unfamiliar terms at the point of use. Cut generic
praise, repeated calls to action and claims of being the best.

## Choose the right story

- **Home** explains how a contractor prices a job on site. Lead with the
  room, Get the App and the sample. Connect the missed repair to the
  notebook and spreadsheet story. Give estimating the most detail, then
  trace one job through the proposal, crew instructions and payment.
  Answer practical questions about rates, devices, teams, cost and what
  customers need to open a proposal.
- **Product pages** open with a recognizable problem and an outcome. Use
  three or four illustrated explanations, a worked example, a related
  capability and a download path. Show how a missing height affects the
  estimate, a revision changes scope, a deposit changes the balance or
  permissions affect a handoff. Distinguish recording a check from
  collecting a payment.
- **Feature pages** cover one capability for painters. Open with the task,
  show the app or a drawing beside each explanation, and number the steps.
  Mention handymen and remodelers only below the steps. Questions on the
  page also feed its structured data.
- **Articles** teach a method the reader can use. Retain bylines, dates,
  citations, worked examples and tools. Put the diagram by the calculation.
  Link to the relevant product step or sample when it helps check the work.
- **Help** starts with a task. Name the actual control, the steps and the
  expected result. Include permissions or prerequisites when relevant.
  Preserve useful section links and keep help separate from sales copy.
- **Our Story** uses verified details about the painter, the developer and
  how the spreadsheet became a mobile workflow. Use approved photos only.

## Keep the sample consistent

[The job configuration](src/config/job.mjs) supplies the fictional Maple
Street Interior Repaint for Alder Painting and Alex Rivera. Reuse its
values across pages and check captions, diagrams and captures after edits.
These figures illustrate one job. They are not recommended rates.

- The living room is 23 × 10 × 9 ft. Gross wall area is 594 ft² and the
  ceiling is 230 ft². At two coats and 350 ft² per gallon, round each
  surface up separately to four gallons for walls and two for the ceiling.
- Across four spaces, 40 hours at $40 plus $800 in materials costs $2,400.
  A 25% markup adds $600. The $3,000 price yields a 20% gross margin.
  A $750 deposit leaves $2,250. Exclude the dining room ceiling throughout.
- Keep costs and margin in the contractor view. Show scope, price and terms
  to the customer. Give the crew prep, quantities and exclusions. Keep all
  views readable without sign-in or personal details. Sample actions must
  never send, approve or charge anything.

## Search and sharing

Keep each title specific to its task. Home covers a paint estimate app
for painting contractors. Estimating covers calculation and quoting,
Projects covers bids, proposals and work orders, Payments covers invoices
and deposits, and the sample shows a worked estimate.

Preserve useful search terms when revising titles. Use them naturally and
avoid repeating them for ranking. Keep the visible headline independent
of the search title. In `Product.astro`, use `intro` for the visible story
and `description` for search and sharing. A first-time reader should
understand the description without knowing the fictional job or customer.

Keep canonical paths and existing anchors stable. Give each page a unique
title and description. In `Base.astro`, use `shareTitle` or an `image` with
a public path and alt text when a page needs its own preview. Describe
what an image shows in alt text. Check the initial HTML, including social
metadata and structured data. Reserve author metadata for articles.

## Verify before publishing

Check product behavior, pricing, availability and founder details with
the owner when evidence is missing. Never invent testimonials, adoption
numbers, credentials, savings, deadlines or legal terms. Keep obsolete
beta and waitlist language out. When the offer changes, update Pricing,
home, the app offer in `src/layouts/Base.astro` and the HTML tests together.

Both store listings are configured in [stores.mjs](src/config/stores.mjs).
Use approved direct HTTPS listing URLs without tracking. Run
`npm run release` to check their format. Confirm each destination and app
identity manually before launch. See [DESIGN.md](DESIGN.md) for captures.
