<template>
  <li class="pair" :class="{ 'is-done': checked }">
    <div class="claim">
      <input
        :id="`item-${item.id}`"
        type="checkbox"
        class="claim__box"
        :checked="checked"
        :aria-describedby="`proof-${item.id}`"
        @change="store.setChecked(item.id, $event.target.checked)"
      >
      <div>
        <label :for="`item-${item.id}`" class="claim__title">{{ item.title }}</label>
        <p v-if="item.phase !== 'prelaunch' || item.priority === 'recommended'" class="claim__meta">
          <span v-if="item.phase === 'launch'" class="claim__launch">Launch day</span>
          <span v-else-if="item.phase === 'postlaunch'">Post-launch</span>
          <span v-if="item.priority === 'recommended'">Recommended</span>
        </p>
      </div>
    </div>
    <!-- Trusted, static content from app/data/checklist-items.js -->
    <div :id="`proof-${item.id}`" class="proof" v-html="proofHtml" />
  </li>
</template>

<script setup>
const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
})

const store = useChecklistStore()
const checked = computed(() => store.isChecked(props.item.id))

// Lists made only of links are source lists: tag them so they run inline.
// Lists with their own text (steps, header names) keep their vertical layout.
const LINK_ONLY_ITEM = /^<li>\s*<a [^>]*>[^<]*<\/a>\s*<\/li>$/
const proofHtml = computed(() => props.item.info.replace(/<ul>([\s\S]*?)<\/ul>/g, (list, inner) => {
  const items = inner.match(/<li>[\s\S]*?<\/li>/g) || []
  return items.length && items.every(li => LINK_ONLY_ITEM.test(li.trim())) ? `<ul class="sources">${inner}</ul>` : list
}))
</script>

<style>
.pair {
  display: grid;
  grid-template-columns: 5fr 7fr;
  column-gap: 48px;
  padding: 22px 0;
  border-top: 1px solid var(--line);
}

.claim {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.claim__box:hover:not(:checked) {
  border-color: var(--accent);
}

.claim__box {
  flex: none;
  width: 18px;
  height: 18px;
  margin: 3px 0 0;
  appearance: none;
  background: var(--surface-1);
  border: 1.5px solid var(--line-control);
  border-radius: 4px;
  cursor: pointer;
  display: grid;
  place-content: center;
}

.claim__box::after {
  content: "";
  width: 5px;
  height: 10px;
  margin-top: -2px;
  border: solid #fff;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg) scale(0);
}

.claim__box:checked {
  background: var(--done);
  border-color: var(--done);
}

.claim__box:checked::after {
  transform: rotate(45deg) scale(1);
}

@media (prefers-reduced-motion: no-preference) {
  .claim__box { transition: background-color 0.15s ease-out, border-color 0.15s ease-out; }
  .claim__box::after { transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1); }
}

.claim__title {
  display: block;
  font-size: 17px;
  font-weight: 500;
  line-height: 1.4;
  cursor: pointer;
  text-wrap: pretty;
}

.is-done .claim__title {
  color: var(--ink-3);
}

.claim__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 10px;
  margin-top: 6px;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.6;
  color: var(--ink-3);
}

/* Launch day is the one tag that earns a chip: time-critical, and the only warm colour. */
.claim__launch {
  padding: 0 8px;
  color: var(--launch);
  background: var(--launch-wash);
  border-radius: var(--radius-pill);
}

/* Proof: the explanation and its sources. */
.proof {
  max-width: 68ch;
  color: var(--ink-2);
}

.proof > * + * {
  margin-top: 10px;
}

/* Sources run inline, so a pair's height follows its explanation, not its link count. */
.proof ul {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-left: 1.1em;
  list-style: disc;
}

.proof ul.sources {
  flex-direction: row;
  flex-wrap: wrap;
  gap: 2px 0;
  padding-left: 0;
  list-style: none;
}

.proof ul.sources li:not(:last-child)::after {
  content: "·";
  margin: 0 10px;
  color: var(--ink-3);
}

.proof a {
  color: var(--ink);
  text-decoration: underline;
  text-decoration-color: var(--accent-soft);
  text-decoration-thickness: 1px;
  text-underline-offset: 0.22em;
}

.proof a:hover {
  color: var(--accent);
  text-decoration-color: var(--accent);
}

.proof code {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.88em;
  padding: 0.1em 0.35em;
  background: var(--surface-2);
  border-radius: 4px;
}

.proof strong {
  font-weight: 500;
  color: var(--ink);
}

@media (max-width: 56rem) {
  .pair {
    grid-template-columns: 1fr;
    row-gap: 10px;
  }

  .proof {
    padding-left: 32px;
  }
}
</style>
