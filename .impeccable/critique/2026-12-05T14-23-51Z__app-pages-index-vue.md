---
target: checklist page
total_score: 25
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 3
target_identity: "file:/Users/briannorris/Documents/Repos/website-checklist/app/pages/index.vue"
target_fingerprint: "sha256:8f6f10bb5521c918ebb434ea75bf91fc333ea67191d8fae537e9a9b099832e1a"
target_path: /Users/briannorris/Documents/Repos/website-checklist/app/pages/index.vue
timestamp: 2026-12-05T14-23-51Z
slug: app-pages-index-vue
---
# Critique: checklist page (/) after the colour pass

Method: dual-agent (A: design review · B: detector + browser)

## Design Health Score: 25/40 (Acceptable)

| # | Heuristic | Score | Key issue |
|---|---|---|---|
| 1 | Visibility of system status | 3 | 2px global line barely moves per tick; section meters hidden below 56rem |
| 2 | Match system / real world | 3 | Amber "Recommended" reads as a warning on the least urgent items |
| 3 | User control and freedom | 2 | Only reset is Clear all data behind confirm(); no undo or export |
| 4 | Consistency and standards | 3 | Green hover on unchecked box breaks "green = done"; site name blue in head, ink in bar; brief contradicts DESIGN.md |
| 5 | Error prevention | 2 | Destructive button 8px from main input; turning off a tag silently drops ticked items from count |
| 6 | Recognition over recall | 3 | No "where I left off" / next unchecked |
| 7 | Flexibility and efficiency | 1 | No hide-done, collapse, shortcuts or next-unchecked jump |
| 8 | Aesthetic and minimalist | 3 | Calm body; header now loud (6 solid blue pills, blue headline, gradient) |
| 9 | Error recovery | 2 | Nothing recovers Clear or hidden progress |
| 10 | Help and documentation | 3 | Proof text is the help; tags don't say what they add or remove |

## Design specificity
Claim/proof 5/7 split, inline sources, "all phases" scope note: authored. The colour pass (radial wash, blue index pills, Tailwind-style tinted chips, solid blue toggles) pulls toward generic SaaS. Section meters are the one addition that strengthens the product's identity.

Detector: markup clean (2 advisories: 16px bar count, 14px section count off ramp). Built HTML: cramped-padding on bar (false positive), mono font not in DESIGN.md frontmatter (declared in prose only). Browser: 60 line-length hits at 1440 (proof paragraphs run ~93-101 chars/line; 68ch of Geist is wider than intended), stragglers at both sizes (text-wrap: wrap). No contrast failures.

## Priority issues
1. [P1] Blue selection dominates and inverts "colour is earned": six default-checked project pills fill solid accent, plus blue headline and index badges. Fix: selected pills as tint (accent-wash, accent border, ink text, check glyph); head site name back to ink; index numerals meta-grey. Command: quieter.
2. [P1] No fast path to what's left: done pairs keep full height across 103 items. Fix: "Hide done" in Show row, collapse done pairs to claim line, next-unchecked jump in bar. Command: shape / layout.
3. [P1] Clear all data sits beside the site field at equal weight with an inviting blue hover. Fix: move to page foot or overflow, quiet text button with red hover, offer undo/export. Command: harden.
4. [P2] Proof measure ~97 chars/line despite 68ch cap; stragglers. Fix: cap proof at ~60ch (~600px), add text-wrap: pretty. Command: typeset.
5. [P2] Tag colours half-committed: near-invisible washes, amber implies caution on optional items, green checkbox hover, meter hidden on mobile, faint radial wash. Fix: Recommended as grey "Optional" text, keep red as only warm tag, accent/control hover for the box, show meter on mobile as full-width line, drop the gradient. Command: polish.

## Persona red flags
- Alex: no shortcuts, proof links double tab stops, jump lands focus on a ringless heading.
- Sam: aria-describedby reads the whole proof on every checkbox focus; tag toggles hide ticked items silently; 12px chips on ghost washes.
- Owner mid-launch: no "continue where you left off"; proof links navigate the tab away; no copy on code chips; 2px line too faint at a glance.

## Minor observations
16px/14px off ramp; mono missing from DESIGN.md frontmatter; index numbers skip under filters; "0 of 1 done" noise; DESIGN.md still carries the old Colour Is Earned text; surface brief OWN-WORLD out of date; bar site name truncates to "Your s…" at 390px.

## Questions
- What did blue earn? Would anything be lost if every blue element went back to ink?
- Why do all six tags start selected instead of additive setup?
- Should Launch day become a focused mode with done items collapsed?
