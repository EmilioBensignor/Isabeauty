// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/image',
    '@nuxt/icon',
    '@nuxt/fonts',
    '@nuxtjs/seo'
  ],

  css: ['~/assets/css/main.css'],

  fonts: {
    families: [
      { name: 'Cormorant Garamond', weights: [400, 500, 600, 700], styles: ['normal', 'italic'] },
      { name: 'DM Sans', weights: [300, 400, 500] }
    ]
  },

  site: {
    name: 'Isa Beauty',
    description: 'Cosméticos de autor para la mujer moderna.',
    url: 'https://isabeauty.com.ar'
  }
})
