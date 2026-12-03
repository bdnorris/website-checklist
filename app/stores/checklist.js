import { defineStore } from 'pinia'
import { checklistItems } from '~/data/checklist-items'
import { projectTags } from '~/config/checklist'

const defaultProjectTags = () => projectTags.map(t => t.value)

// User state saved to localStorage by app/plugins/persist.client.js.
export const PERSISTED_KEYS = ['siteName', 'checked', 'projectTags', 'phaseFilter']

export const useChecklistStore = defineStore('checklist', {
  state: () => ({
    siteName: '',
    checked: [],
    projectTags: defaultProjectTags(),
    phaseFilter: 'all',
    // True once saved progress has been restored on the client. Not persisted.
    hydrated: false,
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
    completedCount (state) {
      return this.applicableItems.filter(item => state.checked.includes(item.id)).length
    },
    // Progress across every item that applies to this project (all phases).
    percentage () {
      const total = this.applicableItems.length
      return total ? (this.completedCount / total) * 100 : 0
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
      const { hydrated } = this
      this.$reset()
      this.hydrated = hydrated
    },
  },
})
