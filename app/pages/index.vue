<script setup lang="ts">
import { portfolioContent } from '~/content/portfolio'

useSeoMeta({
  title: 'Home | Matthew Skea',
  description: 'Matthew Skea is a software engineer based in Copenhagen.',
})
useReveal()
</script>

<template>
  <div class="page page--home">
    <section class="home-hero" aria-labelledby="home-title">
      <div class="home-hero__copy" data-reveal>
        <p class="eyebrow">Software engineer · Copenhagen</p>
        <h1 id="home-title">Hi, I’m Matthew Skea.</h1>
        <p class="home-hero__intro">{{ portfolioContent.introduction }}</p>
        <div class="cluster">
          <NuxtLink class="ds-button ds-button--primary" to="/about">More about me</NuxtLink>
          <NuxtLink class="ds-button ds-button--secondary" to="/contact">Let’s connect</NuxtLink>
        </div>
      </div>
      <NetworkIllustration data-reveal />
    </section>

    <section class="home-section" aria-labelledby="strengths-title">
      <div class="section-heading" data-reveal>
        <p class="eyebrow">How I think about the work</p>
        <h2 id="strengths-title">Useful software starts with good questions.</h2>
      </div>
      <div class="strengths-grid">
        <article
          v-for="(strength, index) in portfolioContent.strengths"
          :key="strength.title"
          class="strength"
          data-reveal
        >
          <span class="strength__number">0{{ index + 1 }}</span>
          <h3>{{ strength.title }}</h3>
          <p>{{ strength.detail }}</p>
        </article>
      </div>
    </section>

    <section class="home-section home-section--skills" aria-labelledby="skills-title" data-reveal>
      <div class="section-heading">
        <p class="eyebrow">A broad toolkit</p>
        <h2 id="skills-title">Things I work with.</h2>
      </div>
      <div class="skills-strip">
        <span v-for="skill in portfolioContent.skills.frontend" :key="skill" class="skill-pill">{{
          skill
        }}</span>
      </div>
      <NuxtLink class="text-link" to="/about"
        >See the full picture <span aria-hidden="true">↗</span></NuxtLink
      >
    </section>
  </div>
</template>
