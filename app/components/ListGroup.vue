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
  color: rgba(0, 0, 0, 0.75);
  background: #fafafa;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
}
.tag--orange {
  color: #d46b08;
  background: #fff7e6;
  border-color: #ffd591;
}
.tag--purple {
  color: #531dab;
  background: #f9f0ff;
  border-color: #d3adf7;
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
.content code {
  font-size: 0.9em;
  padding: 0.1em 0.3em;
  background: #f5f5f5;
  border-radius: 3px;
}
</style>
