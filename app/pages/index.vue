<script setup lang="ts">
import { PROFILE } from '~/data/portfolio'

useSeoMeta({
  title: PROFILE.seoTitle,
  description: PROFILE.seoDescription,
  ogTitle: PROFILE.seoTitle,
  ogDescription: PROFILE.seoDescription,
  ogType: 'website',
  twitterCard: 'summary',
  twitterTitle: PROFILE.seoTitle,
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
