import { defineStore } from 'pinia'
import { checklistItems } from '~/data/checklist-items'
import { projectTags } from '~/config/checklist'

const defaultProjectTags = () => projectTags.map(t => t.value)

export const useChecklistStore = defineStore('checklist', {
  state: () => ({
    siteName: '',
    checked: [],
    projectTags: defaultProjectTags(),
    phaseFilter: 'all',
  }),

  getters: {
    // Items that apply to this project, based on the selected project tags.
    applicableItems: state =>
      checklistItems.filter(item => item.appliesTo.some(tag => tag === 'all' || state.projectTags.includes(tag))),
    // Applicable items, further narrowed by the phase filter.
    visibleItems (state) {
      return this.applicableItems.filter(item => state.phaseFilter === 'all' || item.phase === state.phaseFilter)
    },
    itemsBySection () {
      return section => this.visibleItems.filter(item => item.section === section)
    },
    isChecked: state => id => state.checked.includes(id),
    // Progress across every item that applies to this project (all phases).
    percentage (state) {
      const items = this.applicableItems
      if (!items.length) { return 0 }
      return (items.filter(item => state.checked.includes(item.id)).length / items.length) * 100
    },
  },

  actions: {
    setChecked (id, checked) {
      const has = this.checked.includes(id)
      if (checked && !has) {
        this.checked.push(id)
      } else if (!checked && has) {
        this.checked = this.checked.filter(c => c !== id)
      }
    },
    reset () {
      this.$reset()
    },
  },

  // Same localStorage key and shape the Vuex version used (vuex-persist with
  // key 'website-checklist-v2'), so existing saved progress carries over.
  persist: {
    key: 'website-checklist-v2',
    pick: ['siteName', 'checked', 'projectTags', 'phaseFilter'],
  },
})
