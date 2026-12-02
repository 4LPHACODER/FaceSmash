import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Camera, CheckCircle2, Image, ScanFace, SlidersHorizontal, Trophy, Info } from 'lucide-react'

import { SectionHeading } from '../../shared/components/rp/SectionHeading'

const PIPELINE = [
  { icon: Camera, label: 'Webcam Input' },
  { icon: ScanFace, label: 'Facial Landmark Detection' },
  { icon: SlidersHorizontal, label: 'Expression Feature Analysis' },
  { icon: CheckCircle2, label: 'Gesture Validation' },
  { icon: Trophy, label: 'Gameplay Scoring' },
  { icon: Image, label: 'Reaction Capture' },
]

const STACK = [
  { name: 'Python', role: 'The game’s core language, tying vision, gameplay and reports together.' },
  { name: 'MediaPipe', role: 'Facial landmark and expression-related feature extraction.' },
  { name: 'OpenCV', role: 'Real-time webcam and image processing.' },
  { name: 'NumPy', role: 'Fast numeric work on landmark coordinates and feature values.' },
  { name: 'PySide6', role: 'Responsive native desktop game interface.' },
  { name: 'ReportLab', role: 'Personalized A4 PDF generation.' },
  { name: 'SQLite', role: 'Local game history and application data.' },
]

export function TechnologySection() {
  const reduce = useReducedMotion()
  return (
    <section id="technology" aria-labelledby="tech-title" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <SectionHeading
          id="tech-title"
          eyebrow="THE TECHNOLOGY BEHIND THE FUN"
          title="Powered by Computer Vision. Built for Play."
          intro="Every frame takes the same local path through the game — from your camera to a score and, with permission, a photograph."
        />

        <div className="relative mt-14">
          <div className="absolute top-8 right-[8%] left-[8%] hidden h-px bg-line lg:block" aria-hidden="true">
            {!reduce && (
              <motion.span
                className="absolute -top-[3px] size-[7px] rounded-full bg-cyan"
                animate={{ left: ['0%', '100%'] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'linear' }}
              />
            )}
          </div>
        <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6 lg:gap-0">
          {PIPELINE.map((p, i) => (
            <li key={p.label} className="relative flex items-center gap-4 rounded-xl border border-line bg-card p-4 lg:flex-col lg:border-0 lg:bg-transparent lg:p-0 lg:text-center">
              <span className="relative z-10 flex size-16 shrink-0 items-center justify-center rounded-2xl border border-line bg-bg-2 text-cyan lg:mx-auto">
                <p.icon className="size-6" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-mono text-[10px] text-muted">STEP {i + 1}</span>
                <span className="block font-display font-semibold text-ink lg:mt-1 lg:px-2">{p.label}</span>
              </span>
            </li>
          ))}
        </ol>
        </div>

        <div className="mt-20 grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <h3 className="font-display text-2xl font-bold text-ink">The stack</h3>
            <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-ink-2">
              <Info className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden="true" />
              Recognition is not perfect. How well a gesture is recognized varies with lighting, webcam quality, facial
              positioning, and how the gesture is performed.
            </p>
          </div>
          <dl className="grid gap-x-10 sm:grid-cols-2">
            {STACK.map((s) => (
              <div key={s.name} className="border-t border-line py-4">
                <dt className="font-mono text-sm font-bold text-ink">{s.name}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-ink-2">{s.role}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
