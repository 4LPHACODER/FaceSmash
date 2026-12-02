import React, { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Plus } from 'lucide-react'

import { SectionHeading } from '../../shared/components/rp/SectionHeading'
import { DOWNLOAD_CONFIG, isAndroidReady, isDownloadReady } from '../../shared/config/download'
import { PRODUCT } from '../../shared/config/product'

const FAQS: { q: string; a: string }[] = [
  {
    q: 'What is Reaction Paper?',
    a: 'Reaction Paper is an AI-powered facial expression party game that challenges players to perform different gestures through a webcam.',
  },
  {
    q: 'How does the AI work?',
    a: 'The game uses computer vision and facial expression-related features to evaluate whether the requested visible gesture has been performed.',
  },
  { q: 'Do I need a webcam?', a: 'Yes. A compatible webcam is required for the desktop game’s facial expression recognition features.' },
  { q: 'Can I play with friends?', a: 'The local multiplayer experience is designed for two to four players using a shared webcam.' },
  { q: 'What facial expressions are supported?', a: 'Smile, Sad, Scream, and Angry.' },
  {
    q: 'Does the game require an internet connection?',
    a: 'The application is designed to process facial expressions locally. Downloading the application or obtaining missing resources may initially require internet access.',
  },
  { q: 'What is a Reaction Paper?', a: 'A personalized A4 PDF containing authorized reaction photographs and gameplay results.' },
  { q: 'Can I print my Reaction Paper?', a: 'Yes. The report layouts are designed for standard A4 paper.' },
  { q: 'Can I use my own music?', a: 'The intended Rhythm Mode supports compatible locally imported audio recordings.' },
  {
    q: 'Does Reaction Paper record my webcam video?',
    a: 'The application is designed to process camera frames locally without storing raw video by default. Optional facial photograph capture is controlled through consent.',
  },
  { q: 'Do I need to install Python?', a: 'A verified standalone Windows distribution includes the required application runtime.' },
  {
    q: 'Is Reaction Paper free?',
    a: PRODUCT.pricing ?? 'Pricing and licensing details will be published by the project owner before release.',
  },
  {
    q: 'What if my facial expression is not recognized?',
    a: 'Improve room lighting, position your face clearly within the webcam view, and follow the game’s expression guidance or calibration feature.',
  },
  {
    q: 'What platforms are supported?',
    a: platformAnswer(),
  },
]

function platformAnswer() {
  const live = [
    isDownloadReady() ? `${DOWNLOAD_CONFIG.platform} (${DOWNLOAD_CONFIG.architecture})` : null,
    isAndroidReady() ? 'Android' : null,
  ].filter(Boolean)
  const soon = [!isDownloadReady() ? 'Windows 10 and 11 (64-bit)' : null, !isAndroidReady() ? 'Android' : null].filter(Boolean)
  const parts = []
  if (live.length) parts.push(`Reaction Paper is available for ${live.join(' and ')}.`)
  if (soon.length) parts.push(`The ${soon.join(' and ')} download is currently unavailable.`)
  parts.push('There are no macOS, Linux or iOS versions.')
  return parts.join(' ')
}

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0)
  const reduce = useReducedMotion()
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1360px] gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.6fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="faq-title" eyebrow="FAQ" title="Questions, answered." />
        </div>
        <ul className="border-t border-line">
          {FAQS.map((f, i) => {
            const on = open === i
            return (
              <li key={f.q} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={on}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(on ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left font-display text-lg font-semibold text-ink"
                  >
                    {f.q}
                    <Plus
                      className={`size-5 shrink-0 text-accent-soft transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${on ? 'rotate-45' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      id={`faq-a-${i}`}
                      role="region"
                      aria-labelledby={`faq-q-${i}`}
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-6 leading-relaxed text-ink-2">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
