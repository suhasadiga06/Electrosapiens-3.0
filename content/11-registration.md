# Registration (block on Home page)

## Implementation note

This block embeds a third-party form (Google Forms, or an equivalent)
via iframe. No custom backend or submission handling needs to be built
for this site — the embedded form is the entire mechanism. Do not add
a separate "Register" button, banner, or urgency copy anywhere else on
the site; this block is the only registration touchpoint, and it
should look consistent with the other blocks on the page — same
spacing, same type scale, no oversized or highlighted button styling.

Position this block on the Home page, after the key facts strip and
before the Tracks summary. Give it an anchor id of `registration` so
it can be linked to directly if needed.

## Section heading

Team Registration

## Section copy

> Registration is open to teams of up to four currently enrolled
> students. Cross-college teams are permitted only with prior
> organizer approval. Complete the form below to register a team.
> Registration closes on [date — to be announced].

## Form fields

Configure the embedded form with the following fields, in this order.

**Team details**
- Team name
- Track (select one): PowerCrafters / GridMinds

**Team lead**
- Full name
- College
- Department
- Year of study
- Email address
- Phone number

**Member 2** (optional)
- Full name
- College
- Department
- Year of study
- Email address
- Phone number

**Member 3** (optional)
- Same fields as Member 2

**Member 4** (optional)
- Same fields as Member 2

**Declarations**
- Checkbox (required): "This team has read and agrees to the Safety
  Protocol and General Policies." Link both terms to their respective
  pages.
- Checkbox (shown only if the team is cross-college): "This is a
  cross-college team and has received prior organizer approval."

## After registration closes

Once the deadline passes, replace the embedded form in this block with
the following text, keeping the block in the same position on the
page:

> Registration for Electrosapiens 3.0 is now closed.
