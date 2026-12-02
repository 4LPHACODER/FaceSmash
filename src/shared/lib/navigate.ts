export type Navigate = (href: string) => void

/**
 * Follow a site href. When the host app passes `onNavigate` it decides; otherwise
 * an anchor on the current page is scrolled to.
 */
export function navigate(href: string, onNavigate?: Navigate) {
  if (onNavigate) {
    onNavigate(href)
    return
  }
  const hash = href.split('#')[1]
  if (hash) scrollToSection(hash)
}

export function scrollToSection(id: string) {
  if (id === 'top') {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    return
  }
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
}

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
