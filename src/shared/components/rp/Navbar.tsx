import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'

import { AndroidIcon, Wordmark, WindowsIcon } from './Brand'
import { ANDROID_CONFIG, getAndroidHref, isAndroidLocal, isAndroidReady } from '../../config/download'
import { SiteLink } from './SiteLink'
import { NAV_ITEMS } from '../../config/navigation'
import type { Navigate } from '../../lib/navigate'

type Props = {
  onNavigate?: Navigate
  /** Href of the current page or section, to mark the active link. */
  current?: string
  showBanner?: boolean
}

/**
 * "Download for Android" in the nav. With a configured build it downloads the APK (or opens
 * Google Play); until then it takes the visitor to the Android card in the download section.
 */
function AndroidNavButton({ onNavigate, onClick, className = '' }: { onNavigate?: Navigate; onClick?: () => void; className?: string }) {
  const cls = `items-center gap-2 rounded-xl border border-line bg-card px-4 py-2.5 font-display text-sm font-semibold whitespace-nowrap text-ink transition-[background-color,border-color,transform] duration-150 ease-out hover:border-success/50 hover:bg-elevated active:scale-[0.97] ${className}`
  const inner = (
    <>
      <AndroidIcon className="size-4 text-success" />
      Download for Android
    </>
  )
  if (isAndroidReady()) {
    return (
      <a
        href={getAndroidHref()}
        onClick={onClick}
        {...(isAndroidLocal() ? { download: ANDROID_CONFIG.fileName } : { target: '_blank', rel: 'noopener noreferrer' })}
        className={cls}
      >
        {inner}
      </a>
    )
  }
  return (
    <SiteLink
      href="/#download"
      onNavigate={onNavigate}
      onClick={onClick}
      className={cls}
    >
      {inner}
    </SiteLink>
  )
}

export function Navbar({ onNavigate, current, showBanner = true }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [bannerOpen, setBannerOpen] = useState(showBanner)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      {bannerOpen && (
        <div className="relative border-b border-line bg-accent-deep">
          <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-center gap-x-4 gap-y-1 px-12 py-2 text-center text-xs">
            <span className="font-mono font-medium tracking-wide text-ink">
              THE NEXT GENERATION OF FACIAL EXPRESSION GAMES
            </span>
            <span className="hidden text-ink-2 md:inline">AI-powered gameplay. Real reactions. Unforgettable moments.</span>
            <SiteLink
              href="/#about"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1 font-medium text-accent-soft hover:text-ink"
            >
              Explore Reaction Paper <ArrowRight className="size-3" aria-hidden="true" />
            </SiteLink>
          </div>
          <button
            type="button"
            onClick={() => setBannerOpen(false)}
            aria-label="Dismiss announcement"
            className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1 text-ink-2 hover:text-ink"
          >
            <X className="size-3.5" />
          </button>
        </div>
      )}

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-200 ease-out ${
          scrolled ? 'border-line bg-bg/85 backdrop-blur-md' : 'border-transparent bg-transparent'
        }`}
      >
        <nav aria-label="Main" className="mx-auto flex h-[72px] max-w-[1360px] items-center justify-between gap-6 px-5 sm:px-8">
          <SiteLink href="/#top" onNavigate={onNavigate} aria-label="Reaction Paper home" className="shrink-0">
            <Wordmark />
          </SiteLink>

          <ul className="hidden items-center gap-1 xl:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <SiteLink
                  href={item.href}
                  onNavigate={onNavigate}
                  aria-current={current === item.href ? 'page' : undefined}
                  className="rounded-lg px-2.5 py-2 text-sm whitespace-nowrap text-ink-2 transition-colors duration-150 ease-out hover:text-ink aria-[current=page]:text-ink"
                >
                  {item.label}
                </SiteLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            <SiteLink
              href="/#download"
              onNavigate={onNavigate}
              className="hidden items-center gap-2 rounded-xl bg-accent px-4 py-2.5 font-display text-sm font-semibold whitespace-nowrap text-white transition-[background-color,transform] duration-150 ease-out hover:bg-[#7C4DEB] active:scale-[0.97] sm:flex"
            >
              <WindowsIcon className="size-4" />
              Download Game
            </SiteLink>
            <AndroidNavButton onNavigate={onNavigate} className="hidden sm:flex" />
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-drawer"
              className="rounded-lg border border-line p-2.5 text-ink xl:hidden"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="scrim"
              className="fixed inset-0 z-50 bg-black/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              key="drawer"
              id="mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="fixed top-0 right-0 bottom-0 z-50 flex w-[min(340px,88vw)] flex-col border-l border-line bg-bg-2 p-6"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.26, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="flex items-center justify-between">
                <Wordmark compact />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  autoFocus
                  className="rounded-lg border border-line p-2 text-ink"
                >
                  <X className="size-5" />
                </button>
              </div>
              <ul className="mt-10 flex flex-col">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <SiteLink
                      href={item.href}
                      onNavigate={onNavigate}
                      onClick={() => setOpen(false)}
                      className="block border-b border-line py-4 font-display text-xl font-semibold text-ink"
                    >
                      {item.label}
                    </SiteLink>
                  </li>
                ))}
              </ul>
              <div className="mt-auto space-y-3">
                <p className="text-sm text-ink-2">
                  Play on Windows, or get the Android version on your phone.
                </p>
                <SiteLink
                  href="/#download"
                  onNavigate={onNavigate}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3.5 font-display font-semibold text-white"
                >
                  <WindowsIcon className="size-4" />
                  Download Game
                </SiteLink>
                <AndroidNavButton onNavigate={onNavigate} onClick={() => setOpen(false)} className="flex justify-center py-3.5" />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
