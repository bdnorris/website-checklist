<template>
  <div class="progress-bar">
    <div class="progress-wrapper">
      <progress
        :value="percent"
        max="100"
        aria-label="Checklist progress"
        :aria-valuetext="summary"
        :class="{ 'is-complete': percent === 100 }"
      />
      <span class="progress-label" aria-hidden="true">{{ percent }}%</span>
    </div>
    <!-- Announces changes the user makes; stays silent while saved progress loads. -->
    <p class="visually-hidden" aria-live="polite">
      {{ announcement }}
    </p>
  </div>
</template>

<script setup>
const store = useChecklistStore()
const percent = computed(() => Math.round(store.percentage))
const summary = computed(() =>
  `${store.completedCount} of ${store.applicableItems.length} items done, ${percent.value}%`
)

const announcement = ref('')
watch(summary, (value) => {
  if (store.hydrated) {
    announcement.value = value
  }
})
</script>

<style>
.progress-bar {
  position: sticky;
  top: 0;
  z-index: 10;
  margin: 1.25em 0 2em;
  padding: 0.75em 0;
  background-color: var(--color-surface);
  box-shadow: 0 1px 0 var(--color-border-subtle);
}

.progress-wrapper {
  display: flex;
  align-items: center;
  gap: 0.75em;
}

.progress-wrapper progress {
  flex: 1;
  height: 8px;
  appearance: none;
  border: 0;
  border-radius: 100px;
  background: var(--color-surface-muted);
  overflow: hidden;
}
.progress-wrapper progress::-webkit-progress-bar {
  background: var(--color-surface-muted);
  border-radius: 100px;
}
.progress-wrapper progress::-webkit-progress-value {
  background: var(--color-primary);
  border-radius: 100px;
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

@media (prefers-reduced-motion: no-preference) {
  .progress-wrapper progress::-webkit-progress-value {
    transition: width 0.3s ease-out;
  }
}

.progress-label {
  min-width: 3em;
  font-size: 14px;
  font-variant-numeric: tabular-nums;
  color: var(--color-text);
}
</style>
