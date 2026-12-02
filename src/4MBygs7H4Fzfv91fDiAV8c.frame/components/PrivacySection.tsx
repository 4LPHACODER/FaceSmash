import React from 'react'
import { ArrowRight, CameraOff, CloudOff, Cpu, FolderLock, Lock, ShieldCheck, Trash2, UserCheck, Users } from 'lucide-react'

import { SectionHeading } from '../../shared/components/rp/SectionHeading'
import { SiteLink } from '../../shared/components/rp/SiteLink'
import type { Navigate } from '../../shared/lib/navigate'

const POINTS = [
  { icon: Cpu, text: 'AI facial expression processing occurs locally.' },
  { icon: UserCheck, text: 'Photographs require appropriate consent.' },
  { icon: CameraOff, text: 'Raw webcam video is not stored by default.' },
  { icon: ShieldCheck, text: 'Players can participate without authorizing photograph capture.' },
  { icon: FolderLock, text: 'Generated Reaction Papers are stored locally.' },
  { icon: Trash2, text: 'Players can manage and delete application-managed photographs.' },
  { icon: Users, text: 'Multiplayer group report photographs require appropriate consent.' },
  { icon: Lock, text: 'No unnecessary facial identity recognition.' },
  { icon: CloudOff, text: 'No automatic cloud upload of facial images.' },
]

export function PrivacySection({ onNavigate }: { onNavigate?: Navigate }) {
  return (
    <section id="privacy" aria-labelledby="privacy-title" className="scroll-mt-20 border-t border-line bg-bg-2 py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1360px] gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <div className="mb-8 flex size-20 items-center justify-center rounded-3xl border border-success/40 bg-success/10 text-success">
            <ShieldCheck className="size-10" aria-hidden="true" />
          </div>
          <SectionHeading
            id="privacy-title"
            eyebrow="PRIVACY & OFFLINE PROCESSING"
            title="Your Face. Your Data. Your Control."
            intro="Reaction Paper is designed so your face stays on your computer. These are the intended privacy behaviours of the desktop game."
          />
          <SiteLink
            href="/privacy"
            onNavigate={onNavigate}
            className="mt-8 inline-flex items-center gap-2 font-semibold text-accent-soft hover:text-ink"
          >
            Read the Privacy Policy <ArrowRight className="size-4" aria-hidden="true" />
          </SiteLink>
        </div>

        <ul className="grid content-start gap-x-8 sm:grid-cols-2">
          {POINTS.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-start gap-4 border-t border-line py-5">
              <Icon className="mt-0.5 size-5 shrink-0 text-cyan" aria-hidden="true" />
              <span className="leading-relaxed text-ink">{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
