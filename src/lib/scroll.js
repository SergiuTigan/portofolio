export function scrollToEl(el) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
}

export function jumpTop() {
  window.scrollTo(0, 0)
}
