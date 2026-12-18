// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@pinia/nuxt',
    '@nuxtjs/tailwindcss',
  ],

  components: [
    { path: '~/components', pathPrefix: false },
  ],

  typescript: {
    strict: true,
    typeCheck: false,
  },

  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:3001/api',
      firebaseApiKey: process.env.NUXT_PUBLIC_FIREBASE_API_KEY || '',
      firebaseAuthDomain: process.env.NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
      firebaseProjectId: process.env.NUXT_PUBLIC_FIREBASE_PROJECT_ID || '',
      firebaseStorageBucket: process.env.NUXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
      firebaseMessagingSenderId: process.env.NUXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
      firebaseAppId: process.env.NUXT_PUBLIC_FIREBASE_APP_ID || '',
    },
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'tr',
      },
      title: 'Performans Spor Giyim & Ayakkabı | UA Klon',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Eğitim amaçlı spor giyim, koşu ayakkabısı ve antrenman aksesuarları e-ticaret ön yüz klonu.',
        },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'Performans Spor Giyim & Ayakkabı | UA Klon' },
        {
          property: 'og:description',
          content: 'Nuxt 3/4, Vue 3, TypeScript, Pinia, Express ve Firebase ile geliştirilmiş spor e-ticaret klonu.',
        },
      ],
    },
  },

  // Render stratejisi: SSR (6+), SSG (4+), CSR (2+)
  routeRules: {
    // SSR — SEO ve sık değişen katalog sayfaları
    '/': { ssr: true },
    '/category/**': { ssr: true },
    '/product/**': { ssr: true },
    '/search': { ssr: true },
    '/collection/**': { ssr: true },
    '/outlet': { ssr: true },

    // SSG / Prerender — Nadiren değişen statik bilgilendirme sayfaları
    '/about': { prerender: true },
    '/faq': { prerender: true },
    '/contact': { prerender: true },
    '/privacy': { prerender: true },
    '/returns': { prerender: true },
    '/terms': { prerender: true },
    '/stores': { prerender: true },

    // CSR — Kullanıcıya özel ve giriş gerektiren akışlar
    '/cart': { ssr: false },
    '/checkout': { ssr: false },
    '/order-confirmation/**': { ssr: false },
    '/login': { ssr: false },
    '/register': { ssr: false },
    '/forgot-password': { ssr: false },
    '/account/**': { ssr: false },
  },
})
