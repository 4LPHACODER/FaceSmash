import React from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Play } from 'lucide-react'

import { DownloadButton } from '../../shared/components/rp/DownloadButton'
import { PRODUCT } from '../../shared/config/product'
import { isAndroidReady } from '../../shared/config/download'
import { navigate, type Navigate } from '../../shared/lib/navigate'

import { HeroGameWindow } from './HeroGameWindow'
import { VideoModal } from './VideoModal'

export function HeroSection({ onNavigate }: { onNavigate?: Navigate }) {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const visualY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -60])
  const [videoOpen, setVideoOpen] = React.useState(false)

  const highlights = [
    ...(PRODUCT.pricing ? [PRODUCT.pricing] : []),
    'AI-powered gameplay',
    'Local multiplayer',
    'Offline AI processing',
  ]

  const watch = () => {
    if (PRODUCT.gameplayVideoUrl) setVideoOpen(true)
    else navigate('/#demo', onNavigate)
  }

  return (
    <section aria-labelledby="hero-title" className="relative">
      <div className="mx-auto grid max-w-[1360px] items-center gap-14 px-5 pt-10 pb-20 sm:px-8 lg:grid-cols-[55fr_45fr] lg:gap-8 lg:pt-14 lg:pb-24">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent-deep px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.14em] text-accent-soft">
            <span className="size-1.5 rounded-full bg-accent-soft" aria-hidden="true" />
            THE AI-POWERED FACIAL EXPRESSION GAME
          </p>
          <h1
            id="hero-title"
            className="mt-6 font-display text-[clamp(46px,7.6vw,112px)] leading-[0.9] font-bold tracking-[-0.035em] text-ink"
          >
            <span className="block">MAKE A FACE.</span>
            <span className="block">MAKE IT</span>
            <span className="block text-accent">COUNT.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-pretty text-ink-2 sm:text-lg">
            Reaction Paper transforms your facial expressions into an exciting AI-powered party game. Race against
            the clock, challenge your friends, react to the rhythm, and turn every unforgettable expression into your
            own printable Reaction Paper.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-stretch">
            <DownloadButton size="lg" className="sm:w-auto" fullWidth />
            <button
              type="button"
              onClick={watch}
              className="flex items-center justify-center gap-3 rounded-xl border border-line bg-card px-6 py-4 font-display text-[15px] font-semibold whitespace-nowrap text-ink transition-[background-color,border-color] duration-150 ease-out hover:border-ink-2/40 hover:bg-elevated"
            >
              <Play className="size-4 fill-current" aria-hidden="true" />
              Watch Gameplay
            </button>
          </div>
          <p className="mt-3 text-sm text-ink-2">
            On a phone?{' '}
            <a
              href="/#download"
              onClick={(e) => {
                e.preventDefault()
                navigate('/#download', onNavigate)
              }}
              className="font-medium text-accent-soft underline-offset-4 hover:text-ink hover:underline"
            >
              Android download
            </a>{' '}
            {isAndroidReady() ? 'is available.' : 'is currently unavailable.'}
          </p>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-6">
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-2 text-sm whitespace-nowrap text-ink-2">
                <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>
        </div>

        <motion.div style={{ y: visualY }} className="relative min-w-0">
          <HeroGameWindow />
        </motion.div>
      </div>
      {PRODUCT.gameplayVideoUrl && (
        <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} src={PRODUCT.gameplayVideoUrl} />
      )}
    </section>
  )
}
