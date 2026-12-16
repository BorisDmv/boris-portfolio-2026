<script setup lang="ts">
import { SKILL_FILTERS, SKILLS, type SkillCategory } from '~/data/portfolio'

const activeFilter = ref<SkillCategory>('all')

const filteredSkills = computed(() =>
  activeFilter.value === 'all'
    ? SKILLS
    : SKILLS.filter((skill) => skill.category === activeFilter.value),
)
</script>

<template>
  <section id="skills" aria-labelledby="skills-heading">
    <div v-reveal class="section-head">
      <div>
        <span class="section-eyebrow">Capabilities &amp; Stack</span>
        <h2 id="skills-heading" class="section-title">Skills &amp; Tech Stack</h2>
      </div>

      <div class="filter-group no-print" role="group" aria-label="Filter skills by category">
        <button
          v-for="filter in SKILL_FILTERS"
          :key="filter.id"
          type="button"
          class="filter-btn"
          :aria-pressed="activeFilter === filter.id"
          @click="activeFilter = filter.id"
        >
          {{ filter.label }}
        </button>
      </div>
    </div>

    <div v-reveal class="skills-grid">
      <div v-for="skill in filteredSkills" :key="skill.name" class="skill-item">
        <div class="skill-name">{{ skill.name }}</div>
        <div class="skill-meta">{{ skill.meta }}</div>
      </div>
    </div>
  </section>
</template>
