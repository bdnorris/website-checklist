// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt({
  rules: {
    'no-console': 'off',
    // Checklist info is trusted, static HTML from app/data/checklist-items.js.
    'vue/no-v-html': 'off',
  },
})
