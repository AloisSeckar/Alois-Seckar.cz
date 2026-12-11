import { ARTICLE_DIGEST_HEADERS, LEGACY_DIGEST_HEADERS } from './shared/utils/articleTypes'

export default defineNuxtConfig({
  extends: [
    'nuxt-ignis',
  ],

  css: [
    '@/assets/as.css',
  ],

  vue: {
    compilerOptions: {
      isCustomElement: tag => tag.startsWith('dev-to'),
    },
  },

  runtimeConfig: {
    oauth: {
      github: {
        clientId: '',
        clientSecret: '',
      },
    },
    key: 0,
  },

  routeRules: {
    // caching data in Netlify CDN
    '/get-articles': {
      headers: ARTICLE_DIGEST_HEADERS,
    },
    '/nuxt-news': { headers: LEGACY_DIGEST_HEADERS },
    '/java-news': { headers: LEGACY_DIGEST_HEADERS },
    '/coda-digest': { headers: LEGACY_DIGEST_HEADERS },
  },

  vite: {
    optimizeDeps: {
      include: [
        '@tanstack/vue-table',
      ],
    },
  },

  eslint: {
    config: {
      stylistic: true,
    },
  },

  ignis: {
    config: {
      html: {
        title: 'Alois-Seckar.cz',
        lang: 'cs',
      },
    },
    preset: {
      ui: 'nuxt-ui',
      db: 'neon',
      forms: 'vueform',
    },
  },

  security: {
    headers: {
      contentSecurityPolicy: {
        // 'https:' required to display article og:meta thumbnails
        'img-src': ['\'self\'', 'data:', 'https:'],
      },
    },
  },
})
