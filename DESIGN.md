# Utopy / Christoper — Design contract

Status: flagship visual specification. Basis: supplied Utopy Landing Design skill v0.2; canonical SOP references were unavailable for this build.

## Identity

An engineering portfolio with the restraint of a premium studio site. The visual metaphor is an orbital system: Christoper connects operations, systems, and products inside Utopy. Avoid generic dashboard art, stock portraits, invented proof, and inflated claims.

## Tokens

| Role | Value |
| --- | --- |
| Canvas | `#05080e` |
| Elevated surface | `#0b111b` |
| Border | `#1b2a3a` |
| Primary text | `#eef5f9` |
| Muted text | `#94a6b6` |
| Pearl blue | `#b9dded` |
| Electric blue | `#4b9bc7` |
| Deep blue | `#123d65` |

Typography: `Space Grotesk` for headlines and labels, `DM Sans` for body, and `Georgia` italic as a restrained editorial accent. Use large, compact headlines and small uppercase labels with letter spacing. Maintain strong contrast.

Spacing: 8px base grid. Max content width 1360px. Section spacing 120–160px desktop, 88–104px mobile. Radius 2–20px, primarily subtle. Hairline borders and faint light gradients are preferred to heavy cards.

## Composition

Hero: asymmetrical two-column layout, oversized name, orbital object on the right, compact role and contact action. Sections proceed as chapters with numeric labels: legitimacy, selected work, technical range, team, contact. Work is divided into professional systems and independent/Utopy products so ownership is clear.

## Motion and 3D

The orbital object uses CSS 3D transforms, layered gradients and rings. Pointer motion is a small enhancement. The base composition remains visible without JavaScript or 3D transforms. Respect `prefers-reduced-motion`; no essential information depends on animation. Reveal only through native page flow, not hidden entry states.

## Content rules

Use only facts from the supplied brief. Do not invent Utopy company metrics, testimonials, clients, project results, images of people, or contact methods. Direct the primary CTA to Christoper's supplied email and label it clearly. Link to the public Utopy team page and known product URLs without implying a project was delivered for an external client unless the brief says so.

## Responsive / quality gates

At 1440px the orbital object and text must balance without crowding. At 390px all sections stack, navigation remains usable, no horizontal scroll, readable type and 44px tap targets. Check the email CTA, links, static 3D fallback, reduced motion, and console. No critical content may require hover.
