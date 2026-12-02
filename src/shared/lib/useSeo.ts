import { useEffect } from 'react'

const KEYWORDS = [
  'Reaction Paper Game',
  'AI Facial Expression Game',
  'Facial Gesture Game',
  'Webcam Party Game',
  'AI Party Game',
  'Local Multiplayer Game',
  'Rhythm Reaction Game',
  'Facial Recognition Gameplay',
  'Printable Reaction Paper',
  'Windows Desktop Game',
  'Android Party Game',
].join(', ')

export const DEFAULT_TITLE = 'Reaction Paper — AI-Powered Facial Expression Party Game'
export const DEFAULT_DESCRIPTION =
  'Play Reaction Paper, an AI-powered facial expression game featuring solo challenges, local multiplayer, rhythm-based gameplay, and personalized printable A4 Reaction Papers.'

/** Sets title, description, keywords, Open Graph tags, favicon and accurate structured data. */
export function useSeo(title = DEFAULT_TITLE, description = DEFAULT_DESCRIPTION) {
  useEffect(() => {
    document.title = title
    setMeta('name', 'description', description)
    setMeta('name', 'keywords', KEYWORDS)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', 'website')
    setMeta('name', 'twitter:card', 'summary')
    setMeta('name', 'theme-color', '#08090F')

    let icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]')
    if (!icon) {
      icon = document.createElement('link')
      icon.rel = 'icon'
      document.head.appendChild(icon)
    }
    icon.type = 'image/svg+xml'
    icon.href = `data:image/svg+xml,${encodeURIComponent(FAVICON)}`

    let ld = document.getElementById('rp-structured-data')
    if (!ld) {
      ld = document.createElement('script')
      ld.id = 'rp-structured-data'
      ld.setAttribute('type', 'application/ld+json')
      document.head.appendChild(ld)
    }
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'VideoGame',
      name: 'Reaction Paper',
      description,
      genre: ['Party', 'Rhythm'],
      gamePlatform: 'Windows',
      playMode: ['SinglePlayer', 'MultiPlayer'],
    })
  }, [title, description])
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
}

const FAVICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#8B5CF6"/><text x="32" y="42" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="26" fill="#fff">RP.</text></svg>`
