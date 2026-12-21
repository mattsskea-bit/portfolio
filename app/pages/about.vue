<script setup lang="ts">
import { portfolioContent } from '~/content/portfolio'

useSeoMeta({
  title: 'About | Matthew Skea',
  description: 'Matthew Skea’s experience, education and engineering toolkit.',
})
useReveal()
</script>

<template>
  <div class="page page--about">
    <header class="page-intro" data-reveal>
      <p class="eyebrow">A little context</p>
      <h1>About me</h1>
      <p class="page-intro__lead">
        I’m a software engineer who likes the space where thoughtful product decisions meet
        well-made interfaces.
      </p>
    </header>

    <section class="about-layout" aria-labelledby="journey-title">
      <div>
        <p class="eyebrow">The journey so far</p>
        <h2 id="journey-title">Experience & education</h2>
      </div>
      <ol class="timeline">
        <li
          v-for="entry in portfolioContent.timeline"
          :key="`${entry.period}-${entry.role}`"
          class="timeline__item"
          data-reveal
        >
          <time>{{ entry.period }}</time>
          <div>
            <h3>{{ entry.role }}</h3>
            <p class="timeline__organisation">{{ entry.organisation }}</p>
            <p>{{ entry.detail }}</p>
          </div>
        </li>
      </ol>
    </section>

    <section class="about-section" aria-labelledby="toolkit-title">
      <div class="section-heading" data-reveal>
        <p class="eyebrow">The toolkit</p>
        <h2 id="toolkit-title">Skills, kept discoverable.</h2>
      </div>
      <div class="skill-groups">
        <section
          v-for="(skills, category) in portfolioContent.skills"
          :key="category"
          class="skill-group"
          data-reveal
        >
          <h3>{{ category === 'learning' ? 'AI-assisted engineering' : category }}</h3>
          <ul>
            <li v-for="skill in skills" :key="skill">{{ skill }}</li>
          </ul>
        </section>
      </div>
    </section>

    <section class="about-note" aria-labelledby="works-title" data-reveal>
      <p class="eyebrow">How I work</p>
      <h2 id="works-title">Curious, collaborative and close to the details.</h2>
      <p>
        I like to understand the problem before reaching for a solution, share context early and
        leave systems easier to work with than I found them. Local model and security experiments
        are personal learning, alongside my professional engineering practice.
      </p>
    </section>
  </div>
</template>
