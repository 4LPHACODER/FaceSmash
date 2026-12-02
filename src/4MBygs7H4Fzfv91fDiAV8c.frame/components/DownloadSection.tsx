import React, { useState } from 'react'
import { ArrowUpRight, Hash, Info } from 'lucide-react'

import { AndroidIcon, LogoMark, WindowsIcon } from '../../shared/components/rp/Brand'
import { DownloadButton } from '../../shared/components/rp/DownloadButton'
import { ExpressionFace } from '../../shared/components/rp/ExpressionFace'
import { SiteLink } from '../../shared/components/rp/SiteLink'
import { ANDROID_CONFIG, DOWNLOAD_CONFIG, RELEASE_TYPE_LABEL, isAndroidReady, isDownloadReady } from '../../shared/config/download'
import type { Navigate } from '../../shared/lib/navigate'

export function DownloadSection({ onNavigate }: { onNavigate?: Navigate }) {
  const ready = isDownloadReady()
  const [showSum, setShowSum] = useState(false)
  const facts = [
    { label: 'Platform', value: `${DOWNLOAD_CONFIG.platform} ${DOWNLOAD_CONFIG.architecture}` },
    { label: 'Package', value: RELEASE_TYPE_LABEL[DOWNLOAD_CONFIG.releaseType] },
    ...(DOWNLOAD_CONFIG.version ? [{ label: 'Version', value: DOWNLOAD_CONFIG.version }] : []),
    ...(DOWNLOAD_CONFIG.fileSize ? [{ label: 'File size', value: DOWNLOAD_CONFIG.fileSize }] : []),
  ]
  const links = [
    { label: 'Installation Guide', href: '/installation-guide' },
    { label: 'System Requirements', href: '/#requirements' },
    { label: 'Release Notes', href: '/release-notes' },
    { label: 'Privacy Policy', href: '/privacy' },
  ]

  return (
    <section id="download" aria-labelledby="download-title" className="relative scroll-mt-20 overflow-hidden bg-accent-deep">
      <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
        <ExpressionFace kind="smile" className="absolute top-16 left-[4%] size-24 -rotate-12 opacity-20" title="" />
        <ExpressionFace kind="scream" className="absolute bottom-20 left-[10%] size-16 rotate-6 opacity-20" title="" />
        <ExpressionFace kind="sad" className="absolute top-24 left-[44%] size-14 rotate-12 opacity-15" title="" />
        <ExpressionFace kind="angry" className="absolute bottom-10 left-[38%] size-20 -rotate-6 opacity-15" title="" />
      </div>

      <div className="relative mx-auto grid max-w-[1360px] items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:py-32">
        <div>
          <p className="font-mono text-xs font-medium tracking-[0.18em] text-accent-soft">YOUR NEXT REACTION STARTS HERE</p>
          <h2 id="download-title" className="mt-4 font-display text-[clamp(44px,7vw,96px)] leading-[0.92] font-bold tracking-[-0.03em] text-ink">
            READY TO MAKE A FACE?
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-2">
            Download Reaction Paper, challenge yourself, compete with your friends, and turn your most memorable
            reactions into something worth keeping.
          </p>
        </div>

        <div className="space-y-4">
        <div className="rounded-3xl border border-accent/30 bg-bg p-6 sm:p-8">
          <div className="flex items-center gap-4">
            <LogoMark size={56} />
            <div className="min-w-0">
              <p className="font-display text-xl font-bold text-ink">Reaction Paper</p>
              <p className="flex items-center gap-1.5 text-sm text-ink-2">
                <WindowsIcon className="size-3.5" /> Windows Desktop Application
              </p>
            </div>
            <span
              className={`ml-auto rounded-full px-3 py-1 font-mono text-[10px] font-bold tracking-wider whitespace-nowrap ${
                ready ? 'bg-success/15 text-success' : 'bg-warning/15 text-warning'
              }`}
            >
              {ready ? 'AVAILABLE' : 'UNAVAILABLE'}
            </span>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-line py-5">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-xs text-muted">{f.label}</dt>
                <dd className="mt-0.5 text-sm text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>

          <DownloadButton label="Download Reaction Paper" size="lg" fullWidth className="mt-6" />

          {!ready && (
            <p className="mt-3 flex items-start gap-2 text-xs text-ink-2">
              <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
              The Windows download is currently unavailable.
            </p>
          )}
          {ready && DOWNLOAD_CONFIG.signed === false && (
            <p className="mt-3 flex items-start gap-2 text-xs text-warning">
              <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
              This build is not code-signed, so Windows may show a security notice when you open it.
            </p>
          )}

          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {links.map((l) => (
              <li key={l.label}>
                <SiteLink href={l.href} onNavigate={onNavigate} className="inline-flex items-center gap-1 text-ink-2 hover:text-ink">
                  {l.label} <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </SiteLink>
              </li>
            ))}
            {DOWNLOAD_CONFIG.sha256 && (
              <li>
                <button type="button" onClick={() => setShowSum((s) => !s)} aria-expanded={showSum} className="inline-flex items-center gap-1 text-ink-2 hover:text-ink">
                  <Hash className="size-3.5" aria-hidden="true" /> View SHA-256 Checksum
                </button>
              </li>
            )}
          </ul>
          {showSum && DOWNLOAD_CONFIG.sha256 && (
            <code className="mt-3 block rounded-lg bg-card p-3 font-mono text-xs break-all text-ink">{DOWNLOAD_CONFIG.sha256}</code>
          )}
        </div>
        <AndroidCard />
        </div>
      </div>
    </section>
  )
}

/** The Android download, secondary to Windows: same rules, its own config. */
function AndroidCard() {
  const ready = isAndroidReady()
  const meta = [
    ANDROID_CONFIG.playStoreUrl ? 'Google Play' : 'APK',
    ANDROID_CONFIG.minimumOs,
    ANDROID_CONFIG.version,
    ANDROID_CONFIG.fileSize,
  ].filter(Boolean)
  return (
    <div className="rounded-3xl border border-line bg-bg p-6 sm:p-8">
      <div className="flex items-center gap-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-success/15 text-success">
          <AndroidIcon className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="font-display text-lg font-bold text-ink">Reaction Paper for Android</p>
          <p className="text-sm text-ink-2">{ready ? meta.join(' · ') : 'Phones and tablets with a front camera'}</p>
        </div>
        <span
          className={`ml-auto rounded-full px-3 py-1 font-mono text-[10px] font-bold tracking-wider whitespace-nowrap ${
            ready ? 'bg-success/15 text-success' : 'bg-warning/15 text-warning'
          }`}
        >
          {ready ? 'AVAILABLE' : 'UNAVAILABLE'}
        </span>
      </div>
      <DownloadButton platform="android" variant="secondary" fullWidth className="mt-5" />
      {ready && !ANDROID_CONFIG.playStoreUrl && (
        <p className="mt-3 flex items-start gap-2 text-xs text-ink-2">
          <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          Installing an APK may ask you to allow installs from your browser for this one file. You can turn that
          permission off again afterwards.
        </p>
      )}
    </div>
  )
}
