import { onMounted, onUnmounted } from 'vue'

export function useReveal(selector = '[data-reveal]') {
  let observer: IntersectionObserver | undefined

  onMounted(() => {
    const elements = document.querySelectorAll<HTMLElement>(selector)
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.removeAttribute('data-reveal'))
      return
    }
    observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-revealed', '')
            observer?.unobserve(entry.target)
          }
        }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.1 },
    )
    elements.forEach((element) => observer?.observe(element))
  })

  onUnmounted(() => observer?.disconnect())
}
