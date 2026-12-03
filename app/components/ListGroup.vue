<template>
  <div v-if="items.length">
    <h2 class="subtitle">
      <slot />
    </h2>
    <ul>
      <li v-for="item in items" :key="item.id">
        <ChecklistCheckbox :id="item.id">
          {{ item.title }}
        </ChecklistCheckbox>
        <div class="item-tags">
          <span v-if="item.phase === 'launch'" class="tag tag--orange">Launch day</span>
          <span v-else-if="item.phase === 'postlaunch'" class="tag tag--purple">Post-launch</span>
          <span v-if="item.priority === 'recommended'" class="tag">Recommended</span>
        </div>
        <!-- Trusted, static content from app/data/checklist-items.js -->
        <div class="content" v-html="item.info" />
      </li>
    </ul>
  </div>
</template>

<script setup>
const props = defineProps({
  section: {
    type: String,
    required: true,
  },
})

const store = useChecklistStore()
const items = computed(() => store.itemsBySection(props.section))
</script>

<style>
.item-tags {
  margin: -0.5rem 0 0.75rem 2rem;
}
.item-tags:empty {
  display: none;
}
.tag {
  display: inline-block;
  margin-right: 0.5em;
  padding: 0 0.5em;
  font-size: 12px;
  line-height: 20px;
  color: var(--color-text-strong);
  background: var(--color-surface-tag);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
}
.tag--orange {
  color: var(--tag-launch-text);
  background: var(--tag-launch-bg);
  border-color: var(--tag-launch-border);
}
.tag--purple {
  color: var(--tag-postlaunch-text);
  background: var(--tag-postlaunch-bg);
  border-color: var(--tag-postlaunch-border);
}
.content {
  max-width: 75ch;
}
.content > p,
.content > a {
  margin-bottom: 1rem;
  margin-left: 0.5rem;
}
.content > ul {
  margin-left: 2rem;
  margin-bottom: 2em;
}
/* Links in running text are underlined so they don't rely on color alone (WCAG 1.4.1). */
.content a {
  text-decoration: underline;
  text-decoration-thickness: from-font;
  text-underline-offset: 0.18em;
}
.content a:hover {
  text-decoration-thickness: 2px;
}
.content code {
  font-size: 0.9em;
  padding: 0.1em 0.3em;
  background: var(--color-surface-muted);
  border-radius: 3px;
}
</style>
