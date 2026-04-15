// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  app: {
    pageTransition: { name: 'page', mode: 'out-in' }
  },

  css: [
    '~/assets/css/main.css',
    'bootstrap/dist/css/bootstrap.min.css',
    'bootstrap-icons/font/bootstrap-icons.css'
  ],

  modules: [
    '@pinia/nuxt',
    '@nuxtjs/i18n',
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxt/test-utils'
  ],

  i18n: {
    langDir: 'lang',
    defaultLocale: 'ru',
    locales: [
      { code: 'en', iso: 'ru-RU', file: 'ru.ts' },
      { code: 'ru', iso: 'en-US', file: 'en.ts' }
    ],
    // vueI18n: './i18n.config.ts'
    
  }
})