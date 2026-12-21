<script setup lang="ts">
useHead({ htmlAttrs: { lang: 'en' } })
</script>

<template>
  <div class="ds-root portfolio" data-theme="dark">
    <a class="ds-skip" href="#main">Skip to content</a>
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
