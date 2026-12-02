import React from 'react'
import { Check, Info } from 'lucide-react'

import { AndroidIcon, WindowsIcon } from '../../shared/components/rp/Brand'
import { ANDROID_CONFIG } from '../../shared/config/download'
import { SectionHeading } from '../../shared/components/rp/SectionHeading'
import { MEASURED_REQUIREMENTS } from '../../shared/config/product'

const TARGET = [
  'Windows 10 or Windows 11',
  '64-bit architecture',
  'Compatible webcam',
  'Functional display and graphics environment',
  'Sufficient available storage for the game and captured photographs',
]
const RECOMMENDED = [
  'Well-lit environment',
  '720p webcam or better',
  'Sufficient processing performance for real-time computer vision',
  'Additional camera viewing space for multiplayer',
  'Speakers or headphones for Rhythm Mode',
]

export function SystemRequirements() {
  const measured = [
    { label: 'Processor', value: MEASURED_REQUIREMENTS.processor },
    { label: 'Memory', value: MEASURED_REQUIREMENTS.memory },
    { label: 'Graphics', value: MEASURED_REQUIREMENTS.graphics },
    { label: 'Storage', value: MEASURED_REQUIREMENTS.storage },
  ]
  return (
    <section id="requirements" aria-labelledby="req-title" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <SectionHeading id="req-title" eyebrow="SYSTEM REQUIREMENTS" title="Ready to Play?" />

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          <div className="rounded-3xl border border-line bg-card p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <h3 className="flex items-center gap-3 font-display text-2xl font-bold text-ink">
                <WindowsIcon className="size-6 text-cyan" /> Windows
              </h3>
              <span className="rounded-full border border-warning/40 px-3 py-1 font-mono text-[10px] tracking-wider whitespace-nowrap text-warning">
                TARGET PLATFORM
              </span>
            </div>
            <ReqList items={TARGET} />
          </div>
          <div className="rounded-3xl border border-line bg-card p-6 sm:p-8">
            <h3 className="font-display text-2xl font-bold text-ink">Recommended Experience</h3>
            <ReqList items={RECOMMENDED} />
          </div>
          <div className="rounded-3xl border border-line bg-card p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <h3 className="flex items-center gap-3 font-display text-2xl font-bold text-ink">
                <AndroidIcon className="size-6 text-success" /> Android
              </h3>
              <span className="rounded-full border border-warning/40 px-3 py-1 font-mono text-[10px] tracking-wider whitespace-nowrap text-warning">
                TARGET PLATFORM
              </span>
            </div>
            <ReqList
              items={[
                ANDROID_CONFIG.minimumOs ?? 'Minimum Android version to be confirmed',
                'Working front-facing camera',
                'Sufficient storage for the app and captured photographs',
                'Prop the device at face height for steady tracking',
              ]}
            />
          </div>
        </div>

        <div className="mt-4 rounded-3xl border border-dashed border-line p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-lg font-semibold text-ink">Measured hardware requirements</h3>
            <span className="font-mono text-[10px] tracking-wider text-muted">VERIFIED ON TESTED HARDWARE ONLY</span>
          </div>
          <dl className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {measured.map((m) => (
              <div key={m.label}>
                <dt className="text-sm text-ink-2">{m.label}</dt>
                <dd className={`mt-1 font-mono text-sm ${m.value ? 'text-ink' : 'text-muted'}`}>{m.value ?? 'To be confirmed'}</dd>
              </div>
            ))}
          </dl>
        </div>

        <p className="mt-6 flex max-w-3xl items-start gap-2 text-sm text-ink-2">
          <Info className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden="true" />
          No separate Python installation is required for a successfully verified standalone Windows build. Target
          platforms describe what the game is built for; compatibility is confirmed only once a release is tested.
        </p>
      </div>
    </section>
  )
}

function ReqList({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-3">
      {items.map((t) => (
        <li key={t} className="flex items-start gap-3 text-ink">
          <Check className="mt-1 size-4 shrink-0 text-success" aria-hidden="true" />
          {t}
        </li>
      ))}
    </ul>
  )
}
