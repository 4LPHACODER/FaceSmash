import React, { useState } from 'react'
import { AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react'

import { DocPage } from '../shared/components/rp/DocPage'
import { DownloadButton } from '../shared/components/rp/DownloadButton'
import { AndroidIcon } from '../shared/components/rp/Brand'
import { ANDROID_CONFIG, DOWNLOAD_CONFIG, RELEASE_TYPE_LABEL, isDownloadReady, type ReleaseType } from '../shared/config/download'
import type { Navigate } from '../shared/lib/navigate'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function InstallationGuide(props: Props) {
  const { onNavigate } = { ...args, ...props }
  const configured = DOWNLOAD_CONFIG.releaseType
  const [type, setType] = useState<ReleaseType>(configured)
  const steps = STEPS[type]

  return (
    <DocPage
      eyebrow="INSTALLATION GUIDE"
      title="Install Reaction Paper on Windows."
      intro="Follow the steps for the package you downloaded. The tab marked “Current release” matches what this site offers."
      onNavigate={onNavigate}
    >
      <div className="grid gap-12 lg:grid-cols-[1fr_380px]">
        <div>
          <div role="tablist" aria-label="Release type" className="flex flex-wrap gap-2">
            {(Object.keys(STEPS) as ReleaseType[]).map((t) => {
              const on = t === type
              return (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls="install-steps"
                  onClick={() => setType(t)}
                  className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium whitespace-nowrap transition-[background-color,border-color,color] duration-150 ${
                    on ? 'border-accent bg-accent text-white' : 'border-line text-ink-2 hover:text-ink'
                  }`}
                >
                  {RELEASE_TYPE_LABEL[t]}
                  {t === configured && (
                    <span className={`rounded-full px-1.5 py-0.5 font-mono text-[9px] ${on ? 'bg-white/20' : 'bg-accent-deep text-accent-soft'}`}>
                      CURRENT RELEASE
                    </span>
                  )}
                </button>
              )
            })}
          </div>

          <ol id="install-steps" role="tabpanel" className="mt-10">
            {steps.map((s, i) => (
              <li key={s} className="grid grid-cols-[56px_1fr] gap-4 border-t border-line py-6">
                <span className="font-mono text-3xl font-bold text-accent-soft">{String(i + 1).padStart(2, '0')}</span>
                <p className="self-center text-lg text-ink">{s}</p>
              </li>
            ))}
          </ol>
        </div>

        <aside className="space-y-4 lg:pt-14">
          <div className="rounded-2xl border border-line bg-card p-6">
            <h2 className="font-display text-lg font-bold text-ink">Get the game</h2>
            <p className="mt-1 text-sm text-ink-2">
              {isDownloadReady() ? `${RELEASE_TYPE_LABEL[configured]} for Windows ${DOWNLOAD_CONFIG.architecture}.` : 'No release has been published yet.'}
            </p>
            <DownloadButton fullWidth className="mt-5" />
          </div>
          <div className="rounded-2xl border border-line bg-card p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
              <AndroidIcon className="size-5 text-success" /> On Android
            </h2>
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-ink-2">
              {(ANDROID_CONFIG.playStoreUrl ? ANDROID_STORE_STEPS : ANDROID_APK_STEPS).map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <DownloadButton platform="android" variant="secondary" fullWidth className="mt-5" />
          </div>
          <div className="rounded-2xl border border-line p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
              <ShieldAlert className="size-5 text-warning" aria-hidden="true" /> Windows security notices
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-2">
              Windows may show a SmartScreen or security notice for new applications. Read it, check that the file
              came from this website, and only continue if you trust it. Keep Windows Defender and SmartScreen turned
              on — Reaction Paper never needs them disabled.
            </p>
            {DOWNLOAD_CONFIG.signed === false && (
              <p className="mt-3 flex items-start gap-2 text-sm text-warning">
                <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                The current build is not code-signed, so Windows will show an unknown-publisher notice.
              </p>
            )}
            {DOWNLOAD_CONFIG.signed === true && (
              <p className="mt-3 flex items-start gap-2 text-sm text-success">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                The current build is code-signed.
              </p>
            )}
          </div>
        </aside>
      </div>
    </DocPage>
  )
}

export const args = {}

const ANDROID_STORE_STEPS = [
  'Open the Google Play listing from the button below.',
  'Tap Install.',
  'Open Reaction Paper and allow camera access.',
  'Prop your phone at face height and start playing.',
]

const ANDROID_APK_STEPS = [
  'Download ReactionPaper.apk on your phone.',
  'Open the file and review the install prompt. Android may ask you to allow installs from your browser for this file.',
  'Open Reaction Paper and allow camera access.',
  'Prop your phone at face height and start playing.',
]

const STEPS: Record<ReleaseType, string[]> = {
  exe: [
    'Download ReactionPaper.exe.',
    'Open the downloaded application.',
    'Review any operating-system security information.',
    'Configure the webcam.',
    'Select a game mode.',
    'Start playing.',
  ],
  setup: [
    'Download the official Setup EXE.',
    'Open the installation wizard.',
    'Complete installation.',
    'Launch Reaction Paper from its shortcut.',
    'Start playing.',
  ],
  zip: [
    'Download the ZIP archive.',
    'Extract the entire application folder.',
    'Open ReactionPaper.exe inside the extracted folder.',
  ],
}
