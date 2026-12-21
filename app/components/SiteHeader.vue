<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'

const root = ref<HTMLElement>()
const isDark = ref(true)
const storageKey = 'matthew-portfolio-theme'

onMounted(() => {
  try {
    const savedTheme = window.localStorage.getItem(storageKey)
    if (savedTheme === 'light' || savedTheme === 'dark') isDark.value = savedTheme === 'dark'
  } catch {
    // Keep the default theme when browser storage is unavailable.
  }
})

watch(isDark, (dark) => {
  const theme = dark ? 'dark' : 'light'
  root.value?.closest<HTMLElement>('.ds-root')?.setAttribute('data-theme', theme)
  document.documentElement.dataset.portfolioTheme = theme
  try {
    window.localStorage.setItem(storageKey, theme)
  } catch {
    // Theme changes still work for this visit without persistence.
  }
})
</script>

<template>
  <header ref="root" class="site-header">
    <div class="site-header__inner ds-container">
      <NuxtLink class="site-header__brand" to="/" aria-label="Matthew Skea home">
        <span class="site-header__mark" aria-hidden="true">MS</span>
        <span>Matthew Skea</span>
      </NuxtLink>
      <div class="site-header__actions">
        <nav class="site-header__nav" aria-label="Main navigation">
          <NuxtLink to="/" aria-label="Home">Home</NuxtLink>
          <NuxtLink to="/about">About</NuxtLink>
          <NuxtLink to="/contact">Contact</NuxtLink>
        </nav>
        <label class="ds-switch site-header__theme">
          <input
            v-model="isDark"
            class="ds-switch__input"
            type="checkbox"
            role="switch"
            aria-label="Dark theme"
          />
          <span>{{ isDark ? 'Midnight' : 'Nordic' }}</span>
          <span class="visually-hidden"> theme</span>
        </label>
      </div>
    </div>
  </header>
</template>
