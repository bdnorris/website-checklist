import VuexPersistence from 'vuex-persist'

export default ({ store }) => {
  window.onNuxtReady(() => {
    new VuexPersistence({
      // New key so progress saved by the old version (which stored the whole
      // checklist, including the old items) doesn't overwrite the new list.
      key: 'website-checklist-v2',
      // Only persist user state. The checklist items always come from the store file.
      reducer: state => ({
        siteName: state.siteName,
        checked: state.checked,
        projectTags: state.projectTags,
        phaseFilter: state.phaseFilter,
      })
    }).plugin(store)
  })
}
