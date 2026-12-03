<template>
  <label class="checklist-checkbox" :data-id="id">
    <input
      type="checkbox"
      :checked="store.isChecked(id)"
      @change="store.setChecked(id, $event.target.checked)"
    >
    <span><slot /></span>
  </label>
</template>

<script setup>
defineProps({
  id: {
    type: String,
    required: true,
  },
})

const store = useChecklistStore()
</script>

<style>
.checklist-checkbox {
  display: inline-flex;
  align-items: flex-start;
  gap: 0.6em;
  margin-bottom: 1em;
  cursor: pointer;
  font-size: clamp(18px, 1rem + 0.6vw, 22px);
  line-height: 1.25;
}

.checklist-checkbox input {
  flex: none;
  width: 18px;
  height: 18px;
  margin-top: 5px;
  accent-color: var(--color-primary);
  cursor: pointer;
}
</style>
