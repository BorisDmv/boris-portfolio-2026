<script setup lang="ts">
import { EDUCATION, LANGUAGES } from '~/data/portfolio'
</script>

<template>
  <section id="education" aria-labelledby="education-heading">
    <div v-reveal class="section-head">
      <div>
        <span class="section-eyebrow">Academic Background &amp; Languages</span>
        <h2 id="education-heading" class="section-title">Education &amp; Languages</h2>
      </div>
    </div>

    <div class="edu-grid">
      <article v-for="item in EDUCATION" :key="item.title" v-reveal class="card">
        <div class="edu-period">{{ item.period }}</div>
        <h3 class="edu-title">{{ item.title }}</h3>
        <p class="edu-org">{{ item.organization }}</p>
      </article>

      <article v-reveal class="card">
        <div class="edu-period">LANGUAGES</div>
        <div v-for="lang in LANGUAGES" :key="lang.name" class="lang-row">
          <strong>{{ lang.name }}</strong>
          <span class="lang-level">{{ lang.level }}</span>
        </div>
      </article>
    </div>
  </section>
</template>
