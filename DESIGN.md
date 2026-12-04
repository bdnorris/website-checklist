---
name: Website Launch Checklist
description: An explained launch checklist where each task is a claim set beside its proof, and colour only appears for work that is done.
colors:
  surface-0: "#fafafa"
  surface-1: "#ffffff"
  surface-2: "#f2f2f2"
  line: "#e5e5e5"
  line-control: "#858585"
  ink: "#171717"
  ink-2: "#525252"
  ink-3: "#6b6b6b"
  done: "#15803d"
  launch: "#b42318"
typography:
  display:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(34px, 2rem + 2.2vw, 52px)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "22px"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "17px"
    fontWeight: 500
    lineHeight: 1.4
  body:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "13px"
    fontWeight: 500
  caption:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "12px"
    fontWeight: 500
rounded:
  box: "4px"
  control: "8px"
  pill: "999px"
spacing:
  xxs: "4px"
  xs: "6px"
  sm: "8px"
  md: "16px"
  lg: "32px"
  xl: "48px"
  gutter: "clamp(16px, 5.5vw, 80px)"
  section: "clamp(40px, 6vw, 72px)"
components:
  bar:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.ink}"
    height: "52px"
    padding: "0 clamp(16px, 5.5vw, 80px)"
  progress-line:
    backgroundColor: "{colors.line}"
    height: "2px"
    width: "100%"
  progress-line-value:
    backgroundColor: "{colors.done}"
  jump-select:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 28px 0 10px"
    height: "32px"
  field:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "8px 12px"
    height: "40px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 14px"
    height: "40px"
  button-ghost-hover:
    backgroundColor: "{colors.surface-2}"
  pill:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 12px"
    height: "28px"
  pill-hover:
    backgroundColor: "{colors.surface-2}"
  pill-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface-1}"
  checkbox:
    backgroundColor: "{colors.surface-1}"
    rounded: "{rounded.box}"
    size: "18px"
  checkbox-checked:
    backgroundColor: "{colors.done}"
    textColor: "{colors.surface-1}"
  claim-title:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
  claim-title-done:
    textColor: "{colors.ink-3}"
  proof:
    textColor: "{colors.ink-2}"
    typography: "{typography.body}"
    width: "68ch"
  section-count:
    textColor: "{colors.ink-3}"
  section-count-complete:
    textColor: "{colors.done}"
  launch-tag:
    textColor: "{colors.launch}"
    typography: "{typography.caption}"
  inline-code:
    backgroundColor: "{colors.surface-2}"
    rounded: "{rounded.box}"
    padding: "0.1em 0.35em"
---

# Design System: Website Launch Checklist

## Overview

**Creative North Star: "Claim and Proof"**

Every checklist item is a claim with its proof: the task sits on the left as a short, ticked-off statement, and the reason and its sources sit beside it on the right. The whole page is built on that 5/7 split, repeated from the header down through every section and every item, so reading across a row is always "what" then "why".

