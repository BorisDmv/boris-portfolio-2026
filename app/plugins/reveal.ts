import type { ObjectDirective } from 'vue'

export default defineNuxtPlugin((nuxtApp) => {
  let observer: IntersectionObserver | undefined

  const reveal: ObjectDirective<HTMLElement> = {
    mounted(element, binding) {
      if (!('IntersectionObserver' in window)) return

      const bounds = element.getBoundingClientRect()
      if (binding.value === 'after-hero' && window.scrollY === 0 && bounds.top < window.innerHeight && bounds.bottom > 0) {
        element.classList.add('reveal-after-hero')
      }

      observer ??= new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            observer?.unobserve(entry.target)
          }
        }
      }, { threshold: 0 })

      observer.observe(element)
    },
    unmounted(element) {
      observer?.unobserve(element)
    },
  }

  nuxtApp.vueApp.directive('reveal', reveal)
})
