import React, { useEffect } from 'react'
import { ArrowLeft, FileWarning } from 'lucide-react'

import { Footer } from './Footer'
import { Navbar } from './Navbar'
import { SiteLink } from './SiteLink'
import type { Navigate } from '../../lib/navigate'
import { useSeo } from '../../lib/useSeo'

type Props = {
  eyebrow: string
  title: string
  intro?: React.ReactNode
  /** Legal pages: shown until the owner approves the text. */
  draft?: boolean
  onNavigate?: Navigate
  children: React.ReactNode
}

/** Shell for every page beyond the landing page: nav, a heading group, a readable column, footer. */
export function DocPage({ eyebrow, title, intro, draft = false, onNavigate, children }: Props) {
  useSeo(`${title} — Reaction Paper`)
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [title])

  return (
    <div className="min-h-full overflow-x-clip bg-bg font-sans text-ink">
      <Navbar onNavigate={onNavigate} showBanner={false} />
      <main>
        <header className="border-b border-line">
          <div className="mx-auto max-w-[1360px] px-5 pt-10 pb-14 sm:px-8 lg:pt-14 lg:pb-20">
            <SiteLink href="/#top" onNavigate={onNavigate} className="inline-flex items-center gap-2 text-sm text-ink-2 hover:text-ink">
              <ArrowLeft className="size-4" aria-hidden="true" /> Back to Reaction Paper
            </SiteLink>
            <p className="mt-10 font-mono text-xs font-medium tracking-[0.18em] text-accent-soft">{eyebrow}</p>
            <h1 className="mt-4 max-w-4xl font-display text-[clamp(40px,6vw,80px)] leading-[0.95] font-bold tracking-[-0.03em] text-ink">
              {title}
            </h1>
            {intro && <div className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-2">{intro}</div>}
            {draft && (
              <p className="mt-8 flex max-w-2xl items-start gap-3 rounded-xl border border-warning/40 bg-warning/10 p-4 text-sm text-ink">
                <FileWarning className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden="true" />
                Draft for review. This text describes the intended behaviour of the game and must be approved by the
                project owner before publication.
              </p>
            )}
          </div>
        </header>
        <div className="mx-auto max-w-[1360px] px-5 py-14 sm:px-8 lg:py-20">{children}</div>
      </main>
      <Footer onNavigate={onNavigate} />
    </div>
  )
}

/** A titled block of prose inside a DocPage. */
export function DocBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-line py-8 lg:grid-cols-[280px_1fr] lg:gap-12">
      <h2 className="font-display text-xl font-bold text-ink">{title}</h2>
      <div className="max-w-2xl space-y-4 leading-relaxed text-ink-2 [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">{children}</div>
    </section>
  )
}
