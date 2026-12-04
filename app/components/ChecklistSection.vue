<template>
  <section v-if="items.length" class="section" :aria-labelledby="`section-${section.key}`">
    <div class="section__head">
      <h2 :id="`section-${section.key}`" class="section__title" tabindex="-1">
        {{ section.label }}
      </h2>
      <p class="section__count num" :class="{ 'is-complete': done === items.length }">
        {{ done }} of {{ items.length }} done
      </p>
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

.section__count {
  font-size: 14px;
  color: var(--ink-3);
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
}
</style>
