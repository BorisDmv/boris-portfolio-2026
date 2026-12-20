<script setup lang="ts">
import { ARCHITECTURE_CARDS } from '~/data/portfolio'
</script>

<template>
  <section id="architecture" aria-labelledby="arch-heading">
    <div v-reveal="'after-hero'" class="section-head">
      <div>
        <span class="section-eyebrow">A closer look</span>
        <h2 id="arch-heading" class="section-title">Architecture &amp; infrastructure</h2>
      </div>
      <p class="section-desc">
        The technologies and practices I use across applications, infrastructure, security, and development workflows.
      </p>
    </div>

    <div v-reveal="'after-hero'" class="arch-grid">
      <article v-for="item in ARCHITECTURE_CARDS" :key="item.title" class="card arch-card">
        <div>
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
