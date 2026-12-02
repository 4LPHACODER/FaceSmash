import React, { useEffect } from 'react'

import { Footer } from '../shared/components/rp/Footer'
import { Navbar } from '../shared/components/rp/Navbar'
import { scrollToSection, type Navigate } from '../shared/lib/navigate'
import { useSeo } from '../shared/lib/useSeo'

import { HeroSection } from './components/HeroSection'
import { ProductHighlights } from './components/ProductHighlights'
import { AboutSection } from './components/AboutSection'
import { FeatureGrid } from './components/FeatureGrid'
import { ExpressionCards } from './components/ExpressionCards'
import { GameplayDemo } from './components/GameplayDemo'
import { GameModes } from './components/GameModes'
import { DifficultySection } from './components/DifficultySection'
import { RhythmSection } from './components/RhythmSection'
import { HowToPlay } from './components/HowToPlay'
import { PDFShowcase } from './components/PDFShowcase'
import { ReactionGallery } from './components/ReactionGallery'
import { TechnologySection } from './components/TechnologySection'
import { PrivacySection } from './components/PrivacySection'
import { SystemRequirements } from './components/SystemRequirements'
import { DownloadSection } from './components/DownloadSection'
import { FAQSection } from './components/FAQSection'

type Props = Partial<typeof args> & {
  onNavigate?: Navigate
  /** Section to scroll to when the page opens or a link targets it. */
  anchor?: string
  /** Changes each time the same anchor is requested again. */
  anchorKey?: number
}

export default function Home(props: Props) {
  const { showBanner, onNavigate, anchor, anchorKey } = { ...args, ...props }
  useSeo()

  useEffect(() => {
    if (!anchor) return
    const t = window.setTimeout(() => scrollToSection(anchor), 40)
    return () => window.clearTimeout(t)
  }, [anchor, anchorKey])

  return (
    <div id="top" className="min-h-full overflow-x-clip bg-bg font-sans text-ink">
      <a
        href="#main"
        className="sr-only z-50 rounded-lg bg-accent px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Navbar onNavigate={onNavigate} showBanner={showBanner} />
      <main id="main">
        <HeroSection onNavigate={onNavigate} />
        <ProductHighlights />
        <AboutSection />
        <FeatureGrid />
        <ExpressionCards />
        <GameplayDemo />
        <GameModes onNavigate={onNavigate} />
        <DifficultySection />
        <RhythmSection />
        <HowToPlay />
        <PDFShowcase onNavigate={onNavigate} />
        <ReactionGallery />
        <TechnologySection />
        <PrivacySection onNavigate={onNavigate} />
        <SystemRequirements />
        <DownloadSection onNavigate={onNavigate} />
        <FAQSection />
      </main>
      <Footer onNavigate={onNavigate} />
    </div>
  )
}

export const args = {
  showBanner: true,
}

export const argTypes = {
  showBanner: { control: 'boolean' },
}
