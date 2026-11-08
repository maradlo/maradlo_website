# Maradlo redesign implementation plan

> **For agentic workers:** Implement the approved stronger redesign in the existing checkout. Preserve the user's uncommitted work.

**Goal:** Give Maradlo a distinctive, readable software-studio website with real apps as its visual evidence.

**Architecture:** Retain React, Tailwind, existing components, app data, section order, and anchor links. Share spacing, typography, and button treatments across the page; independently implement the portfolio and lower sections.

**Tech stack:** React 18, Tailwind 3, Lucide, Create React App.

**Spec:** The user approved a stronger redesign after the Unslop audit. Direction: approachable, precise Slovak software studio; warm paper and blue ink; Flexor and actual screenshots as the principal visual; the smiling Maradlo mark as the signature.

## Constraints

- Keep Maradlo's logo, existing blue accent, Slovak content, prices, actual app assets, and all functional links.
- Use Instrument Sans and regular Instrument Serif as a display partner; weights 400–600.
- Use 4px spacing, quiet hairlines, flat surfaces, visible keyboard focus, and reduced-motion support.
- Do not invent claims or replace real product views with decorative generated imagery.
- No deployment, new dependencies, commits, or unrelated edits.

## Work

- [x] Replace the stale starter test with regression checks for keyboard skip navigation and mobile-menu Escape focus restoration; confirm failure before implementation.
- [x] Root: unify global page widths, section rhythm, controls, and typography; compose a stronger split hero with a legible full phone preview.
- [x] Root: redesign the real-app portfolio, keeping every screenshot accessible on mobile; refine navigation and keyboard behavior.
- [x] Section agent: redesign company, services, and pricing with editorial layouts, preserving all content.
- [x] Contact agent: compose a typographic dark contact section and coordinated footer.
- [x] Verify production build and tests; inspect desktop, tablet, and narrow mobile layouts, links, image loading, focus, menu behavior, and overflow.
- [x] Obtain an independent review, resolve material findings, and leave the local preview ready.

## Review focus

- At 320px, long email addresses and price ranges must stay within the page.
- All three app screenshots must remain available by touch and keyboard.
- At 1024px, pricing labels and navigation must avoid collisions.
- Escape closes the mobile menu and restores focus to its trigger.
- Anchor targets clear the fixed header; reduced-motion users receive static transitions.

Design process informed by **Unslop by Damir Sokolovsky (@heydamir)**, CC BY 4.0.


## Completed design passes

1. Spacing: shared 24/40px page gutters, 72/112px section spacing, aligned prices and actions.
2. Color: retained the warm neutral ramp and brand blue; used dark ink for contact and footer.
3. Icons: retained Lucide, removed redundant service icons, and kept quiet directional controls.
4. Copy: made the hero specific to custom application development and preserved existing product details.
5. Type: paired Instrument Sans with regular Instrument Serif for the hero, figures, mission, and invitation.
6. Layout: stronger split hero, real-app showcase, flat service index, and open pricing columns.
7. Details: full phone frame, quieter recommendation rule, larger menu target, and focus restoration.
8. Visuals: reused actual app icons and screenshots; all three screenshots remain available on mobile. No generated images or prompts were needed.
9. Motion: one short hero entrance, restrained hover feedback, and existing reduced-motion support.

## Verification

- Production build passed; the existing Browserslist age notice is informational.
- Three regression tests passed for skip navigation, Escape focus restoration, and mobile anchor selection.
- Checked 320, 375, 768, 1024, and 1440px widths; no horizontal page overflow.
- Verified loaded product images, valid internal anchors, gallery keyboard scrolling, and menu behavior.
- Independent code review found no material issues.
- The original development server stopped during verification. The final production build was verified through a temporary local static server.
