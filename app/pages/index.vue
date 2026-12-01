<template>
  <div class="container">
    <header>
      <h1 class="title">
        Website Launch Checklist for <strong>{{ store.siteName || '...' }}</strong>
      </h1>
      <input
        v-model="store.siteName"
        type="text"
        class="input"
        placeholder="For Site..."
        aria-label="Site name"
      >
      <button
        type="button"
        class="btn btn--primary"
        @click="resetData"
      >
        Clear All Data
      </button>
      <ChecklistProgress />
    </header>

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
  </div>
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
h1 {
  line-height: 1;
  font-size: 4rem;
}

header {
  margin-bottom: 2em;
  position: sticky;
  top: 0;
  background-color: white;
  z-index: 10;
  padding: 1em 0;
}

p {
  font-size: 16px;
  padding-left: 1.5em;
  margin-bottom: 2.5em;
}

.container {
  margin: 0 auto;
  min-height: 100vh;
  max-width: 1024px;
  padding: 3em 1.5em;
}

.title {
  font-family: 'Quicksand', 'Source Sans Pro', -apple-system, BlinkMacSystemFont,
    'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  display: block;
  font-weight: 300;
  color: #35495e;
  letter-spacing: 1px;
  margin-bottom: 0.5em;
}

.subtitle {
  font-weight: 300;
  font-size: 42px;
  color: #526488;
  word-spacing: 5px;
  padding-bottom: 15px;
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
  padding: 1.5em;
  border: 1px solid #e8e8e8;
  border-radius: 4px;
}

.filters fieldset {
  border: 0;
  padding: 0;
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
  cursor: pointer;
}

.option input {
  accent-color: var(--color-primary);
}

/* Segmented control (replaces antd radio buttons) */
.segmented {
  display: inline-flex;
  flex-wrap: wrap;
}

.segmented__option input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.segmented__option span {
  display: inline-block;
  padding: 0 15px;
  line-height: 30px;
  border: 1px solid #d9d9d9;
  margin-left: -1px;
  background: #fff;
  cursor: pointer;
  transition: color 0.2s, background-color 0.2s, border-color 0.2s;
}

.segmented__option:first-child span {
  margin-left: 0;
  border-radius: 4px 0 0 4px;
}

.segmented__option:last-child span {
  border-radius: 0 4px 4px 0;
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
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

.empty-state {
  padding-left: 0;
  color: #526488;
}
</style>
