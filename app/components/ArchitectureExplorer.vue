<script setup lang="ts">
import { ARCH_TRACKS, type ArchTrackKey } from '~/data/portfolio'

const activeKey = ref<ArchTrackKey>('agents')

const activeTrack = computed(
  () => ARCH_TRACKS.find((track) => track.key === activeKey.value) ?? ARCH_TRACKS[0]!,
)
</script>

<template>
  <section id="architecture" aria-labelledby="arch-heading">
    <div v-reveal="'after-hero'" class="section-head">
      <div>
        <span class="section-eyebrow">A closer look</span>
        <h2 id="arch-heading" class="section-title">Architecture &amp; approach</h2>
      </div>
      <p class="section-desc">
        Explore examples of how I approach software architecture, from applications and backend services to AI-assisted development.
      </p>
    </div>

    <div v-reveal="'after-hero'" class="arch-shell">
      <div class="arch-tablist" role="group" aria-label="Explore architecture and approach">
        <button
          v-for="track in ARCH_TRACKS"
          :id="`tab-${track.key}`"
          :key="track.key"
          type="button"
          class="arch-tab"
          :aria-pressed="activeKey === track.key"
          aria-controls="architecture-panel"
          @click="activeKey = track.key"
        >
          <span class="arch-tab-num">{{ track.num }}</span>
          <span>{{ track.tabLabel }}</span>
        </button>
      </div>

      <div
        id="architecture-panel"
        class="arch-panel"
        role="region"
        :aria-labelledby="`tab-${activeTrack.key}`"
        aria-live="polite"
      >
        <div class="arch-panel-top">
          <h3 class="arch-panel-title">{{ activeTrack.title }}</h3>
          <p class="arch-panel-summary">{{ activeTrack.summary }}</p>
        </div>

        <ol class="steps-grid">
          <li v-for="step in activeTrack.steps" :key="step.code" class="step-box">
            <div class="step-code">{{ step.code }}</div>
            <h4 class="step-name">{{ step.name }}</h4>
            <p class="step-detail">{{ step.detail }}</p>
          </li>
        </ol>

        <div class="tag-row">
          <span v-for="tag in activeTrack.tags" :key="tag" class="tag">{{ tag }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