The world is one neutral scale, from near-white (#fafafa) to near-black (#171717), held together by hairline rules rather than boxes, cards or shadows. Geist Variable carries everything at only two weights. Selection fills near-black; nothing is tinted for decoration. Colour is earned: green appears only where work is complete (a ticked box, the progress line, a finished section's count), and launch-day red is the only state colour. A glance at the page shows how much is done because nothing else competes for colour.

Density is calm rather than packed: generous gaps between sections, 22px of air around each claim/proof pair, and proof text capped at a readable measure. It is a working tool that gets read in place, so it stays quiet, legible and keyboard-first (WCAG 2.2 AA is the floor).

**Key Characteristics:**
- 5/7 claim/proof split, repeated at every level, collapsing to one column below 56rem.
- One neutral scale and 1px hairlines; no shadows, no cards.
- Geist Variable at weights 400 and 500 only.
- Green only for completed work; red only for launch-day items.
- A pinned white bar with a full-width 2px progress line along its bottom edge.

## Colors

A strictly achromatic palette with two earned accents, each tied to one meaning.

### Primary
- **Completed Green** (done): the only positive colour. Fills checked boxes (with a white tick, 5:1), draws the progress line's value, and turns a section's "x of y done" count green when the section is complete. Measures 4.8:1 on the page ground, so it is legible as text.

### Secondary
- **Launch-Day Red** (launch): the only state colour. Used solely for the "Launch day" tag under time-critical items (6.3:1 on the ground). Never used for errors, warnings, emphasis or decoration.

### Neutral
- **Page Ground** (surface-0): the page background.
- **Raised White** (surface-1): the pinned bar, inputs, pills, checkbox faces; also the text colour on near-black selected pills and the tick on green.
- **Wash Grey** (surface-2): hover wash on ghost buttons and pills, and the inline-code chip.
- **Hairline** (line): 1px separators between pairs and under the bar. The progress track and text selection reuse this same value.
- **Control Edge** (line-control): borders on every interactive control (fields, buttons, pills, select, unchecked checkbox) and link underlines at rest. 3.5:1 on the ground to satisfy WCAG 1.4.11.
- **Ink** (ink): headings, claim titles, links, control text, and the fill of selected pills. Also the focus ring.
- **Proof Grey** (ink-2): body text of the proof column (7.5:1).
- **Meta Grey** (ink-3): labels, legends, counts, placeholders, the muted lead of the headline, completed claim titles and meta lines (5.1:1).

### Named Rules
**The Colour Is Earned Rule.** Green appears only for completed work: checked boxes, the progress line, a finished section count. If an element is green, it must mean "done". Nothing else on the page is coloured except launch-day red.

**The One State Colour Rule.** Launch-day red marks time-critical launch-day items and nothing else. New states (errors, warnings, info) are expressed with ink, weight and copy, not new hues.

**The Near-Black Selection Rule.** A selected toggle fills with ink and turns its text white. Selection never borrows the green, because selection is not completion.

## Typography

**Display Font:** Geist Variable (self-hosted via @fontsource-variable/geist, with -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif)
**Body Font:** Geist Variable (same stack)
**Mono:** ui-monospace, SFMono-Regular, Menlo, monospace, for inline code inside proof text only

**Character:** One neo-grotesk does everything. Hierarchy comes from size, tracking and the ink/grey split, not from a second family or heavy weights.

### Hierarchy
- **Display** (500, clamp(34px, 2rem + 2.2vw, 52px), 1.05, -0.03em): the page headline only. Two tones: the lead "Website Launch Checklist for" in meta grey, the site name in ink. Balanced wrapping.
- **Headline** (500, 22px, 1.3, -0.01em): section titles, sentence case.
- **Title** (500, 17px, 1.4): claim titles (the checkbox labels). Turn meta grey when checked.
- **Body** (400, 15px, 1.6): proof text, inputs, the bar's site name (at 500). Proof is capped at 68ch.
- **Label** (500, 13px): pills and the section jump select. Legends ("This project", "Show") use 13px at 400 in meta grey.
- **Caption** (500, 12px): claim meta ("Launch day", "Post-launch", "Recommended") and the bar's "all phases" scope note.

### Named Rules
**The Two Weights Rule.** Only 400 and 500 exist. Emphasis inside proof text (`strong`) is 500 in ink, never bold 600/700.

**The Tabular Count Rule.** Every number that changes as you work (bar count, section counts, jump-menu tallies) uses tabular figures so counts never jitter.

**The Sentence Case Rule.** Headings, buttons, pills and labels are sentence case. No all-caps, no letter-spaced labels.

## Layout

The page is a single centred column, max 1440px wide, with a fluid side gutter (spacing.gutter) and 120px of bottom padding. Inside it, every row uses the same 5fr / 7fr grid with a 48px column gap: the header (headline left, controls right), each section head (title left, "x of y done" right), and each claim/proof pair. This shared grid is what makes the page scan as two aligned columns.

Rhythm: sections are separated by spacing.section; pairs by 22px of vertical padding and a hairline top border; controls stack with 16px gaps; pills wrap with 6px gaps; the site field and its Clear button sit 8px apart. Control rows put the legend in a 96px column beside the pills.

Responsive behaviour:
- **Below 56rem:** the header becomes one column; section heads become title + count (1fr auto); pairs stack with 10px between claim and proof, and the proof indents 32px to align with the claim text past the checkbox.
- **Below 40rem:** the bar tightens its gap to 10px, the site name is capped at 30% width, and the jump select takes the remaining space.
- **Below 30rem:** the site field and Clear button stack; legends sit above their pills.

The pinned bar is 52px tall; `scroll-padding-top` is the bar height plus 16px so jumped-to sections and focused items land clear of it.

### Named Rules
**The Shared Split Rule.** Anything that sits in the main column and has a left and right part uses the 5fr / 7fr grid with a 48px gap, so it aligns with every claim/proof pair.

## Elevation & Depth

The system is flat. There are no shadows anywhere. Depth is conveyed by surface tone (the white bar and controls on the #fafafa ground) and by 1px hairlines. The pinned bar separates from scrolling content with its white surface and a bottom hairline, overlaid by the progress line.

### Named Rules
**The Hairline Not Shadow Rule.** Separate things with a 1px line or a change of surface, never a box-shadow or a card.

## Shapes

Three radii only: 4px for small boxes (the checkbox and inline code chips), 8px for rectangular controls (fields, ghost buttons, the jump select), and fully rounded pills for toggles. Content is never boxed: pairs and sections are open, defined by hairline rules and whitespace. Borders are 1px on controls (1.5px on the checkbox so the empty box holds its edge at 18px).

## Components

### Pinned Bar and Progress Line
A quiet white strip that is always the page's one progress statement.
- **Layout:** sticky at the top, 52px tall, site name (500, truncated) then the section jump select, with the count pushed to the right.
- **Count:** tabular; the completed number in ink at 16px/500, the total in meta grey at 15px. When a phase filter is active, a 12px "all phases" note follows the count, because the count always covers the whole launch.
- **Progress line:** a native `<progress>` 2px tall, spanning the full bar width along its bottom edge (over the hairline). Track uses the hairline grey, value uses Completed Green, width transitions 0.3s ease-out when motion is allowed. It carries an accessible label and a "x of y items done, n%" value text; a polite live region announces changes the user makes (silent while saved progress loads).

### Section Jump Select
- **Style:** native select restyled: white, 1px control edge, 8px radius, 32px tall, 13px/500 label type, custom ink chevron. Options read "Section · done/total".
- **Behaviour:** follows the section currently under the bar; choosing one scrolls (smoothly unless reduced motion is set) and moves focus to that section's heading.

### Buttons
- **Shape:** gently rounded (8px).
- **Ghost (the only button style):** transparent, ink text at 500, 1px control-edge border, 40px tall, 14px side padding.
- **Hover / Focus:** hover washes to surface-2 (0.15s ease-out); focus shows the global 2px ink ring offset 2px.

### Chips (Pill Toggles)
- **Style:** a real checkbox or radio hidden over a pill: white, 1px control-edge border, fully rounded, 28px tall, 12px side padding, 13px/500 ink text, no wrapping.
- **State:** hover washes to surface-2; selected fills ink with white text and an ink border; keyboard focus draws the ink ring around the pill. Checkbox pills for project tags, radio pills for the phase filter.

### Inputs / Fields
- **Style:** full width, 40px min height, 8px 12px padding, white, 1px control-edge border, 8px radius, body type; placeholder in meta grey.
- **Focus:** the 2px ink ring with no offset.

### Checkbox
- **Style:** custom 18px box, 4px radius, 1.5px control-edge border on white.
- **Checked:** fills Completed Green with a white tick that scales in (0.2s cubic-bezier(0.16, 1, 0.3, 1)); background and border transition 0.15s ease-out. Motion only when reduced motion is not requested.

### Claim and Proof Pair (signature)
The core repeated unit.
- **Claim (left):** checkbox, then the claim title (17px/500, the clickable label) and an optional caption meta line: "Launch day" in Launch-Day Red, "Post-launch" and "Recommended" in meta grey. Checked claims dim their title to meta grey.
- **Proof (right):** explanatory HTML in Proof Grey, max 68ch, 10px between blocks. Links are ink with a 1px control-edge underline offset 0.22em that darkens to ink on hover. Inline code sits in a surface-2 chip with a 4px radius. `strong` is 500 in ink.
- **Source lists:** a list made only of links runs inline, wrapping, separated by a meta-grey "·" with 10px either side. A list whose items carry their own text keeps a vertical bulleted layout (disc, 4px gaps).
- **Separation:** 22px vertical padding and a hairline top border; no card.

### Section Head
- Section title (headline) on the left, "x of y done" (14px, tabular, meta grey) on the right in the shared split. The count turns Completed Green at 500 when every item in the section is checked. The heading takes programmatic focus after a jump without drawing a ring.

## Do's and Don'ts

### Do:
- **Do** reserve Completed Green (#15803d) for completed work only: checked boxes, the progress line value, and a finished section's count.
- **Do** use Launch-Day Red (#b42318) only for the "Launch day" tag.
- **Do** fill selected toggles with ink (#171717) and white text.
- **Do** keep to two weights, 400 and 500.
- **Do** use tabular figures for every live count.
- **Do** align any two-part row to the 5fr / 7fr grid with a 48px gap.
- **Do** separate content with 1px hairlines (#e5e5e5) and give every control a 1px control-edge border (#858585).
- **Do** run the progress line full width along the bar's bottom edge, and label the bar count "all phases" whenever a phase filter is active.
- **Do** run link-only source lists inline with "·" separators; keep bullets for lists with their own text.
- **Do** gate every transition behind `prefers-reduced-motion: no-preference` and keep the 2px ink focus ring on every control.

### Don't:
- **Don't** introduce a new hue for status, emphasis, links or decoration; express it with ink, weight and copy.
- **Don't** use green for selection, hover or anything that is not finished work.
- **Don't** use font weights other than 400 and 500.
- **Don't** add box-shadows or wrap items in cards.
- **Don't** use radii other than 4px, 8px and fully rounded.
- **Don't** use all-caps or letter-spaced labels.
