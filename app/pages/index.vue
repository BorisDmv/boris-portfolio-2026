<script setup lang="ts">
import { PROFILE } from '~/data/portfolio'

const year = useCurrentYear()
const seoTitle = computed(() => `${PROFILE.name} — ${PROFILE.shortTitle} (${year.value})`)

useSeoMeta({
  title: seoTitle,
  description: PROFILE.seoDescription,
  ogTitle: seoTitle,
  ogDescription: PROFILE.seoDescription,
  ogType: 'website',
  twitterCard: 'summary',
  twitterTitle: seoTitle,
  twitterDescription: PROFILE.seoDescription,
  robots: 'index, follow',
})

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: PROFILE.name,
  jobTitle: PROFILE.shortTitle,
  email: `mailto:${PROFILE.email}`,
  telephone: PROFILE.phone,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Sofia',
    addressCountry: 'BG',
  },
  sameAs: [PROFILE.githubUrl],
  knowsAbout: [
    'Vue 3',
    'NuxtJS',
    'PrimeVue',
    'Tailwind CSS',
    'TypeScript',
    'Flutter',
    'Go (Golang)',
    'PostgreSQL',
    'RAG',
    'AI Agents',
  ],
}

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(personSchema),
    },
  ],
})
</script>

<template>
  <main id="top" class="container">
    <HeroSection />
    <ArchitectureExplorer />
    <SkillsMatrix />
    <ExperienceTimeline />
    <EducationSection />
  </main>
</template>
