<template>
  <div class="bar">
    <div class="bar__inner">
      <span class="bar__site">{{ store.siteName || 'Your site' }}</span>

      <label class="bar__jump">
        <span class="visually-hidden">Jump to section</span>
        <select :value="current" @change="jump($event.target.value)">
          <option v-for="s in sectionsWithCounts" :key="s.key" :value="s.key">
            {{ s.label }} · {{ s.done }}/{{ s.total }}
          </option>
        </select>
      </label>

      <span class="bar__count num" aria-hidden="true">
        <strong>{{ store.completedCount }}</strong> / {{ store.applicableItems.length }}
        <span v-if="store.phaseFilter !== 'all'" class="bar__scope">all phases</span>
      </span>
    </div>
    <!-- Full-width line along the bar's bottom edge: the page's one progress statement. -->
    <progress
      class="bar__line"
      :value="store.completedCount"
      :max="store.applicableItems.length || 1"
      aria-label="Checklist progress"
      :aria-valuetext="summary"
    />
    <!-- Announces changes the user makes; silent while saved progress loads. -->
    <p class="visually-hidden" aria-live="polite">
      {{ announcement }}
    </p>
  </div>
</template>

<script setup>
import { sections } from '~/config/checklist'

const store = useChecklistStore()

const sectionsWithCounts = computed(() => sections
  .map((s) => {
    const items = store.itemsBySection(s.key)
    return { ...s, total: items.length, done: items.filter(i => store.isChecked(i.id)).length }
  })
  .filter(s => s.total > 0))

const summary = computed(() => {
  const total = store.applicableItems.length
  const pct = total ? Math.round((store.completedCount / total) * 100) : 0
  return `${store.completedCount} of ${total} items done, ${pct}%`
})

const announcement = ref('')
watch(summary, (value) => {
  if (store.hydrated) { announcement.value = value }
})

// Keep the jump menu showing the section currently under the bar.
const current = ref(sectionsWithCounts.value[0]?.key)
function updateCurrent () {
  const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
  let active = sectionsWithCounts.value[0]?.key
  for (const s of sectionsWithCounts.value) {
    const el = document.getElementById(`section-${s.key}`)
    if (el && el.getBoundingClientRect().top <= offset + 1) { active = s.key }
  }
  current.value = active
}

let frame = 0
// While a jump is scrolling, hold the menu on the target instead of every section passed.
let jumping = false
let jumpTimer = 0
function endJump () {
  jumping = false
  clearTimeout(jumpTimer)
  updateCurrent()
}

function onScroll () {
  if (jumping) { return }
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(updateCurrent)
}

function jump (key) {
  const heading = document.getElementById(`section-${key}`)
  if (!heading) { return }
  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  current.value = key
  jumping = smooth
  if (smooth) {
    window.addEventListener('scrollend', endJump, { once: true })
    jumpTimer = setTimeout(endJump, 1500) // fallback where scrollend is unsupported
  }
  heading.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' })
  heading.focus({ preventScroll: true })
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  updateCurrent()
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
watch(sectionsWithCounts, () => nextTick(updateCurrent))
</script>

<style>
.bar {
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--surface-1);
  border-bottom: 1px solid var(--line);
}

.bar__inner {
  display: flex;
  align-items: center;
  gap: 20px;
  max-width: 1440px;
  height: var(--bar-h);
  margin: 0 auto;
  padding: 0 var(--gutter);
}

.bar__site {
  flex: 0 1 auto;
  color: var(--accent);
  min-width: 0;
  max-width: 22ch;
  overflow: hidden;
  font-weight: 500;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.bar__jump select {
  min-height: 32px;
  max-width: 280px;
  padding: 0 28px 0 10px;
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  color: var(--ink);
  background: var(--surface-1) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' fill='none'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%23111827' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat right 10px center;
  border: 1px solid var(--line-control);
  border-radius: var(--radius-control);
  appearance: none;
  cursor: pointer;
}

.bar__jump {
  flex: 0 1 280px;
  min-width: 0;
}

.bar__jump select {
  width: 100%;
}

.bar__line {
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  display: block;
  width: 100%;
  height: 2px;
  appearance: none;
  border: 0;
  background: var(--done-track);
}
.bar__line::-webkit-progress-bar { background: var(--done-track); }
.bar__line::-webkit-progress-value { background: var(--done); }
.bar__line::-moz-progress-bar { background: var(--done); }

@media (prefers-reduced-motion: no-preference) {
  .bar__line::-webkit-progress-value { transition: width 0.3s ease-out; }
}

.bar__count {
  flex: none;
  margin-left: auto;
  font-size: 15px;
  color: var(--ink-3);
}

.bar__count strong {
  font-size: 17px;
  font-weight: 500;
  color: var(--ink);
}

.bar__scope {
  margin-left: 6px;
  font-size: 12px;
}

@media (max-width: 40rem) {
  .bar__inner { gap: 10px; }
  .bar__site { max-width: 30%; }
  .bar__jump { flex: 1 1 auto; }

}
</style>
