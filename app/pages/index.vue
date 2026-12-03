<template>
  <main class="container">
    <header class="masthead">
      <h1 class="title">
        Website Launch Checklist for <strong>{{ store.siteName || '...' }}</strong>
      </h1>
      <input
        v-model="store.siteName"
        type="text"
        class="input"
        placeholder="For Site..."
        aria-label="Site name"
        autocomplete="off"
      >
      <button
        type="button"
        class="btn btn--primary"
        @click="resetData"
      >
        Clear All Data
      </button>
    </header>

    <ChecklistProgress />

    <section class="filters" aria-label="Checklist filters">
      <fieldset>
        <legend>This project:</legend>
        <div class="option-group">
          <label
            v-for="tag in projectTags"
            :key="tag.value"
            class="option"
          >
            <input
              v-model="store.projectTags"
              type="checkbox"
              :value="tag.value"
            >
            {{ tag.label }}
          </label>
        </div>
      </fieldset>
      <fieldset>
        <legend>Show:</legend>
        <div class="segmented">
          <label
            v-for="phase in phaseOptions"
            :key="phase.value"
            class="segmented__option"
          >
            <input
              v-model="store.phaseFilter"
              type="radio"
              name="phase"
              :value="phase.value"
            >
            <span>{{ phase.label }}</span>
          </label>
        </div>
      </fieldset>
    </section>

    <ListGroup
      v-for="section in sections"
      :key="section.key"
      :section="section.key"
    >
      {{ section.label }}
    </ListGroup>

    <p v-if="!store.visibleItems.length" class="empty-state">
      No checklist items match these filters. Try selecting more project options or a different phase.
    </p>
  </main>
</template>

<script setup>
import { sections, phases, projectTags } from '~/config/checklist'

const store = useChecklistStore()
const phaseOptions = [{ value: 'all', label: 'All phases' }, ...phases]

function resetData () {
  if (window.confirm('Clear the site name, all checked items, and filters?')) {
    store.reset()
  }
}

useHead({ title: 'Website Launch Checklist' })
</script>

<style>
.container {
  margin: 0 auto;
  min-height: 100vh;
  max-width: 1024px;
  padding: clamp(1.5rem, 4vw, 3rem) clamp(1rem, 3vw, 1.5rem);
}

.masthead {
  padding-top: 1em;
}

.title {
  font-family: var(--font-display);
  font-size: clamp(2.25rem, 1.4rem + 3.6vw, 4rem);
  font-weight: 300;
  line-height: 1.05;
  letter-spacing: 1px;
  color: var(--color-heading);
  text-wrap: balance;
  overflow-wrap: anywhere;
  margin-bottom: 0.5em;
}

.subtitle {
  font-size: clamp(1.75rem, 1.3rem + 1.6vw, 2.625rem);
  font-weight: 300;
  line-height: 1.2;
  color: var(--color-subheading);
  word-spacing: 5px;
  margin-top: 0.5em;
  padding-bottom: 15px;
}

p {
  font-size: 16px;
  padding-left: 1.5em;
  margin-bottom: 2.5em;
}

ul {
  list-style-type: none;
  margin: 0;
  padding: 0;
}
ul > li {
  font-size: 1em;
  margin-bottom: 1em;
}

label {
  font-size: 16px;
}

.filters {
  margin-bottom: 3em;
  padding: clamp(1rem, 3vw, 1.5rem);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius);
}

.filters fieldset {
  border: 0;
  padding: 0;
  min-width: 0;
}

.filters fieldset + fieldset {
  margin-top: 1.25em;
}

.filters legend {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 0.5em;
}

.option-group {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5em 1.5em;
}

.option {
  display: inline-flex;
  align-items: center;
  gap: 0.4em;
  min-height: 24px;
  cursor: pointer;
}

.option input {
  accent-color: var(--color-primary);
}

/* Segmented control for the phase filter */
.segmented {
  display: inline-grid;
  grid-auto-flow: column;
  grid-auto-columns: auto;
}

.segmented__option {
  position: relative;
}

.segmented__option input {
  position: absolute;
  inset: 0;
  opacity: 0;
  pointer-events: none;
}

.segmented__option span {
  display: block;
  height: 100%;
  padding: 0 15px;
  line-height: 30px;
  text-align: center;
  white-space: nowrap;
  border: 1px solid var(--color-border-control);
  margin-left: -1px;
  background: var(--color-surface);
  cursor: pointer;
}

.segmented__option:first-child span {
  margin-left: 0;
  border-radius: var(--radius) 0 0 var(--radius);
}

.segmented__option:last-child span {
  border-radius: 0 var(--radius) var(--radius) 0;
}

.segmented__option span:hover {
  color: var(--color-primary);
}

.segmented__option input:checked + span {
  position: relative;
  color: #fff;
  background: var(--color-primary);
  border-color: var(--color-primary);
}

.segmented__option input:focus-visible + span {
  position: relative;
  z-index: 1;
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: no-preference) {
  .segmented__option span {
    transition: color 0.2s ease-out, background-color 0.2s ease-out, border-color 0.2s ease-out;
  }
}

/* Narrow screens: four phases don't fit on one row, so use a 2×2 grid. */
@media (max-width: 30rem) {
  .segmented {
    display: grid;
    grid-auto-flow: row;
    grid-template-columns: 1fr 1fr;
  }

  .segmented__option span {
    margin-left: 0;
    margin-top: -1px;
  }

  .segmented__option:nth-child(even) span {
    margin-left: -1px;
  }

  .segmented__option:nth-child(-n + 2) span {
    margin-top: 0;
  }

  .segmented__option:first-child span {
    border-radius: var(--radius) 0 0 0;
  }

  .segmented__option:nth-child(2) span {
    border-radius: 0 var(--radius) 0 0;
  }

  .segmented__option:nth-child(3) span {
    border-radius: 0 0 0 var(--radius);
  }

  .segmented__option:last-child span {
    border-radius: 0 0 var(--radius) 0;
  }
}

.empty-state {
  padding-left: 0;
  color: var(--color-subheading);
}
</style>
