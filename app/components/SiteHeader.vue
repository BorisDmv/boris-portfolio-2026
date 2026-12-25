<script setup lang="ts">
import { NAV_LINKS, PROFILE } from '~/data/portfolio'

const { isDark, toggleTheme } = useTheme()
const activeSection = ref<string>()
const progress = ref(0)

function updateNavigation() {
  const range = document.documentElement.scrollHeight - window.innerHeight
  progress.value = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0
  // Short final sections may never reach the sticky header.
  const atEnd = range > 0 && window.scrollY >= range - 1
  activeSection.value = NAV_LINKS.filter(({ href }) => {
    const section = document.querySelector(href)
    return section && (atEnd || section.getBoundingClientRect().top <= 100)
  }).at(-1)?.label
}

onMounted(() => {
  updateNavigation()
  window.addEventListener('scroll', updateNavigation, { passive: true })
  window.addEventListener('resize', updateNavigation)
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateNavigation)
  window.removeEventListener('resize', updateNavigation)
})
</script>

<template>
  <header class="site-header no-print">
    <div class="container header-inner">
      <a href="#top" class="brand">
        <span class="brand-mark" aria-hidden="true">{{ PROFILE.initials }}</span>
        <span class="brand-info">
          <span class="brand-title">{{ PROFILE.name }}</span>
          <span class="brand-sub">{{ PROFILE.shortTitle }} • {{ PROFILE.city }}</span>
          <span v-if="activeSection" class="brand-sub current-section">{{ activeSection }}</span>
        </span>
      </a>

      <nav class="nav-links" aria-label="Primary sections">
        <a v-for="link in NAV_LINKS" :key="link.href" :href="link.href"
          :aria-current="activeSection === link.label ? 'location' : undefined">
          {{ link.label }}
        </a>
      </nav>

      <div class="header-actions">
        <CommandMenu />
        <a
          :href="PROFILE.cvUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="icon-btn"
          title="View CV (PDF)"
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.9"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"
            />
            <path stroke-linecap="round" stroke-linejoin="round" d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
          </svg>
          <span class="print-label">View CV</span>
        </a>

        <button
          type="button"
          class="icon-btn"
          aria-label="Toggle Light and Dark mode"
          title="Toggle Light/Dark mode"
          @click="toggleTheme"
        >
          <!-- Sun icon shown in dark mode -->
          <svg
            v-if="isDark"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.9"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" />
            <path
              stroke-linecap="round"
              d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
            />
          </svg>
          <!-- Moon icon shown in light mode -->
          <svg
            v-else
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.9"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"
            />
          </svg>
        </button>
      </div>
      <div class="reading-progress" aria-hidden="true" :style="{ transform: `scaleX(${progress})` }" />
    </div>
  </header>
</template>
