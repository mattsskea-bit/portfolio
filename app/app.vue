<script setup lang="ts">
const config = useRuntimeConfig()
const route = useRoute()
const pageMetadata = computed(() => {
  if (route.path === '/about') {
    return {
      title: 'About | Matthew Skea',
      description: 'Matthew Skea’s experience, education and engineering toolkit.',
    }
  }
  if (route.path === '/contact') {
    return {
      title: 'Contact | Matthew Skea',
      description: 'Find Matthew Skea on LinkedIn and GitHub.',
    }
  }
  return {
    title: 'Home | Matthew Skea',
    description: 'Matthew Skea is a software engineer based in Copenhagen.',
  }
})
useHead({
  htmlAttrs: { lang: 'en' },
  link: [{ rel: 'icon', type: 'image/svg+xml', href: `${config.app.baseURL}favicon.svg` }],
})
useSeoMeta({
  ogType: 'website',
  ogSiteName: 'Matthew Skea',
  ogLocale: 'en_GB',
  ogTitle: () => pageMetadata.value.title,
  ogDescription: () => pageMetadata.value.description,
})

let removePageFinishHook: (() => void) | undefined
onMounted(() => {
  removePageFinishHook = useNuxtApp().hook('page:finish', () => {
    document.getElementById('main')?.focus({ preventScroll: true })
  })
})
onUnmounted(() => removePageFinishHook?.())
</script>

<template>
  <div class="ds-root portfolio" data-theme="dark">
    <a class="ds-skip" href="#main">Skip to content</a>
    <NuxtRouteAnnouncer />
    <SiteHeader />
    <main id="main" class="portfolio__main ds-container" tabindex="-1">
      <NuxtPage />
    </main>
    <footer class="portfolio__footer">
      <div class="portfolio__footer-inner ds-container">
        <span>Matthew Skea</span>
        <span>Software Engineer · Copenhagen</span>
      </div>
    </footer>
  </div>
</template>
