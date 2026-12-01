<template>
  <div v-if="items.length">
    <h2 class="subtitle">
      <slot />
    </h2>
    <ul>
      <li v-for="item in items" :key="item.id">
        <Checkbox
          :id="item.id"
          :checked="$store.getters.isChecked(item.id)"
        >
          {{ item.title }}
        </Checkbox>
        <div class="item-tags">
          <a-tag v-if="item.phase === 'launch'" color="orange">
            Launch day
          </a-tag>
          <a-tag v-else-if="item.phase === 'postlaunch'" color="purple">
            Post-launch
          </a-tag>
          <a-tag v-if="item.priority === 'recommended'">
            Recommended
          </a-tag>
        </div>
        <div class="content" v-html="item.info" />
      </li>
    </ul>
  </div>
</template>

<script>
import Checkbox from '~/components/Checkbox'

export default {
  components: {
    Checkbox,
  },
  props: {
    itemKey: {
      type: String,
      default: 'seo'
    },
  },
  computed: {
    items () {
      return this.$store.getters.itemsBySection(this.itemKey)
    },
  },
}
</script>

<style>
  .item-tags {
    margin: -0.5rem 0 0.75rem 2rem;
  }
  .item-tags:empty {
    display: none;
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
