# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primarily the owner's personal tool: one person working through a website launch, from pre-launch checks to launch day to post-launch follow-up. Other audiences (teams, clients, the public) are not confirmed and shouldn't drive decisions.

## Product Purpose

Website Launch Checklist is a guided, explained checklist for launching a website, so that nothing important (SEO, analytics, DNS/SSL, security, accessibility, performance, forms, monitoring, handoff) gets missed. Success means getting through a launch with every applicable item either done or knowingly skipped, and seeing at a glance how far along it is.

## Positioning

It's curated, opinionated content, not a generic to-do app. Each item explains *why* it matters and links to authoritative sources. Items are scoped by project traits (CMS, forms, redesign, Google tags, multilingual, multidomain) and by launch phase, so only the relevant items are shown.

## Operating Context

- Used in a browser alongside the site being launched, often switching back and forth while checking things.
- Covers the whole launch: pre-launch, launch day and post-launch.
- Progress, the site name, project tags and the phase filter are saved in the browser and survive reloads.

## Capabilities and Constraints

- **Local-only, no accounts:** progress lives in the browser's localStorage (key `website-checklist-v2`). There is no login, server or sync. This is required.
- **Static deploy:** must stay a static site built with `nuxt generate`, with no backend. This is required.
- **Content is the core asset:** items in `app/data/checklist-items.js` (id, section, phase, priority, appliesTo, title, info HTML) are the product, and the UI serves them. Item `id`s are stable keys for saved progress and must not be renamed carelessly.
- Stack: Nuxt 4, Vue 3 and Pinia. The checklist content is prerendered to static HTML; saved progress is applied in the browser after load (`app/plugins/persist.client.js`). Native form controls, with no UI component library.
- Current behavior is one checklist per browser, and "Clear All Data" resets it. Whether to support several projects is **undecided**.
- Terminology: *sections* (14 topic groups), *phases* (Pre-launch, Launch day, Post-launch), *project tags* (the "This project:" filters), *priority* (required or recommended).

## Evidence on Hand

- 103 checklist items with explanatory HTML and outbound reference links: `app/data/checklist-items.js`
- Section, phase and project-tag definitions: `app/config/checklist.js`
- There are no testimonials, user counts or usage data. Don't make any up.

## Product Principles

1. Content first: the explanations and sources are the value, and the UI should make them easy to scan and read rather than compete with them.
2. Show only what applies: filters and phases should cut noise without hiding progress across the whole launch.
3. Private and zero-setup: open it and start. Nothing leaves the browser.
4. Practice what it preaches: the app should pass its own checklist (accessibility, performance, no console noise).

## Accessibility & Inclusion

Target: WCAG 2.2 AA. All controls must be operable by keyboard with visible focus, labels must be clickable, contrast must meet AA, and progress must be conveyed to assistive technology.
