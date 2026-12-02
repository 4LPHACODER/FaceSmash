import React from 'react'

/** The "RP." mark: a violet tile with the monogram, as in the original logo. */
export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="10" fill="#8B5CF6" />
      <text
        x="20"
        y="26"
        textAnchor="middle"
        fontFamily="Space Grotesk, Arial, sans-serif"
        fontWeight="700"
        fontSize="15"
        fill="#FFFFFF"
        letterSpacing="-0.5"
      >
        RP.
      </text>
    </svg>
  )
}

export function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark size={compact ? 30 : 36} />
      <span className="font-display text-[15px] font-bold tracking-[0.04em] whitespace-nowrap text-ink">
        REACTION PAPER
      </span>
    </span>
  )
}

/** Android platform glyph: a generic phone, so the site carries no third-party brand artwork. */
export function AndroidIcon({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
      <path d="M10.5 18.5h3" />
    </svg>
  )
}

/** Four-pane Windows glyph (drawn locally; lucide has no brand icons). */
export function WindowsIcon({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M2 4.5 10 3.4v7.8H2V4.5Zm9-1.2L22 1.8v9.4H11V3.3ZM2 12.6h8v7.9l-8-1.1v-6.8Zm9 0h11V22l-11-1.5v-7.9Z" />
    </svg>
  )
}
