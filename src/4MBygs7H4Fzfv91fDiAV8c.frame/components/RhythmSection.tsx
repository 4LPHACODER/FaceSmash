import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { FileAudio, Music2, VolumeX } from 'lucide-react'

import { ExpressionFace } from '../../shared/components/rp/ExpressionFace'
import { SectionHeading } from '../../shared/components/rp/SectionHeading'
import { EXPRESSION_BY_ID, type ExpressionId } from '../../shared/config/product'

const CUES: ExpressionId[] = ['smile', 'smile', 'scream', 'sad', 'angry', 'scream', 'smile', 'angry']
const BAR_HEIGHTS = [28, 52, 40, 76, 60, 90, 44, 70, 34, 82, 56, 64, 38, 88, 48, 72, 30, 58, 80, 42, 66, 36, 84, 50, 62, 40, 74, 46]

export function RhythmSection() {
  const reduce = useReducedMotion()
  return (
    <section id="rhythm" aria-labelledby="rhythm-title" className="relative scroll-mt-20 overflow-hidden py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1360px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            id="rhythm-title"
            eyebrow="FEEL THE BEAT"
            title="React to the Rhythm."
            intro="When the beat changes, your challenge changes. Keep up with the rhythm, perform the requested facial expressions, and let the camera capture your most memorable reactions."
          />
          <p className="mt-5 max-w-xl text-ink-2">
            Rhythm Mode is built around music you import yourself — including your own recording of a track like
            Witch Doctor.
          </p>

          <dl className="mt-8 grid max-w-md grid-cols-[auto_1fr] items-center gap-x-5 gap-y-3 rounded-2xl border border-line bg-card p-5">
            <div className="row-span-3 flex size-16 items-center justify-center rounded-xl bg-accent-deep text-accent-soft">
              <Music2 className="size-7" aria-hidden="true" />
            </div>
            <div className="flex gap-2 text-sm">
              <dt className="w-14 text-muted">Track</dt>
              <dd className="font-display font-semibold text-ink">Witch Doctor</dd>
            </div>
            <div className="flex gap-2 text-sm">
              <dt className="w-14 text-muted">Mode</dt>
              <dd className="text-ink">Rhythm Challenge</dd>
            </div>
            <div className="flex gap-2 text-sm">
              <dt className="w-14 text-muted">Status</dt>
              <dd className="flex items-center gap-1.5 text-ink">
                <FileAudio className="size-3.5 text-cyan" aria-hidden="true" /> User-imported audio
              </dd>
            </div>
          </dl>
          <p className="mt-4 flex items-center gap-2 text-xs text-muted">
            <VolumeX className="size-3.5" aria-hidden="true" />
            This page plays no audio. No music is distributed with the website.
          </p>
        </div>

        <figure className="relative rounded-3xl border border-line bg-bg-2 p-5 sm:p-8" aria-label="Decorative rhythm visualization">
          <div className="flex items-center justify-between font-mono text-[11px] text-ink-2">
            <span className="tracking-[0.16em]">BEAT 24 / 64</span>
            <span className="rounded-md bg-smile/15 px-2 py-1 font-bold text-smile">×3 MULTIPLIER</span>
          </div>

          <div className="mt-6 flex h-36 items-end gap-[3px] sm:gap-1" aria-hidden="true">
            {BAR_HEIGHTS.map((h, i) => (
              <motion.span
                key={i}
                className={`flex-1 rounded-t-sm ${i === 9 || i === 13 ? 'bg-accent' : 'bg-elevated'}`}
                style={{ height: `${h}%`, originY: 1 }}
                animate={reduce ? undefined : { scaleY: [1, 0.55, 1] }}
                transition={{ duration: 1.2, delay: (i % 6) * 0.1, repeat: Infinity, ease: 'easeInOut' }}
              />
            ))}
          </div>

          <div className="relative mt-8" aria-hidden="true">
            <div className="h-1 rounded-full bg-elevated">
              <div className="h-full w-[38%] rounded-full bg-accent" />
            </div>
            <div className="absolute inset-x-0 -top-1.5 flex justify-between">
              {CUES.map((_, i) => (
                <span key={i} className={`size-4 rounded-full border-2 border-bg-2 ${i < 3 ? 'bg-accent' : 'bg-line'}`} />
              ))}
            </div>
          </div>

          <ol className="mt-6 grid grid-cols-4 gap-2 sm:grid-cols-8">
            {CUES.map((k, i) => {
              const e = EXPRESSION_BY_ID[k]
              const now = i === 3
              return (
                <li
                  key={i}
                  className={`flex flex-col items-center gap-1 rounded-xl border px-1 py-2 ${i < 3 ? 'opacity-40' : ''}`}
                  style={{ borderColor: now ? e.color : '#2A3142', backgroundColor: now ? `${e.color}1a` : undefined }}
                >
                  <motion.div
                    animate={now && !reduce ? { scale: [1, 1.12, 1] } : undefined}
                    transition={{ duration: 0.3, repeat: Infinity, repeatDelay: 0.6 }}
                  >
                    <ExpressionFace kind={k} className="size-8" />
                  </motion.div>
                  <span className="font-mono text-[9px] text-ink-2">{e.label.toUpperCase()}</span>
                </li>
              )
            })}
          </ol>

          <div className="mt-6 flex items-end justify-between border-t border-line pt-5">
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] text-ink-2">NEXT BEAT IN</p>
              <p className="font-mono text-3xl font-bold text-ink">0.42s</p>
            </div>
            <div className="text-right">
              <p className="font-mono text-[10px] tracking-[0.16em] text-ink-2">NOW</p>
              <p className="font-display text-3xl font-bold text-sad">SAD</p>
            </div>
          </div>
          <figcaption className="mt-4 text-xs text-muted">Silent, illustrative visualization.</figcaption>
        </figure>
      </div>
    </section>
  )
}
