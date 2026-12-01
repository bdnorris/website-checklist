<template>
  <a-checkbox
    :checked="checked"
    :data-id="id"
    @change="onChange"
  >
    <slot />
  </a-checkbox>
</template>
<script>
export default {
  props: {
    id: {
      type: String,
      required: true
    },
    checked: {
      type: Boolean,
      default: false
    }
  },
  methods: {
    onChange (e) {
      this.$store.dispatch('check', { id: this.id, checked: e.target.checked })
    },
  },
}
</script>

<style>

.ant-checkbox-wrapper {
  margin-bottom: 1em;
}

.ant-checkbox-wrapper + span,
.ant-checkbox + span {
  font-size: 22px;
  line-height: 1;
}

.ant-checkbox {
  top: -0.25em;
}

</style>
