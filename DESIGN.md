---
name: Website Launch Checklist
description: An explained launch checklist where each task is a claim set beside its proof, in a cool blue world where blue is every choice you make and green is only work that is done.
colors:
  surface-0: "#f7f9fc"
  surface-1: "#ffffff"
  surface-2: "#edf1f7"
  line: "#e2e7ef"
  line-control: "#7c8799"
  ink: "#111827"
  ink-2: "#4b5565"
  ink-3: "#5d6880"
  accent: "#1d4ed8"
  accent-strong: "#1e40af"
  accent-soft: "#9db8f2"
  accent-wash: "#eef3fd"
  done: "#15803d"
  launch: "#b42318"
  launch-wash: "#fdeceb"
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
  mono:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.88em"
    fontWeight: 400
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
  header-band:
    backgroundColor: "{colors.accent-wash}"
    width: "100vw"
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
    backgroundColor: "{colors.accent-wash}"
    textColor: "{colors.accent}"
  pill:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 12px"
    height: "28px"
  pill-hover:
    backgroundColor: "{colors.accent-wash}"
  pill-selected:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.surface-1}"
  pill-selected-hover:
    backgroundColor: "{colors.accent-strong}"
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
    typography: "{typography.label}"
  section-meter:
    backgroundColor: "{colors.line}"
    rounded: "{rounded.pill}"
    height: "4px"
    width: "160px"
  section-meter-value:
    backgroundColor: "{colors.done}"
  section-count-complete:
    textColor: "{colors.done}"
  launch-tag:
    backgroundColor: "{colors.launch-wash}"
    textColor: "{colors.launch}"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    padding: "0 8px"
  inline-code:
    backgroundColor: "{colors.surface-2}"
    rounded: "{rounded.box}"
    padding: "0.1em 0.35em"
---

# Design System: Website Launch Checklist

## Overview

**Creative North Star: "Claim and Proof, in blue"**

Every checklist item is a claim with its proof: the task sits on the left as a short, ticked-off statement, and the reason and its sources sit beside it on the right. The whole page is built on that 5/7 split, repeated from the header down through every section and every item, so reading across a row is always "what" then "why".

