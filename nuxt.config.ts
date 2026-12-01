// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-11-30',

  // Progress lives only in localStorage, so there's nothing to render on the
  // server. Client-only rendering avoids hydration mismatches; `nuxt generate`
  // outputs a static site.
  ssr: false,

  modules: [
    '@pinia/nuxt',
    'pinia-plugin-persistedstate/nuxt',
    '@nuxt/eslint',
  ],

  // The Nuxt module defaults to cookies; keep progress in localStorage like
  // the old vuex-persist setup (also keeps it out of request headers).
  piniaPluginPersistedstate: {
    storage: 'localStorage',
  },

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      title: 'Website Launch Checklist',
      htmlAttrs: { lang: 'en' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Checklist for launching your website' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      ],
    },
  },

  devtools: { enabled: true },
})
