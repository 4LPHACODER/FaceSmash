import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Download, FileText, ScanFace, SlidersHorizontal } from 'lucide-react'

import { SectionHeading } from '../../shared/components/rp/SectionHeading'

const STEPS = [
  { n: '01', title: 'Download', icon: Download, color: '#22D3EE', body: 'Download the Windows version of Reaction Paper and launch the application.' },
  {
    n: '02',
    title: 'Set Up',
    icon: SlidersHorizontal,
    color: '#8B5CF6',
    body: 'Select Single Player or Multiplayer, configure your webcam, choose a difficulty, and review photograph capture permissions.',
  },
  { n: '03', title: 'Make a Face', icon: ScanFace, color: '#FBBF24', body: 'Perform the requested Smile, Sad, Scream, or Angry gesture before the countdown expires.' },
  {
    n: '04',
    title: 'Get Your Reaction Paper',
    icon: FileText,
    color: '#F43F5E',
    body: 'Review your captured moments, check your final score, and download your personalized A4 Reaction Paper.',
  },
]

export function HowToPlay() {
  const reduce = useReducedMotion()
  return (
    <section id="how-to-play" aria-labelledby="howto-title" className="scroll-mt-20 border-t border-line bg-bg-2 py-24 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <SectionHeading id="howto-title" eyebrow="HOW TO PLAY" title="From Download to Your First Reaction." />

        <ol className="relative mt-16 grid gap-10 lg:grid-cols-4 lg:gap-8">
          <span className="absolute top-7 bottom-7 left-7 w-px bg-line lg:top-7 lg:right-[12%] lg:bottom-auto lg:left-[7%] lg:h-px lg:w-auto" aria-hidden="true" />
          {STEPS.map((s, i) => (
            <motion.li
              key={s.n}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.28, delay: i * 0.06, ease: [0.23, 1, 0.32, 1] }}
              className="relative grid grid-cols-[56px_1fr] gap-5 lg:grid-cols-1"
            >
              <span
                className="relative z-10 flex size-14 items-center justify-center rounded-2xl border-2 bg-bg"
                style={{ borderColor: s.color, color: s.color }}
              >
                <s.icon className="size-6" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-6xl leading-none font-bold text-elevated lg:text-7xl" aria-hidden="true">
                  {s.n}
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold text-ink">
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.title}
                </h3>
                <p className="mt-2 max-w-xs leading-relaxed text-ink-2">{s.body}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
