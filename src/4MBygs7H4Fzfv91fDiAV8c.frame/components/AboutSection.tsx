import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Brain, Camera, Gamepad2, Trophy, Users } from 'lucide-react'

import { ExpressionFace } from '../../shared/components/rp/ExpressionFace'
import { SectionHeading } from '../../shared/components/rp/SectionHeading'
import { EXPRESSIONS } from '../../shared/config/product'

const PILLARS = [
  { icon: Brain, label: 'Artificial intelligence' },
  { icon: Users, label: 'Human interaction' },
  { icon: Gamepad2, label: 'Entertainment' },
  { icon: Camera, label: 'Photography' },
  { icon: Trophy, label: 'Competitive gameplay' },
]

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1360px] items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1fr_1fr]">
        <div>
          <SectionHeading id="about-title" eyebrow="ABOUT REACTION PAPER" title="Not Just a Game. A Reaction Experience." />
          <div className="mt-6 max-w-xl space-y-4 text-base leading-relaxed text-ink-2 sm:text-lg">
            <p>
              Reaction Paper combines artificial intelligence, computer vision, music, and competitive gameplay into a
              unique interactive experience. Using your webcam, the game challenges you to perform different facial
              expressions before time runs out.
            </p>
            <p>
              Whether you are playing alone or competing with friends, every reaction becomes part of your personal
              gaming experience. With permission, the game captures your facial expressions and transforms them into
              personalized, downloadable Reaction Papers.
            </p>
          </div>
          <ul className="mt-8 flex flex-wrap gap-2">
            {PILLARS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 rounded-full border border-line px-3.5 py-2 text-sm text-ink">
                <Icon className="size-4 text-accent-soft" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>
        <RecognitionDiagram />
      </div>
    </section>
  )
}

/** Webcam → face mesh → four expression outputs, joined by recognition lines. */
function RecognitionDiagram() {
  const reduce = useReducedMotion()
  return (
    <figure className="relative" aria-label="Illustration: the webcam image is mapped to facial landmarks, then matched against four expressions">
      <div className="relative grid grid-cols-[1fr_auto] items-center gap-6 sm:gap-10">
        <div className="relative rounded-2xl border border-line bg-bg-2 p-4">
          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-ink-2">
            <span className="flex items-center gap-1.5"><Camera className="size-3.5" aria-hidden="true" /> WEBCAM</span>
            <span className="text-cyan">468 LANDMARKS</span>
          </div>
          <div className="relative mt-3 aspect-square overflow-hidden rounded-xl bg-[#0d1019]">
            <FaceMesh animate={!reduce} />
          </div>
          <p className="mt-3 font-mono text-[10px] text-muted">Illustrative visualization</p>
        </div>

        <ul className="relative flex flex-col gap-3">
          {EXPRESSIONS.map((e, i) => (
            <motion.li
              key={e.id}
              initial={reduce ? false : { opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.25, delay: 0.1 + i * 0.05, ease: [0.23, 1, 0.32, 1] }}
              className="relative flex items-center gap-3 rounded-xl border bg-card py-2 pr-4 pl-2"
              style={{ borderColor: `${e.color}66` }}
            >
              <span className="absolute top-1/2 -left-6 h-px w-6 sm:-left-10 sm:w-10" style={{ backgroundColor: `${e.color}88` }} aria-hidden="true" />
              <ExpressionFace kind={e.id} className="size-9 sm:size-11" />
              <span className="font-display text-sm font-semibold sm:text-base" style={{ color: e.color }}>
                {e.label}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </figure>
  )
}

function FaceMesh({ animate }: { animate: boolean }) {
  const pts = MESH_POINTS
  return (
    <svg viewBox="0 0 200 200" className="absolute inset-0 size-full" aria-hidden="true">
      <ellipse cx="100" cy="104" rx="58" ry="74" fill="#1a1f2e" />
      <g stroke="#22D3EE" strokeWidth="0.6" opacity="0.45">
        {MESH_LINES.map(([a, b], i) => (
          <line key={i} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} />
        ))}
      </g>
      {pts.map(([x, y], i) => (
        <motion.circle
          key={i}
          cx={x}
          cy={y}
          r="1.8"
          fill="#22D3EE"
          animate={animate ? { opacity: [0.4, 1, 0.4] } : undefined}
          transition={{ duration: 2.4, delay: (i % 7) * 0.15, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
      <motion.rect
        x="36"
        width="128"
        height="2"
        fill="#8B5CF6"
        opacity="0.8"
        animate={animate ? { y: [40, 170, 40] } : { y: 104 }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  )
}

const MESH_POINTS: [number, number][] = [
  [100, 34], [72, 44], [128, 44], [54, 70], [146, 70], [48, 104], [152, 104], [56, 140], [144, 140], [74, 166], [126, 166], [100, 176],
  [70, 78], [84, 74], [116, 74], [130, 78], [74, 92], [86, 92], [114, 92], [126, 92],
  [100, 96], [92, 118], [108, 118], [100, 122], [80, 140], [100, 134], [120, 140], [100, 148],
]

const MESH_LINES: [number, number][] = [
  [0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 6], [5, 7], [6, 8], [7, 9], [8, 10], [9, 11], [10, 11],
  [12, 13], [14, 15], [16, 17], [18, 19], [12, 16], [13, 17], [14, 18], [15, 19],
  [17, 20], [18, 20], [20, 21], [20, 22], [21, 23], [22, 23], [24, 25], [25, 26], [24, 27], [26, 27],
  [21, 24], [22, 26], [1, 12], [2, 15], [3, 16], [4, 19], [5, 24], [6, 26], [27, 11], [0, 20],
]
