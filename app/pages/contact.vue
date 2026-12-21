<script setup lang="ts">
useSeoMeta({
  title: 'Contact | Matthew Skea',
  description: 'Find Matthew Skea on LinkedIn and GitHub.',
})
useReveal()
</script>

<template>
  <div class="page page--contact">
    <section class="contact-hero" aria-labelledby="contact-title" data-reveal>
      <p class="eyebrow">Open to a conversation</p>
      <h1 id="contact-title">Let’s make something useful.</h1>
      <p class="contact-hero__lead">
        Whether you want to talk about software, design systems or the shape of a good engineering
        team, I’d be glad to hear from you.
      </p>
    </section>
    <nav class="contact-links" aria-label="Contact links">
      <a
        class="contact-link"
        href="https://www.linkedin.com/in/matthewskea"
        target="_blank"
        rel="noopener noreferrer"
        data-reveal
      >
        <span><small>Professional network</small><strong>LinkedIn</strong></span>
        <span class="visually-hidden"> (opens in a new tab)</span>
        <svg class="contact-link__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path
            d="M5.2 3.5A2.2 2.2 0 1 1 5.2 7.9a2.2 2.2 0 0 1 0-4.4ZM3.4 9.5h3.6v11H3.4v-11Zm5.8 0h3.4V11h.1c.5-.9 1.7-1.9 3.6-1.9 3.8 0 4.5 2.5 4.5 5.8v5.6h-3.6v-5c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7v5.1H9.2v-11Z"
          />
        </svg>
      </a>
      <a
        class="contact-link"
        href="https://github.com/mattsskea-bit"
        target="_blank"
        rel="noopener noreferrer"
        data-reveal
      >
        <span><small>Code and experiments</small><strong>GitHub</strong></span>
        <span class="visually-hidden"> (opens in a new tab)</span>
        <svg class="contact-link__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path
            d="M12 2.6a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 0 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.9.1-.6.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-4.9 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.3 9.3 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.8-2.4 4.6-4.6 4.9.4.3.7.9.7 1.8v2.6c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.6Z"
          />
        </svg>
      </a>
    </nav>
  </div>
</template>
