import { PERSISTED_KEYS } from '~/stores/checklist'

// Same key and shape as the old vuex-persist setup, so existing progress carries over.
const STORAGE_KEY = 'website-checklist-v2'

const isValid = {
  siteName: v => typeof v === 'string',
  checked: v => Array.isArray(v) && v.every(id => typeof id === 'string'),
  projectTags: v => Array.isArray(v) && v.every(t => typeof t === 'string'),
  phaseFilter: v => typeof v === 'string',
}

function readSaved () {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const data = raw ? JSON.parse(raw) : null
    if (!data || typeof data !== 'object') { return {} }
    return Object.fromEntries(PERSISTED_KEYS.filter(k => k in data && isValid[k](data[k])).map(k => [k, data[k]]))
  } catch {
    // Storage blocked (privacy settings) or corrupt JSON: start fresh rather than crash.
    return {}
  }
}

function write (store) {
  try {
    const data = Object.fromEntries(PERSISTED_KEYS.map(k => [k, store[k]]))
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch {
    // Storage full or blocked: the checklist keeps working for this session.
  }
}

// The page is prerendered with default state. Saved progress is applied only
// after hydration, so the server HTML and the first client render match.
export default defineNuxtPlugin((nuxtApp) => {
  const store = useChecklistStore(nuxtApp.$pinia)

  nuxtApp.hook('app:suspense:resolve', async () => {
    store.$patch(readSaved())
    await nextTick()
    store.hydrated = true
    store.$subscribe(() => write(store), { detached: true })
  })
})
