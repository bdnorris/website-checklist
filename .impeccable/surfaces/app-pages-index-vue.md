---
version: 1
slug: "app-pages-index-vue"
primary_target: "app/pages/index.vue"
related_targets: ["app/components"]
---

# Surface: checklist page (/)

Mode: Operate (a working tool), with long-form explanation text read in place.

Audience and job: the owner, launching a website. They read the "why" for items and work one section at a time. Must keep: the "Website Launch Checklist for <site>" headline and always-visible progress. Must not feel: gamified, too dense, or too precious.

## Direction contract

THESIS: Each item is a claim with its proof: the task on the left, the reason and sources beside it. This replaces the category default of a stacked checkbox list with explanations wedged underneath.

OWN-WORLD: One neutral scale, from #fafafa to #171717, and hairline rules. Geist (variable) at two weights, with sentence-case headings and tight tracking on the display. Pills and ghost buttons have hairline borders, and selected states fill near-black. One green accent (#15803d) appears only for completed work: checked boxes, the progress line, and finished sections. Launch-day red is the only state colour.

STORY: The visitor names the site, sets the project traits and phase, jumps to a section, reads each proof, and ticks claims off, always seeing how much remains.

FIRST VIEWPORT: A pinned white bar holds the site name, a section jump menu, a 2px full-width progress line, and a tabular count. Below it is a 5/7 split: the large headline "Website Launch Checklist for" (muted) and the site name (ink) on the left; the site input, Clear button, "This project" pills and "Show" pills on the right. Then the first section heading with "x of y done", and claim/proof pairs separated by hairlines.

FORM: Claim and Proof. It was a dealt challenger chosen over my ranked list (the roll's assigned direction was #7, "The Pass"). seed:6b45b8c3cab9f1a5. Signature move: colour is earned. The page's only colour is your progress (checkbox fills, the progress line, a section count turning green when complete), so a glance shows what is done.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
