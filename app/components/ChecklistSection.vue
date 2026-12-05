<template>
  <section v-if="items.length" class="section" :aria-labelledby="`section-${section.key}`">
    <div class="section__head">
      <h2 :id="`section-${section.key}`" class="section__title" tabindex="-1">
        {{ section.label }}
      </h2>
      <div class="section__progress">
        <p class="section__count num" :class="{ 'is-complete': done === items.length }">
          {{ done }} of {{ items.length }} done
        </p>
        <span class="section__meter" aria-hidden="true">
          <span :style="{ transform: `scaleX(${items.length ? done / items.length : 0})` }" />
        </span>
      </div>
    </div>
    <ul>
      <ChecklistItem v-for="item in items" :key="item.id" :item="item" />
    </ul>
  </section>
</template>

<script setup>
const props = defineProps({
  section: {
    type: Object,
    required: true,
  },
})

const store = useChecklistStore()
const items = computed(() => store.itemsBySection(props.section.key))
const done = computed(() => items.value.filter(i => store.isChecked(i.id)).length)
</script>

<style>
.section {
  margin-top: clamp(40px, 6vw, 72px);
}

.section__head {
  display: grid;
  grid-template-columns: 5fr 7fr;
  column-gap: 48px;
  align-items: baseline;
  padding-bottom: 14px;
}

.section__title {
  font-size: 22px;
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: -0.01em;
}

/* Focus lands here after a section jump so keyboard and screen-reader users
   continue from the right place; a heading isn't a control, so no ring. */
.section__title:focus,
.section__title:focus-visible {
  outline: none;
}

.section__progress {
  display: flex;
  align-items: center;
  gap: 14px;
}

.section__count {
  flex: none;
  font-size: 13px;
  color: var(--ink-3);
}

/* Per-section progress: green only for the share that is done. */
.section__meter {
  flex: 0 1 160px;
  height: 4px;
  overflow: hidden;
  background: var(--line);
  border-radius: var(--radius-pill);
}

.section__meter span {
  display: block;
  height: 100%;
  background: var(--done);
  transform-origin: left;
}

@media (prefers-reduced-motion: no-preference) {
  .section__meter span { transition: transform 0.3s ease-out; }
}

.section__count.is-complete {
  color: var(--done);
  font-weight: 500;
}

@media (max-width: 56rem) {
  .section__head {
    grid-template-columns: 1fr auto;
    column-gap: 16px;
  }

  /* On narrow screens the meter becomes a full-width line under the head. */
  .section__progress {
    display: contents;
  }

  .section__meter {
    grid-column: 1 / -1;
    height: 3px;
    margin-top: 12px;
  }

  /* The meter is the rule under the head here, so the first pair drops its hairline. */
  .section__head {
    padding-bottom: 0;
  }

  .section__head + ul > .pair:first-child {
    border-top: 0;
  }
}
</style>
