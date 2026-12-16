<script setup lang="ts">
import { ARCH_TRACKS, type ArchTrackKey } from '~/data/portfolio'

const activeKey = ref<ArchTrackKey>('agents')

const activeTrack = computed(
  () => ARCH_TRACKS.find((track) => track.key === activeKey.value) ?? ARCH_TRACKS[0]!,
)
</script>

<template>
  <section id="architecture" aria-labelledby="arch-heading">
    <div class="section-head">
      <div>
        <span class="section-eyebrow">Interactive Architecture Explorer</span>
        <h2 id="arch-heading" class="section-title">AI Agents, RAG, Vue 3 &amp; Go Systems</h2>
      </div>
      <p class="section-desc">
        Select a track below to inspect how I apply AI workflows, custom RAG pipelines, PrimeVue frontends, and Go APIs.
      </p>
    </div>

    <div class="arch-shell">
      <div class="arch-tablist" role="tablist" aria-label="Engineering architecture tracks">
        <button
          v-for="track in ARCH_TRACKS"
          :id="`tab-${track.key}`"
          :key="track.key"
          type="button"
          role="tab"
          class="arch-tab"
          :aria-selected="activeKey === track.key"
          :aria-controls="`panel-${track.key}`"
          @click="activeKey = track.key"
        >
          <span class="arch-tab-num">{{ track.num }}</span>
          <span>{{ track.tabLabel }}</span>
        </button>
      </div>

      <div
        :id="`panel-${activeTrack.key}`"
        class="arch-panel"
        role="tabpanel"
        :aria-labelledby="`tab-${activeTrack.key}`"
        aria-live="polite"
      >
        <div class="arch-panel-top">
          <h3 class="arch-panel-title">{{ activeTrack.title }}</h3>
          <p class="arch-panel-summary">{{ activeTrack.summary }}</p>
        </div>

        <div class="steps-grid">
          <div v-for="step in activeTrack.steps" :key="step.code" class="step-box">
            <div class="step-code">{{ step.code }}</div>
            <h4 class="step-name">{{ step.name }}</h4>
            <p class="step-detail">{{ step.detail }}</p>
          </div>
        </div>

        <div class="tag-row">
          <span v-for="tag in activeTrack.tags" :key="tag" class="tag">{{ tag }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
