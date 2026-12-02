import React from 'react'

import { Wordmark } from './Brand'
import { SiteLink } from './SiteLink'
import { FOOTER_COLUMNS } from '../../config/navigation'
import { PRODUCT, SOCIAL_LINKS } from '../../config/product'
import type { Navigate } from '../../lib/navigate'

export function Footer({ onNavigate }: { onNavigate?: Navigate }) {
  const socials = SOCIAL_LINKS.filter((s) => s.url)
  return (
    <footer className="border-t border-line bg-bg">
      <div className="mx-auto grid max-w-[1360px] gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.4fr_2fr]">
        <div className="max-w-sm">
          <Wordmark />
          <p className="mt-6 font-display text-2xl font-semibold text-ink">Make a face. Make it count.</p>
          <p className="mt-2 text-sm text-ink-2">AI-powered gameplay. Real reactions. Printable memories.</p>
          {socials.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-4">
              {socials.map((s) => (
                <li key={s.id}>
                  <a href={s.url!} target="_blank" rel="noopener noreferrer" className="text-sm text-ink-2 hover:text-ink">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          {FOOTER_COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="font-mono text-xs font-medium tracking-wider text-muted uppercase">{col.title}</h2>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <SiteLink href={l.href} onNavigate={onNavigate} className="text-sm text-ink-2 transition-colors duration-150 hover:text-ink">
                      {l.label}
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-2 px-5 py-6 text-xs text-muted sm:flex-row sm:justify-between sm:px-8">
          <p>
            © 2026 {PRODUCT.owner ?? 'Reaction Paper'}. All rights reserved, where applicable.
          </p>
          <p>Reaction Paper recognises performed facial gestures. It does not determine real emotions.</p>
        </div>
      </div>
    </footer>
  )
}
