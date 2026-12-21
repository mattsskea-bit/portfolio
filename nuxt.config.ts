export default defineNuxtConfig({
  compatibilityDate: '2026-12-21',
  devtools: { enabled: false },
  modules: ['@nuxt/eslint'],
  css: ['@mss-dk/nordic-ui/styles.css', '~/assets/scss/main.scss'],
  typescript: { strict: true },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Matthew Skea | Software Engineer',
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
      script: [
        {
          innerHTML:
            "try { var t = localStorage.getItem('matthew-portfolio-theme'); if (t === 'light' || t === 'dark') document.documentElement.dataset.portfolioTheme = t } catch (_) {}",
        },
      ],
      meta: [{ name: 'description', content: 'Matthew Skea — software engineering portfolio.' }],
    },
  },
  nitro: { prerender: { routes: ['/', '/about', '/contact'], crawlLinks: true } },
})
