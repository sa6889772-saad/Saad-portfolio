// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  css: ['@/assets/css/main.css','@mdi/font/css/materialdesignicons.min.css'],
  app: {
    head: {
      title: 'Muhammad Saad Afzal | Front-End Developer',
      meta: [
        { name: 'Saad Afzal', content: 'Front-End Developer | Vue.js & Nuxt.js Specialist' }
      ]
    }
  },
  devtools: { enabled: true }
})
