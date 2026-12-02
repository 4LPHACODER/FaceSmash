import React, { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Music } from 'lucide-react'

import { SectionHeading } from '../../shared/components/rp/SectionHeading'
import { DIFFICULTIES, type DifficultyId } from '../../shared/config/product'

export function DifficultySection() {
  const [selected, setSelected] = useState<DifficultyId>('normal')
  return (
    <section id="difficulty" aria-labelledby="difficulty-title" className="scroll-mt-20 border-t border-line bg-bg-2 py-24 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <SectionHeading
          id="difficulty-title"
          eyebrow="DIFFICULTY"
          title="How Fast Can You React?"
          intro="Pick a pace to compare. Each level changes how many rounds you play and how quickly the challenges arrive."
        />

        <div role="radiogroup" aria-labelledby="difficulty-title" className="mt-14 grid gap-4 md:grid-cols-3">
          {DIFFICULTIES.map((d) => {
            const on = d.id === selected
            return (
              <button
                key={d.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setSelected(d.id)}
                className="grid grid-rows-[auto_auto_1fr_auto] rounded-3xl border-2 bg-card p-6 text-left transition-[border-color,background-color] duration-200 ease-out hover:bg-elevated/50 sm:p-8"
                style={{ borderColor: on ? d.color : '#2A3142' }}
              >
                <div className="flex items-start justify-between">
                  <span className="font-display text-4xl font-bold tracking-tight" style={{ color: d.color }}>
                    {d.label}
                  </span>
                  <TimerDial color={d.color} intensity={d.intensity} active={on} />
                </div>
                <p className="mt-4 leading-relaxed text-ink-2">{d.blurb}</p>
                <div />
                <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-line pt-5">
                  <div>
                    <dt className="font-mono text-[10px] tracking-[0.16em] text-ink-2">DEFAULT ROUNDS</dt>
                    <dd className="mt-1 font-mono text-3xl font-bold text-ink">{d.rounds}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] tracking-[0.16em] text-ink-2">INTENSITY</dt>
                    <dd className="mt-3 flex gap-1" aria-label={`${d.intensity} of 3`}>
                      {[1, 2, 3].map((n) => (
                        <span
                          key={n}
                          className="h-2.5 flex-1 rounded-full"
                          style={{ backgroundColor: n <= d.intensity ? d.color : '#2A3142' }}
                        />
                      ))}
                    </dd>
                  </div>
                  {d.reactionWindowSeconds !== null && (
                    <div className="col-span-2">
                      <dt className="font-mono text-[10px] tracking-[0.16em] text-ink-2">REACTION WINDOW</dt>
                      <dd className="mt-1 font-mono text-lg text-ink">{d.reactionWindowSeconds}s</dd>
                    </div>
                  )}
                </dl>
              </button>
            )
          })}
        </div>

        <p className="mt-6 flex max-w-3xl items-start gap-2 text-sm text-ink-2">
          <Music className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden="true" />
          In Rhythm Mode, challenge timing can follow the selected audio recording and its beat timeline, so pacing may
          differ from these defaults.
        </p>
      </div>
    </section>
  )
}

/** A stopwatch whose hand sweeps faster at higher intensity. */
function TimerDial({ color, intensity, active }: { color: string; intensity: number; active: boolean }) {
  const reduce = useReducedMotion()
  const spin = active && !reduce
  return (
    <svg viewBox="0 0 48 48" className="size-14" aria-hidden="true">
      <rect x="20" y="2" width="8" height="5" rx="1.5" fill="#2A3142" />
      <circle cx="24" cy="27" r="18" fill="none" stroke="#2A3142" strokeWidth="3" />
      <circle cx="24" cy="27" r="18" fill="none" stroke={color} strokeWidth="3" strokeDasharray={`${intensity * 37} 200`} transform="rotate(-90 24 27)" strokeLinecap="round" />
      <motion.line
        x1="24"
        y1="27"
        x2="24"
        y2="14"
        stroke="#F8FAFC"
        strokeWidth="2.5"
        strokeLinecap="round"
        style={{ originX: '24px', originY: '27px' }}
        animate={spin ? { rotate: 360 } : { rotate: 45 }}
        transition={spin ? { duration: 4.5 / intensity, repeat: Infinity, ease: 'linear' } : { duration: 0.2 }}
      />
      <circle cx="24" cy="27" r="2.5" fill="#F8FAFC" />
    </svg>
  )
}
