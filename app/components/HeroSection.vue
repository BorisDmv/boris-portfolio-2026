<script setup lang="ts">
import { PROFILE } from '~/data/portfolio'

const { copyText } = useClipboardToast()
const year = useCurrentYear()
</script>

<template>
  <section class="hero-section" aria-labelledby="hero-heading">
    <div v-reveal class="hero-badges">
      <span class="pill">
        <span class="status-dot" aria-hidden="true" />
        <span>{{ year }} Portfolio</span>
      </span>
      <span class="pill">
        <svg
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.9"
          aria-hidden="true"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M12 21c-4.418 0-8-5.373-8-10a8 8 0 1116 0c0 4.627-3.582 10-8 10z"
          />
          <circle cx="12" cy="11" r="2.5" />
        </svg>
        <span>{{ PROFILE.location }}</span>
      </span>
    </div>

    <div class="hero-identity">
      <h1 id="hero-heading" v-reveal class="hero-name">{{ PROFILE.name }}</h1>
      <div class="hero-orb no-print" aria-hidden="true">
        <div class="hero-orb-sphere">
          <span v-for="i in 12" :key="`m${i}`" class="meridian" :style="{ '--angle': `${i * 15}deg` }" />
          <span v-for="i in 11" :key="`l${i}`" class="latitude" :style="{ '--angle': `${(i - 6) * 15}deg` }" />
        </div>
        <span class="orb-pill orb-mobile">Mobile development</span>
        <span class="orb-pill orb-frontend">Front-end development</span>
        <span class="orb-pill orb-backend">Backend development</span>
      </div>
    </div>
    <p v-reveal class="hero-role">{{ PROFILE.roleHeadline }}</p>

    <p v-reveal class="hero-summary">
      For over five years, I've built web and mobile apps and the services behind them.
      I choose tools to fit the project and design software that teams can maintain as it grows.
    </p>

    <div v-reveal class="contact-bar">
      <button
        type="button"
        class="btn-primary"
        @click="copyText(PROFILE.email, `Email copied: ${PROFILE.email}`)"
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
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7l9 6 9-6" />
        </svg>
        <span>{{ PROFILE.email }}</span>
        <span class="copy-chip">Copy</span>
      </button>

      <button
        type="button"
        class="btn-secondary"
        @click="copyText(PROFILE.phone, `Phone copied: ${PROFILE.phone}`)"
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
            d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"
          />
        </svg>
        <span class="mono-text">{{ PROFILE.phone }}</span>
        <span class="copy-chip">Copy</span>
      </button>

      <a
        :href="PROFILE.githubUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="btn-secondary"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
        <span>{{ PROFILE.githubLabel }}</span>
      </a>
    </div>

    <dl v-reveal class="capability-strip">
      <div>
        <dt>Experience</dt>
        <dd>5+ Years Production</dd>
      </div>
      <div>
        <dt>Web &amp; UI</dt>
        <dd>Vue 3 · TypeScript · Tailwind</dd>
      </div>
      <div>
        <dt>Backend &amp; Data</dt>
        <dd>Go · PostgreSQL</dd>
      </div>
      <div>
        <dt>Mobile</dt>
        <dd>Flutter</dd>
      </div>
    </dl>
    <p v-reveal class="capability-note">These are my current core tools, not a fixed stack.</p>
  </section>
</template>
