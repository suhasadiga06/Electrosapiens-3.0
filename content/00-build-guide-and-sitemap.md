# Electrosapiens 3.0 — Website Content Package

This folder contains the complete, page-ready content for the Electrosapiens
3.0 website. Each file below maps to exactly one page. Build the site
navigation and routes according to this structure; do not invent additional
pages, and do not add an "About" page or a "Register" call-to-action button —
both are intentionally excluded from this build.

## Site map

| File | Page | Suggested route |
|---|---|---|
| 01-home.md | Home | `/` |
| 02-tracks-overview.md | Tracks | `/tracks` |
| 03-track-powercrafters.md | Track 1 — PowerCrafters | `/tracks/powercrafters` |
| 04-track-gridminds.md | Track 2 — GridMinds | `/tracks/gridminds` |
| 05-rules-safety.md | Rules & Regulations — Safety Protocol | `/rules/safety` |
| 06-rules-general-policies.md | Rules & Regulations — General Policies | `/rules/general` |
| 07-rules-bom-sourcing.md | Rules & Regulations — BOM & Sourcing | `/rules/bom` |
| 08-rules-judging-evaluation.md | Rules & Regulations — Judging & Evaluation | `/rules/judging` |
| 09-timeline.md | Timeline | `/timeline` |
| 10-contact.md | Contact | `/contact` |
| 11-registration.md | Registration (block on Home) | `/#registration` |

## Primary navigation

Header navigation, left to right:

1. Home
2. Tracks (links to `/tracks`; the Tracks page links onward to the two
   individual track pages)
3. Rules & Regulations (this is a dropdown or a landing page with four
   sub-sections — Safety Protocol, General Policies, BOM & Sourcing,
   Judging & Evaluation — linking to the four files above)
4. Timeline
5. Contact

Persistent element, header or footer (not styled as a call-to-action
button — a plain labelled link is correct): **Download Official Rulebook
(PDF)**. This links to the source PDF once it is uploaded to the site.

A Registration block lives on the Home page (content in
11-registration.md) — an embedded third-party form, not a styled
call-to-action button. There is no separate "Register" nav item and no
second registration touchpoint anywhere else on the site; this one
block is it.

## Content rules for every page

- Tone is formal and technical throughout. No contractions, no
  exclamation marks, no emoji, no marketing language ("amazing,"
  "exciting," "don't miss out"). Write the way the source rulebook is
  written.
- Every rule, figure, and constraint below is reproduced in full from
  the official Electrosapiens 2026 Public Rulebook. Do not summarise,
  shorten, or omit any clause when rendering these pages — the brief is
  to display the complete rulebook in web-readable form, not an abridged
  version.
- Placeholders appear in square brackets, e.g. `[Event date]`. Leave
  these as editable fields; do not invent values for them.
- Problem statement lists (Track pages) are long. Render each problem
  statement as its own expandable card or accordion item — title always
  visible, Scenario/Objective/System Requirements revealed on expand —
  rather than one continuous scroll of text. This is a content-density
  recommendation, not a hard requirement, but it materially affects
  readability at this length.
- Tables in the source (schedule, rubrics) are given below as Markdown
  tables. Render them as actual tables, not paragraphs.
- Currency is Indian Rupees; render the ₹ symbol as given.

## What is intentionally not included

- No About page or About section. Do not add one.
- No standalone Registration page and no styled "Register" call-to-
  action button anywhere on the site. Team registration happens only
  through the plain embedded-form block on the Home page
  (11-registration.md).
- No FAQ page.
- No sponsor section.

These exclusions are deliberate scope decisions, not omissions to fill
in later.
