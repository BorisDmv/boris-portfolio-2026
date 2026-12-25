<script setup lang="ts">
import { ARCHITECTURE_CARDS } from '~/data/portfolio'

function moveGlow(event: PointerEvent) {
  const card = event.currentTarget
  if (!(card instanceof HTMLElement) || event.pointerType === 'touch') return
  const { left, top } = card.getBoundingClientRect()
  card.style.setProperty('--glow-x', `${event.clientX - left}px`)
  card.style.setProperty('--glow-y', `${event.clientY - top}px`)
}
</script>

<template>
  <section id="architecture" aria-labelledby="arch-heading">
    <div v-reveal="'after-hero'" class="section-head">
      <div>
        <span class="section-eyebrow">A closer look</span>
        <h2 id="arch-heading" class="section-title">Architecture &amp; infrastructure</h2>
      </div>
      <p class="section-desc">
        A snapshot of the tools I use most, alongside practices I bring to different projects.
      </p>
    </div>

    <div v-reveal="'after-hero'" class="arch-grid">
      <article v-for="item in ARCHITECTURE_CARDS" :key="item.title" class="card arch-card" @pointermove="moveGlow">
        <div>
          <svg class="arch-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"
            stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path :d="item.iconPath" />
          </svg>
          <h3 class="arch-card-title">{{ item.title }}</h3>
          <p class="arch-card-description">{{ item.description }}</p>
        </div>
        <div class="tag-row">
          <span v-for="tag in item.tags" :key="tag" class="tag">{{ tag }}</span>
        </div>
      </article>
    </div>
  </section>
</template>
