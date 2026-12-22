# Utopy / Christoper — Design contract

Status: 22 December 2026 direction. Less is more: one screen says one thing.

## Idea

One person, two proofs. **System** (dark) shows how it is built. **Delivery** (paper) shows what it does for the people using it. A draggable or scroll-driven seam moves between the two, starting on Christoper's own portrait.

## Composition

1. Intro: a paper plane (the flight-instructor past) hits a terminal; the debris becomes a character portrait and the seam opens onto the photo.
2. Hero: name, portrait, System / Delivery. No slogan or paragraph.
3. One screen per professional project: what it does, then the stack behind it. SiPilot is told as a drawing (paper logbook to app), not a sentence.
4. End: the career route, email, live products, three links.

## Tokens

| Role | Value |
| --- | --- |
| System canvas | `#0a0d11` |
| Delivery canvas | `#eef0ec` |
| Ink on paper | `#14181c` |
| Seam and accent | `#ff5b14` |
| Code blue | `#93c9ff` |

Type: Schibsted Grotesk for headlines, Newsreader italic for the middle name, IBM Plex Mono for system labels.

## Motion

The intro is skippable (click, scroll, Escape, Skip) and replayable. With `prefers-reduced-motion`, or without JavaScript, there is no intro and each project shows both sides stacked.

## Content rules

Use only facts from the supplied brief. Do not invent Utopy company metrics, testimonials, clients, client quotes, code samples, project results, images of people, or contact methods.

## Quality gates

At 1440px and 390px: no horizontal scroll, readable type, 44px tap targets. Check the email and product links, the reduced-motion layout, and the console. No content may require hover.
