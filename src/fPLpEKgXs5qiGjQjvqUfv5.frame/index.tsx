import React from 'react'

import { AndroidIcon, WindowsIcon } from '../shared/components/rp/Brand'
import { DocPage } from '../shared/components/rp/DocPage'
import { DownloadButton } from '../shared/components/rp/DownloadButton'
import { ANDROID_CONFIG, DOWNLOAD_CONFIG, RELEASE_TYPE_LABEL } from '../shared/config/download'
import type { Navigate } from '../shared/lib/navigate'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function ReleaseNotes(props: Props) {
  const { onNavigate } = { ...args, ...props }

  const releases = [
    {
      id: 'windows' as const,
      icon: <WindowsIcon className="size-5 text-cyan" />,
      name: 'Windows',
      detail: [RELEASE_TYPE_LABEL[DOWNLOAD_CONFIG.releaseType], DOWNLOAD_CONFIG.architecture, DOWNLOAD_CONFIG.fileSize],
      version: DOWNLOAD_CONFIG.version,
      sha256: DOWNLOAD_CONFIG.sha256,
    },
    {
      id: 'android' as const,
      icon: <AndroidIcon className="size-5 text-success" />,
      name: 'Android',
      detail: [ANDROID_CONFIG.playStoreUrl ? 'Google Play' : 'APK', ANDROID_CONFIG.minimumOs, ANDROID_CONFIG.fileSize],
      version: ANDROID_CONFIG.version,
      sha256: ANDROID_CONFIG.sha256,
    },
  ]

  return (
    <DocPage eyebrow="RELEASE NOTES" title="What’s in each release." onNavigate={onNavigate}>
      {releases.map((r) => (
        <article key={r.id} className="grid gap-6 border-t border-line py-8 lg:grid-cols-[280px_1fr] lg:gap-12">
          <div>
            <p className="flex items-center gap-2 font-display text-2xl font-bold text-ink">
              {r.icon} {r.name}
            </p>
            {r.version && <p className="mt-1 font-mono text-lg text-ink">{r.version}</p>}
            <p className="mt-1 text-sm text-ink-2">{r.detail.filter(Boolean).join(' · ')}</p>
          </div>
          <div className="max-w-2xl space-y-4">
            <ul className="list-disc space-y-1.5 pl-5 leading-relaxed text-ink-2">
              <li>Four facial challenges: Smile, Sad, Scream and Angry.</li>
              <li>Single Player, Reaction Race and Reaction Survival modes.</li>
              <li>Easy, Normal and Hard difficulty, plus Rhythm Mode with imported music.</li>
              <li>Printable A4 Reaction Paper PDFs from authorized photographs.</li>
            </ul>
            {r.sha256 && (
              <div>
                <p className="text-sm text-muted">SHA-256</p>
                <code className="mt-1 block rounded-lg bg-card p-3 font-mono text-xs break-all text-ink">{r.sha256}</code>
              </div>
            )}
            <DownloadButton platform={r.id} variant={r.id === 'windows' ? 'primary' : 'secondary'} />
          </div>
        </article>
      ))}
    </DocPage>
  )
}

export const args = {}
