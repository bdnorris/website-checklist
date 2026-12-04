// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-11-30',

  // `nuxt generate` prerenders the checklist content to static HTML, so it
  // shows before JavaScript runs. Saved progress (localStorage) is applied
  // after hydration by app/plugins/persist.client.js.
  modules: [
    '@pinia/nuxt',
    '@nuxt/eslint',
  ],

  // Geist is self-hosted (no request to a font CDN).
  css: ['@fontsource-variable/geist/wght.css', '~/assets/css/main.css'],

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
