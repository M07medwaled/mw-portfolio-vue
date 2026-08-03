// Simple scroll-reveal directive.
// Usage in any template: <div v-reveal> ... </div>
// Adds the "reveal" class immediately, then adds "is-visible" once the
// element scrolls into view (see .reveal / .is-visible in assets/main.css).

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.15 }
)

export default {
  mounted(el) {
    el.classList.add('reveal')
    observer.observe(el)
  },
}