The world is a cool neutral scale, from a blue-tinted near-white (#f7f9fc) to a blue-black ink (#111827), held together by hairline rules rather than boxes, cards or shadows. Brand blue (#1d4ed8) is the identity: it owns one region, a full-bleed pale-blue band behind the headline and controls, and one role, everything you choose (selected pills, focus, the site name, links). Green keeps a single job: it marks finished work, so blue says "you chose this" and green says "you finished this". Launch-day red is the only warm colour. Geist Variable carries everything at only two weights.

Density is calm rather than packed: generous gaps between sections, 22px of air around each claim/proof pair, and proof text capped at a readable measure. It is a working tool that gets read in place, so it stays quiet, legible and keyboard-first (WCAG 2.2 AA is the floor).

**Key Characteristics:**
- 5/7 claim/proof split, repeated at every level, collapsing to one column below 56rem.
- Cool neutral scale and 1px hairlines; no shadows, no cards.
- One blue region (the header band) and one blue role (selection, focus, site name, links).
- Green only for completed work; red only for launch-day items.
- A pinned white bar with a full-width 2px progress line along its bottom edge.

## Colors

Three hues, each with one job, on a neutral scale tinted toward the brand blue.

### Primary
- **Brand Blue** (accent, #1d4ed8): the identity and the colour of choice. Fills selected pills with white text (6.7:1), darkening to **Blue Strong** (accent-strong, #1e40af) on hover; draws the 2px focus ring; colours the site name in the headline and the bar; and colours link text on hover. 6.3:1 on the ground, 6.0:1 on the band.
- **Blue Wash** (accent-wash, #eef3fd): the full-bleed header band, and the hover wash on unselected pills and the ghost button.
- **Blue Underline** (accent-soft, #9db8f2): link underlines at rest. Decorative only; the underline's presence, not its contrast, marks a link.

### Status
- **Completed Green** (done, #15803d): finished work only. Fills checked boxes (white tick, 5:1), draws the bar's progress line value and each section's meter, and turns a section's count green when it is complete. 4.8:1 on the ground.
- **Launch-Day Red** (launch, #b42318, on launch-wash #fdeceb, 5.7:1): the "Launch day" chip under time-critical items and nothing else.

### Neutral
- **Page Ground** (surface-0, #f7f9fc): the page background.
- **Raised White** (surface-1): the pinned bar, inputs, unselected pills, checkbox faces; also text on blue pills and the tick on green.
- **Code Wash** (surface-2, #edf1f7): the inline-code chip.
- **Hairline** (line, #e2e7ef): 1px separators between pairs, under the bar and under the header band. Also the progress and meter tracks.
- **Control Edge** (line-control, #7c8799): borders on every unselected control. 3.4:1 on the ground and 3.3:1 on the band (WCAG 1.4.11).
- **Ink** (ink, #111827): headings, claim titles, link text, control text.
- **Proof Grey** (ink-2, #4b5565): proof body text (7.2:1).
- **Meta Grey** (ink-3, #5d6880): labels, legends, counts, placeholders, the headline lead, completed claim titles, and the "Post-launch" / "Recommended" meta words (4.9:1 on the band, 5.2:1 on the ground).

### Named Rules
**The One Job Per Hue Rule.** Blue is choice and identity, green is done, red is launch day. No other hue exists on the page. Every coloured element carries its word too, so colour is never the only signal.

**The Blue Is Not Done Rule.** Blue never marks progress and green never marks selection or hover. The checkbox hover uses the blue edge, because hovering is choosing, not finishing.

**The One Region Rule.** Brand blue owns one surface, the header band. Sections, pairs and the bar stay on the neutral scale. Do not add more tinted regions, gradients or glows.

**The Quiet Meta Rule.** "Post-launch" and "Recommended" are plain meta-grey words. Only "Launch day" gets a chip, because it is the only time-critical tag.

## Typography

**Display Font:** Geist Variable (self-hosted via @fontsource-variable/geist, with -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif)
**Body Font:** Geist Variable (same stack)
**Mono:** ui-monospace, SFMono-Regular, Menlo, monospace at 0.88em, for inline code inside proof text only

**Character:** One neo-grotesk does everything. Hierarchy comes from size, tracking and the ink/grey split, not from a second family or heavy weights.

### Hierarchy
- **Display** (500, clamp(34px, 2rem + 2.2vw, 52px), 1.05, -0.03em): the page headline only. Two tones: the lead "Website Launch Checklist for" in meta grey, the site name in Brand Blue. Balanced wrapping.
- **Headline** (500, 22px, 1.3, -0.01em): section titles, sentence case.
- **Title** (500, 17px, 1.4): claim titles (the checkbox labels), turning meta grey when checked; also the completed number in the bar count.
- **Body** (400, 15px, 1.6): proof text, inputs, the bar's site name (at 500, in blue) and the bar total. Proof is capped at 68ch.
- **Label** (500, 13px): pills, the section jump select and section counts (counts at 400). Legends ("This project", "Show") use 13px at 400 in meta grey.
- **Caption** (500, 12px): claim meta ("Launch day", "Post-launch", "Recommended") and the bar's "all phases" scope note.

### Named Rules
**The Two Weights Rule.** Only 400 and 500 exist. Emphasis inside proof text (`strong`) is 500 in ink, never bold 600/700.

**The Tabular Count Rule.** Every number that changes as you work (bar count, section counts, jump-menu tallies) uses tabular figures so counts never jitter.

**The Sentence Case Rule.** Headings, buttons, pills and labels are sentence case. No all-caps, no letter-spaced labels, no section numbers.

## Layout

The page is a single centred column, max 1440px wide, with a fluid side gutter (spacing.gutter) and 120px of bottom padding. Inside it, every row uses the same 5fr / 7fr grid with a 48px column gap: the header (headline left, controls right), each section head (title left, count and meter right), and each claim/proof pair. This shared grid is what makes the page scan as two aligned columns.

The header sits on the full-bleed blue band: the band is a `::before` on `.head` stretched to the viewport edges, so the header's own grid stays aligned with the content column. A hairline closes the band.

Rhythm: sections are separated by spacing.section; pairs by 22px of vertical padding and a hairline top border; controls stack with 16px gaps; pills wrap with 6px gaps; the site field and its Clear button sit 8px apart. Control rows put the legend in a 96px column beside the pills.

Responsive behaviour:
- **Below 56rem:** the header becomes one column; section heads become title + count (1fr auto) with the meter as a full-width 3px line underneath; pairs stack with 10px between claim and proof, and the proof indents 32px to align with the claim text past the checkbox.
- **Below 40rem:** the bar tightens its gap to 10px, the site name is capped at 30% width, and the jump select takes the remaining space.
- **Below 30rem:** the site field and Clear button stack; legends sit above their pills.

The pinned bar is 52px tall; `scroll-padding-top` is the bar height plus 16px so jumped-to sections and focused items land clear of it.

### Named Rules
**The Shared Split Rule.** Anything that sits in the main column and has a left and right part uses the 5fr / 7fr grid with a 48px gap, so it aligns with every claim/proof pair.

## Elevation & Depth

The system is flat. There are no shadows anywhere. Depth is conveyed by surface tone (the white bar and controls on the cool ground, the blue band behind the header) and by 1px hairlines. The pinned bar separates from scrolling content with its white surface and a bottom hairline, overlaid by the progress line.

### Named Rules
**The Hairline Not Shadow Rule.** Separate things with a 1px line or a change of surface, never a box-shadow or a card.

## Shapes

Three radii only: 4px for small boxes (the checkbox and inline code chips), 8px for rectangular controls (fields, ghost buttons, the jump select), and fully rounded for pills, the launch chip and section meters. Content is never boxed: pairs and sections are open, defined by hairline rules and whitespace. Borders are 1px on controls (1.5px on the checkbox so the empty box holds its edge at 18px).

## Components

### Header Band
The one blue region: Blue Wash, full bleed, behind the headline and controls, closed by a hairline. White fields and pills sit on it; selected pills fill Brand Blue.

### Pinned Bar and Progress Line
A quiet white strip that is always the page's one overall progress statement.
- **Layout:** sticky at the top, 52px tall, site name (500, Brand Blue, truncated) then the section jump select, with the count pushed to the right.
- **Count:** tabular; the completed number in ink at 17px/500, the total in meta grey at 15px. When a phase filter is active, a 12px "all phases" note follows the count, because the count always covers the whole launch.
- **Progress line:** a native `<progress>` 2px tall, spanning the full bar width along its bottom edge (over the hairline). Track in hairline, value in Completed Green, width transitions 0.3s ease-out when motion is allowed. It carries an accessible label and a "x of y items done, n%" value text; a polite live region announces changes the user makes (silent while saved progress loads).

### Section Jump Select
- **Style:** native select restyled: white, 1px control edge, 8px radius, 32px tall, 13px/500 label type, custom ink chevron. Options read "Section · done/total".
- **Behaviour:** follows the section currently under the bar; choosing one scrolls (smoothly unless reduced motion is set) and moves focus to that section's heading.

### Buttons
- **Shape:** gently rounded (8px).
- **Ghost (the only button style):** transparent, ink text at 500, 1px control-edge border, 40px tall, 14px side padding.
- **Hover / Focus:** hover washes to Blue Wash with a blue border and blue text (0.15s ease-out); focus shows the global 2px blue ring offset 2px.

### Chips (Pill Toggles)
- **Style:** a real checkbox or radio hidden over a pill: white, 1px control-edge border, fully rounded, 28px tall, 12px side padding, 13px/500 ink text, no wrapping.
- **State:** hover washes to Blue Wash with a blue border; selected fills Brand Blue with white text, darkening to Blue Strong on hover; keyboard focus draws the blue ring around the pill. Checkbox pills for project tags, radio pills for the phase filter.

### Inputs / Fields
- **Style:** full width, 40px min height, 8px 12px padding, white, 1px control-edge border, 8px radius, body type; placeholder in meta grey; caret in Brand Blue.
- **Focus:** the 2px blue ring with no offset.

### Checkbox
- **Style:** custom 18px box, 4px radius, 1.5px control-edge border on white. Hover turns the edge Brand Blue.
- **Checked:** fills Completed Green with a white tick that scales in (0.2s cubic-bezier(0.16, 1, 0.3, 1)); background and border transition 0.15s ease-out. Motion only when reduced motion is not requested.

### Claim and Proof Pair (signature)
The core repeated unit.
- **Claim (left):** checkbox, then the claim title (17px/500, the clickable label) and an optional caption meta line: "Launch day" as a red chip on launch-wash, "Post-launch" and "Recommended" as plain meta-grey words. Checked claims dim their title to meta grey.
- **Proof (right):** explanatory HTML in Proof Grey, max 68ch, 10px between blocks. Links are ink with a 1px Blue Underline offset 0.22em; on hover text and underline turn Brand Blue. Inline code sits in a Code Wash chip with a 4px radius. `strong` is 500 in ink.
- **Source lists:** a list made only of links runs inline, wrapping, separated by a meta-grey "·" with 10px either side. A list whose items carry their own text keeps a vertical bulleted layout (disc, 4px gaps).
- **Separation:** 22px vertical padding and a hairline top border; no card.

### Section Head
- Section title (headline) on the left; on the right, "x of y done" (13px, tabular, meta grey) followed by a 160px × 4px rounded meter, green for the share done. The count turns Completed Green at 500 when every item is checked. Below 56rem the meter becomes a full-width 3px line under the head and stands in for the first pair's hairline. The heading takes programmatic focus after a jump without drawing a ring.

## Do's and Don'ts

### Do:
- **Do** use Brand Blue (#1d4ed8) for selection, focus, the site name and link hover, and Blue Wash (#eef3fd) for the header band.
- **Do** reserve Completed Green (#15803d) for completed work: checked boxes, the progress line, section meters and a finished section's count.
- **Do** use Launch-Day Red (#b42318) only for the "Launch day" chip.
- **Do** keep "Post-launch" and "Recommended" as meta-grey words.
- **Do** keep to two weights, 400 and 500, and the documented type sizes.
- **Do** use tabular figures for every live count.
- **Do** align any two-part row to the 5fr / 7fr grid with a 48px gap.
- **Do** separate content with 1px hairlines (#e2e7ef) and give every unselected control a 1px control-edge border (#7c8799).
- **Do** run the progress line full width along the bar's bottom edge, and label the bar count "all phases" whenever a phase filter is active.
- **Do** gate every transition behind `prefers-reduced-motion: no-preference` and keep the 2px blue focus ring on every control.

### Don't:
- **Don't** add a hue beyond blue, green and red, or give any of them a second meaning.
- **Don't** use green for selection or hover, or blue for progress.
- **Don't** add tinted regions beyond the header band, or gradients and glows.
- **Don't** add section numbers or chips for non-urgent tags.
- **Don't** use font weights other than 400 and 500.
- **Don't** add box-shadows or wrap items in cards.
- **Don't** use radii other than 4px, 8px and fully rounded.
- **Don't** use all-caps or letter-spaced labels.
