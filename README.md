# website-checklist

> Checklist for launching your website

Built with [Nuxt 4](https://nuxt.com) and [Pinia](https://pinia.vuejs.org). Progress is saved in the browser's localStorage.

## Requirements

Node.js 20.19 or newer.

## Build Setup

```bash
# install dependencies
npm install

# serve with hot reload at localhost:3000
npm run dev

# generate the static site into .output/public
npm run generate

# preview the generated site locally
npm run preview

# lint
npm run lint
```

## Project structure

- `app/data/checklist-items.js`: checklist content (see the field reference at the top of the file)
- `app/config/checklist.js`: sections, phases, and project tags
- `app/stores/checklist.js`: Pinia store for the user's progress and filters
- `app/plugins/persist.client.js`: saves that state to localStorage and restores it after the prerendered page loads
- `app/assets/css/main.css`: design tokens (colors meet WCAG 2.2 AA) and global styles
- `app/pages/index.vue`: the page (headline, site name, filters, sections)
- `app/components/`: `ChecklistBar` (pinned progress and section jump menu), `ChecklistSection`, `ChecklistItem` (each item as a title and its explanation side by side)

For details on how Nuxt works, see the [Nuxt docs](https://nuxt.com/docs).
