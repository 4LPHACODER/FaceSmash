import React from 'react'

import { DocBlock, DocPage } from '../shared/components/rp/DocPage'
import type { Navigate } from '../shared/lib/navigate'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function TermsAndLicenses(props: Props) {
  const { doc, onNavigate } = { ...args, ...props }

  if (doc === 'licenses') {
    return (
      <DocPage
        eyebrow="THIRD-PARTY LICENSES"
        title="Built on open source."
        intro="Reaction Paper relies on these projects. Each is distributed under its own license; full license texts ship with the application."
        draft
        onNavigate={onNavigate}
      >
        <ul className="grid gap-x-12 sm:grid-cols-2">
          {LICENSES.map((l) => (
            <li key={l.name} className="flex items-baseline justify-between gap-4 border-t border-line py-5">
              <span className="font-mono font-bold text-ink">{l.name}</span>
              <span className="text-sm text-ink-2">{l.use}</span>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-2xl text-sm text-muted">
          Exact license names and versions are to be confirmed against the dependencies bundled in the released build.
        </p>
      </DocPage>
    )
  }

  return (
    <DocPage
      eyebrow="TERMS OF USE"
      title="Terms of Use."
      intro="The terms that apply to downloading and playing Reaction Paper."
      draft
      onNavigate={onNavigate}
    >
      <DocBlock title="Using the game">
        <p>Reaction Paper is a party game for entertainment. Play in a safe space with room to move.</p>
      </DocBlock>
      <DocBlock title="Recognition">
        <p>
          Gesture recognition is not perfect and varies with lighting, webcam quality and positioning. Scores are for
          fun and carry no guarantee of accuracy.
        </p>
      </DocBlock>
      <DocBlock title="Photographs of others">
        <p>Only capture or share photographs of other players with their consent.</p>
      </DocBlock>
      <DocBlock title="Music">
        <p>You are responsible for having the right to use any audio you import into Rhythm Mode.</p>
      </DocBlock>
      <DocBlock title="Licensing and ownership">
        <p>Licensing, pricing and ownership terms will be supplied by the project owner before publication.</p>
      </DocBlock>
    </DocPage>
  )
}

export const args = {
  doc: 'terms',
}

export const argTypes = {
  doc: { control: 'radio', options: ['terms', 'licenses'] },
}

const LICENSES = [
  { name: 'Python', use: 'Runtime' },
  { name: 'MediaPipe', use: 'Facial landmarks' },
  { name: 'OpenCV', use: 'Camera & image processing' },
  { name: 'NumPy', use: 'Numeric computing' },
  { name: 'PySide6 (Qt)', use: 'Desktop interface' },
  { name: 'ReportLab', use: 'PDF generation' },
  { name: 'SQLite', use: 'Local storage' },
]
