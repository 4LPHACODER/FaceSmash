import React from 'react'
import { ArrowUpRight } from 'lucide-react'

import { DocPage } from '../shared/components/rp/DocPage'
import { SiteLink } from '../shared/components/rp/SiteLink'
import { SOCIAL_LINKS } from '../shared/config/product'
import type { Navigate } from '../shared/lib/navigate'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function Support(props: Props) {
  const { onNavigate } = { ...args, ...props }
  const github = SOCIAL_LINKS.find((s) => s.id === 'github')?.url

  return (
    <DocPage
      eyebrow="SUPPORT & TROUBLESHOOTING"
      title="Something not reacting?"
      intro="Most problems come down to the camera, the light, or the package. Start with the issue that matches yours."
      onNavigate={onNavigate}
    >
      <div className="grid gap-12 lg:grid-cols-[1fr_340px]">
        <dl>
          {ISSUES.map((i) => (
            <div key={i.q} className="grid gap-3 border-t border-line py-7 lg:grid-cols-[300px_1fr] lg:gap-10">
              <dt className="font-display text-lg font-bold text-ink">{i.q}</dt>
              <dd>
                <ul className="list-disc space-y-2 pl-5 leading-relaxed text-ink-2">
                  {i.a.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
        <aside className="space-y-3 lg:pt-7">
          <h2 className="font-display text-lg font-bold text-ink">More help</h2>
          {[
            { label: 'Installation Guide', href: '/installation-guide' },
            { label: 'System Requirements', href: '/system-requirements' },
            { label: 'FAQ', href: '/#faq' },
          ].map((l) => (
            <SiteLink
              key={l.href}
              href={l.href}
              onNavigate={onNavigate}
              className="flex items-center justify-between rounded-xl border border-line px-4 py-3.5 text-ink hover:bg-card"
            >
              {l.label} <ArrowUpRight className="size-4 text-ink-2" aria-hidden="true" />
            </SiteLink>
          ))}
          {github && (
            <a
              href={`${github}/issues`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-line px-4 py-3.5 text-ink hover:bg-card"
            >
              Report an issue on GitHub <ArrowUpRight className="size-4 text-ink-2" aria-hidden="true" />
            </a>
          )}
        </aside>
      </div>
    </DocPage>
  )
}

export const args = {}

const ISSUES = [
  {
    q: 'My expression is not recognized',
    a: [
      'Improve the room lighting so your face is evenly lit from the front.',
      'Position your face clearly and fully within the webcam view.',
      'Exaggerate the gesture and follow the in-game expression guidance or calibration.',
    ],
  },
  {
    q: 'The webcam is not detected',
    a: [
      'Close other apps that may be using the camera (video calls, recorders).',
      'Check Windows Settings → Privacy & security → Camera and allow desktop apps to use it.',
      'Select the correct camera in the game’s setup screen.',
    ],
  },
  {
    q: 'The game won’t start from a ZIP',
    a: [
      'Extract the entire folder first — do not run ReactionPaper.exe from inside the ZIP.',
      'Keep every file in the extracted folder together.',
    ],
  },
  {
    q: 'Windows shows a security notice',
    a: [
      'Read the notice and confirm the file came from this website.',
      'Keep Windows Defender and SmartScreen on; the game never needs them disabled.',
    ],
  },
  {
    q: 'Multiplayer players are missed',
    a: ['Step back so every player fits in frame.', 'Leave space between players and avoid backlighting from windows.'],
  },
]
