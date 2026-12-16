<script setup lang="ts">
import { PROFILE } from '~/data/portfolio'

const { copyText } = useClipboardToast()
</script>

<template>
  <footer class="site-footer no-print">
    <div class="container footer-inner">
      <div>{{ PROFILE.name }} • {{ PROFILE.shortTitle }} • {{ PROFILE.location }} ({{ PROFILE.year }})</div>
      <div class="footer-links">
        <a :href="PROFILE.githubUrl" target="_blank" rel="noopener noreferrer">
          {{ PROFILE.githubLabel }}
        </a>
        <button
          type="button"
          @click="copyText(PROFILE.email, 'Email copied to clipboard')"
        >
          {{ PROFILE.email }}
        </button>
      </div>
    </div>
  </footer>
</template>
