<template>
  <div class="progress-wrapper">
    <progress
      :value="percent"
      max="100"
      aria-label="Checklist progress"
      :class="{ 'is-complete': percent === 100 }"
    />
    <span class="progress-label">{{ percent }}%</span>
  </div>
</template>

<script setup>
const store = useChecklistStore()
const percent = computed(() => Math.round(store.percentage))
</script>

<style>
.progress-wrapper {
  display: flex;
  align-items: center;
  gap: 0.75em;
  margin: 2em 0;
}

.progress-wrapper progress {
  flex: 1;
  height: 8px;
  appearance: none;
  border: 0;
  border-radius: 100px;
  background: #f5f5f5;
  overflow: hidden;
}
.progress-wrapper progress::-webkit-progress-bar {
  background: #f5f5f5;
  border-radius: 100px;
}
.progress-wrapper progress::-webkit-progress-value {
  background: var(--color-primary);
  border-radius: 100px;
  transition: width 0.3s ease;
}
.progress-wrapper progress::-moz-progress-bar {
  background: var(--color-primary);
  border-radius: 100px;
}
.progress-wrapper progress.is-complete::-webkit-progress-value {
  background: var(--color-success);
}
.progress-wrapper progress.is-complete::-moz-progress-bar {
  background: var(--color-success);
}

.progress-label {
  min-width: 3em;
  font-size: 14px;
  font-variant-numeric: tabular-nums;
  color: rgba(0, 0, 0, 0.65);
}
</style>
