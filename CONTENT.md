# Writing for painting contractors

Write for someone checking a bid on a phone between rooms. Choose the
structure for the page type below. Name the surface or scope and show
what happens next. For example, “Fill the nail holes before painting.
That hour of prep goes into the estimate and the crew’s work order.”

Use familiar trade terms, active verbs and sentence case. Keep most
paragraphs to one or two sentences. Use headings a painter can scan.
Explain unfamiliar terms at the point of use. Cut generic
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
- **Feature pages** are [guided tours of the app](FEATURE-TOURS.md).
  Show the screens, settings, calculations and exceptions. Use the feature
  name and descriptive chapter titles. Keep the examples and media together.
- **Articles** teach a method the reader can use. Retain bylines, dates,
  citations, worked examples and tools. Put the diagram by the calculation.
  Link to the relevant product step or sample when it helps check the work.
- **Help** starts with a task. Name the actual control, the steps and the
  expected result. Include permissions or prerequisites when relevant.
  Preserve useful section links and keep help separate from sales copy.
- **Our Story** uses verified details about the painter, the developer and
  how the spreadsheet became a mobile workflow. Use approved photos only.

## Edit a product page

Build the page around one buying question a painter would ask. Start with
the situation on site, work through one example and show the outcome.
Aim for 250–500 words and three or four short sections in the main story.
These are starting points. Keep a longer explanation when cutting it would
hide a cost, exception or important step. A single strong demonstration
often does the work of several sections.

Number steps only when order matters. Use the FAQ for questions the
example leaves open. Give each heading a useful question or outcome.
For example, “What will a second coat add to the bid?” gives the painter
a reason to check the numbers.

## Edit a feature tour

Follow [the feature template](FEATURE-TOURS.md). Shorten individual
explanations by cutting repeated introductions and sales copy. Keep the
controls, details and exceptions that make the feature understandable.
Use as many chapters as the feature needs. Put the app's wording next to
the screen so a reader can find each field.

## Editing examples

- **Chapter title.** “Production rate and area” names both settings the
  recording demonstrates. “Flexible pricing for every job” gives no clue
  which controls appear there.
- **Explanation.** Replace “Easily adjust paint quantities to match your
  purchasing needs” with “The walls take 3.4 gallons. If you buy four,
  include all four in the bid.” The second version gives a decision and
  its consequence. Use figures from the job on the page.
- **Caption.** Replace “Item details screen” with “Alex kept the dining
  room ceiling out of the bid.” A caption explains why the screen matters.
  Describe the visible state in the alt text.

Read the copy aloud. Keep the way a painter describes the job. Cut a
subheading, recap or list that repeats the paragraph above it. Send
download actions to the shared offer. Use a related link where it helps
the reader check the work or follow the job to the next step.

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
numbers, credentials, savings, deadlines or legal terms. Check timed claims
against the complete task. Distinguish a crew's example rates from
industry recommendations. Verify a factory default independently of
what one account has saved.

Use [Stores.astro](src/components/Stores.astro) for the current offer.
Keep availability wording consistent with the action the visitor can take.
Remove outdated beta or waitlist promises. When the offer changes, update
Pricing, home, feature FAQs, the shared download section and the HTML
tests together.

Both store listings are configured in [stores.mjs](src/config/stores.mjs).
Use approved direct HTTPS listing URLs without tracking. Run
`npm run release` to check their format. Confirm each destination and app
identity manually before launch. See [DESIGN.md](DESIGN.md) for captures.
