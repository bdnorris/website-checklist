<template>
  <div>
    <ChecklistBar />

    <main class="page">
      <header class="head">
        <h1 class="head__title">
          <span class="head__lead">Website Launch Checklist for</span>
          {{ ' ' }}<span class="head__site">{{ store.siteName || 'Your site' }}</span>
        </h1>

        <div class="controls">
          <div class="controls__site">
            <input
              v-model="store.siteName"
              type="text"
              class="field"
              placeholder="Site name"
              aria-label="Site name"
              autocomplete="off"
            >
            <button type="button" class="btn-ghost" @click="resetData">
              Clear all data
            </button>
          </div>

          <fieldset class="controls__row">
            <legend>This project</legend>
            <div class="controls__pills">
              <label v-for="tag in projectTags" :key="tag.value" class="pill">
                <input v-model="store.projectTags" type="checkbox" :value="tag.value">
                <span>{{ tag.label }}</span>
              </label>
            </div>
          </fieldset>

          <fieldset class="controls__row">
            <legend>Show</legend>
            <div class="controls__pills">
              <label v-for="phase in phaseOptions" :key="phase.value" class="pill">
                <input v-model="store.phaseFilter" type="radio" name="phase" :value="phase.value">
                <span>{{ phase.label }}</span>
              </label>
            </div>
          </fieldset>
        </div>
      </header>

      <ChecklistSection v-for="section in sections" :key="section.key" :section="section" />

      <p v-if="!store.visibleItems.length" class="empty">
        No checklist items match these filters. Try selecting more project options or a different phase.
      </p>
    </main>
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
.page {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 var(--gutter) 120px;
}

/* The brand region: a full-bleed blue band behind the headline and controls. */
.head {
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-columns: 5fr 7fr;
  column-gap: 48px;
  row-gap: 32px;
  padding: clamp(32px, 5vw, 56px) 0 clamp(24px, 3vw, 40px);
}

.head::before {
  content: "";
  position: absolute;
  inset: 0 calc(50% - 50vw);
  z-index: -1;
  background: var(--accent-wash);
  border-bottom: 1px solid var(--line);
}

.head__title {
  font-size: clamp(34px, 2rem + 2.2vw, 52px);
  font-weight: 500;
  line-height: 1.05;
  letter-spacing: -0.03em;
  text-wrap: balance;
  overflow-wrap: anywhere;
}

.head__lead {
  color: var(--ink-3);
}

.head__site {
  color: var(--accent);
}

.controls {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-top: 4px;
}

.controls__site {
  display: flex;
  gap: 8px;
}

.controls__row {
  display: grid;
  grid-template-columns: 96px 1fr;
  align-items: start;
  border: 0;
  padding: 0;
  min-width: 0;
}

.controls__row legend {
  float: left;
  padding: 5px 0 0;
  font-size: 13px;
  color: var(--ink-3);
}

.controls__pills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.empty {
  margin-top: 48px;
  color: var(--ink-3);
}

@media (max-width: 56rem) {
  .head {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 30rem) {
  .controls__site {
    flex-direction: column;
  }

  .controls__site .btn-ghost {
    align-self: flex-start;
  }

  .controls__row {
    grid-template-columns: 1fr;
    row-gap: 8px;
  }

  .controls__row legend {
    float: none;
    padding: 0;
  }
}
</style>
