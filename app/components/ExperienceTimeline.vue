<template>
  <section id="experience" aria-labelledby="experience-heading">
    <div v-reveal class="section-head">
      <div>
        <span class="section-eyebrow">Career History</span>
        <h2 id="experience-heading" class="section-title">Work Experience</h2>
      </div>
      <p class="section-desc">
        Production engineering across Vue 3 applications, Flutter mobile, NuxtJS, and enterprise brand campaigns.
      </p>
    </div>

    <div class="timeline">
      <!-- HPH/C317 -->
      <article v-reveal class="card timeline-item is-current">
        <span class="timeline-dot" aria-hidden="true" />
        <div class="exp-top">
          <div>
            <h3 class="exp-role">
              Software Developer
              <span class="badge-current">Current</span>
            </h3>
            <div class="exp-company">HPH/C317 • Sofia, Bulgaria</div>
          </div>
          <span class="exp-period">06/2022 - Present</span>
        </div>
        <ul class="exp-list">
          <li>
            <strong>Vue 3 &amp; PrimeVue Frontend:</strong> Develop and maintain modern web applications using Vue 3
            (Composition API), PrimeVue component suites, and Tailwind CSS.
          </li>
          <li>
            <strong>AI-Assisted Engineering Workflow:</strong> Use GitHub Copilot, AI agents, and current LLMs to
            accelerate feature delivery, code reviews, refactoring, and automated testing.
          </li>
          <li>
            <strong>Flutter Mobile App &amp; Landing Pages:</strong> Build and maintain cross-platform Flutter mobile
            features as well as marketing landing pages.
          </li>
          <li>
            <strong>Migrations, SEO &amp; Optimization:</strong> Handle Vue maintenance and migrations, performance
            optimization, and technical SEO improvements.
          </li>
          <li>
            <strong>Mentoring &amp; Quality:</strong> Mentor new hires and write unit and end-to-end tests to keep
            releases reliable.
          </li>
        </ul>
      </article>

      <!-- WideOut -->
      <article v-reveal class="card timeline-item">
        <span class="timeline-dot" aria-hidden="true" />
        <div class="exp-top">
          <div>
            <h3 class="exp-role">Creative Developer</h3>
            <div class="exp-company">WideOut • Sofia, Bulgaria</div>
          </div>
          <span class="exp-period">02/2022 - 05/2022</span>
        </div>
        <ul class="exp-list">
          <li>
            Implemented interactive digital advertisements and web creatives for major brands including
            <strong>IBM Weather Channel</strong>, <strong>Culthealth</strong>, and <strong>AARP</strong>.
          </li>
        </ul>
      </article>

      <!-- HelmErp -->
      <article v-reveal class="card timeline-item">
        <span class="timeline-dot" aria-hidden="true" />
        <div class="exp-top">
          <div>
            <h3 class="exp-role">Frontend Developer</h3>
            <div class="exp-company">HelmErp • Sofia, Bulgaria</div>
          </div>
          <span class="exp-period">06/2021 - 11/2021</span>
        </div>
        <ul class="exp-list">
          <li>
            Developed new features in <strong>NuxtJS</strong> and maintained a production furniture e-commerce
            application built with <strong>NuxtJS</strong>.
          </li>
          <li>Worked on a migration from <strong>Vue 2 to Vue 3</strong>.</li>
        </ul>
      </article>
    </div>
  </section>
</template>
