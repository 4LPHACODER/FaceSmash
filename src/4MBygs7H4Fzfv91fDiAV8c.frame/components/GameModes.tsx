import React, { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Check, Flag, Heart, Timer, User, Users } from 'lucide-react'

import { ExpressionFace } from '../../shared/components/rp/ExpressionFace'
import { SectionHeading } from '../../shared/components/rp/SectionHeading'
import { SiteLink } from '../../shared/components/rp/SiteLink'
import type { ExpressionId } from '../../shared/config/product'
import type { Navigate } from '../../shared/lib/navigate'

type ModeId = 'solo' | 'race' | 'survival'

const MODES: {
  id: ModeId
  name: string
  label: string
  heading: string
  players: string
  color: string
  icon: typeof User
  description: string
  features: string[]
}[] = [
  {
    id: 'solo',
    name: 'Single Player',
    label: 'SOLO EXPERIENCE',
    heading: 'YOU VS. THE CLOCK.',
    players: '1 player',
    color: '#22D3EE',
    icon: User,
    description:
      'Challenge yourself, improve your reaction timing, build expression streaks, and create your own collection of memorable Reaction Papers.',
    features: ['One player', 'Randomized facial challenges', 'Individual scoring', 'Speed bonuses', 'Personal reaction gallery', 'Individual A4 PDF'],
  },
  {
    id: 'race',
    name: 'Reaction Race',
    label: 'LOCAL MULTIPLAYER',
    heading: 'FASTEST FACE WINS.',
    players: '2–4 players',
    color: '#8B5CF6',
    icon: Users,
    description:
      'Compete with your friends in synchronized facial expression challenges. React quickly and accurately to earn the highest score.',
    features: ['Two to four players', 'Shared webcam', 'Synchronized challenges', 'Individual scores', 'Live rankings', 'Winner declaration'],
  },
  {
    id: 'survival',
    name: 'Reaction Survival',
    label: 'SURVIVAL MODE',
    heading: 'LAST FACE STANDING.',
    players: '2–4 players',
    color: '#F43F5E',
    icon: Heart,
    description:
      'Start with limited lives and survive increasingly challenging facial expression rounds. Every missed reaction brings you closer to elimination.',
    features: ['Two to four players', 'Survival lives', 'Progressive difficulty', 'Player elimination', 'Competitive rankings', 'Final winner'],
  },
]

export function GameModes({ onNavigate }: { onNavigate?: Navigate }) {
  const [selected, setSelected] = useState<ModeId>('solo')
  const panel = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const mode = MODES.find((m) => m.id === selected)!

  const explore = (id: ModeId) => {
    setSelected(id)
    window.setTimeout(() => {
      const r = panel.current?.getBoundingClientRect()
      if (r && (r.top < 80 || r.bottom > window.innerHeight)) panel.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' })
    }, 30)
  }

  return (
    <section id="game-modes" aria-labelledby="modes-title" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <SectionHeading id="modes-title" eyebrow="GAME MODES" title="Play Your Way." />

        <ul className="mt-14 grid gap-4 md:grid-cols-3">
          {MODES.map((m) => {
            const on = m.id === selected
            return (
              <li
                key={m.id}
                className="flex flex-col overflow-hidden rounded-3xl border-2 bg-card transition-[border-color] duration-200 ease-out"
                style={{ borderColor: on ? m.color : '#2A3142' }}
              >
                <ModeArt id={m.id} color={m.color} />
                <div className="flex flex-1 flex-col p-6">
                  <p className="flex items-center justify-between font-mono text-[11px] font-medium tracking-[0.14em]" style={{ color: m.color }}>
                    {m.label}
                    <span className="flex items-center gap-1 text-ink-2">
                      <m.icon className="size-3.5" aria-hidden="true" />
                      {m.players}
                    </span>
                  </p>
                  <h3 className="mt-3 font-display text-3xl leading-[1.02] font-bold tracking-tight text-ink">{m.heading}</h3>
                  <p className="mt-1 mb-6 text-sm text-ink-2">{m.name}</p>
                  <button
                    type="button"
                    onClick={() => explore(m.id)}
                    aria-controls="mode-detail"
                    aria-pressed={on}
                    className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-5 text-left text-sm font-semibold whitespace-nowrap text-ink transition-colors duration-150 hover:text-accent-soft"
                  >
                    Explore {m.name}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </li>
            )
          })}
        </ul>

        <div ref={panel} id="mode-detail" aria-live="polite" className="mt-4 overflow-hidden rounded-3xl border border-line bg-bg-2">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={mode.id}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr]"
            >
              <div>
                <p className="font-mono text-[11px] tracking-[0.14em]" style={{ color: mode.color }}>
                  {mode.name.toUpperCase()} · {mode.players.toUpperCase()}
                </p>
                <p className="mt-3 font-display text-2xl font-bold text-ink sm:text-3xl">{mode.heading}</p>
                <p className="mt-4 max-w-xl leading-relaxed text-ink-2">{mode.description}</p>
                <SiteLink
                  href="/#download"
                  onNavigate={onNavigate}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent-soft hover:text-ink"
                >
                  Get the game to play {mode.name} <ArrowRight className="size-4" aria-hidden="true" />
                </SiteLink>
              </div>
              <ul className="grid content-start gap-x-6 gap-y-3 sm:grid-cols-2">
                {mode.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 border-b border-line pb-3 text-ink">
                    <Check className="size-4 shrink-0" style={{ color: mode.color }} aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

function ModeArt({ id, color }: { id: ModeId; color: string }) {
  const faces: ExpressionId[] = ['smile', 'scream', 'angry', 'sad']
  return (
    <div className="relative flex h-44 items-center justify-center overflow-hidden border-b border-line bg-bg-2" aria-hidden="true">
      {id === 'solo' && (
        <div className="relative flex size-32 items-center justify-center">
          <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
            <circle cx="50" cy="50" r="46" fill="none" stroke="#2A3142" strokeWidth="5" />
            <circle cx="50" cy="50" r="46" fill="none" stroke={color} strokeWidth="5" strokeDasharray="289" strokeDashoffset="90" strokeLinecap="round" />
          </svg>
          <ExpressionFace kind="smile" className="size-20" />
          <Timer className="absolute -top-1 -right-1 size-7 rounded-full bg-bg-2 p-1" style={{ color }} />
        </div>
      )}
      {id === 'race' && (
        <div className="w-full space-y-2 px-8">
          {faces.map((k, i) => (
            <div key={k} className="relative h-7 rounded-full bg-elevated">
              <div className="absolute top-1/2 -translate-y-1/2" style={{ left: `${[62, 78, 45, 30][i]}%` }}>
                <ExpressionFace kind={k} className="size-7" />
              </div>
            </div>
          ))}
          <Flag className="absolute top-5 right-5 size-6" style={{ color }} />
        </div>
      )}
      {id === 'survival' && (
        <div className="flex flex-col items-center gap-4">
          <div className="flex gap-3">
            {faces.map((k, i) => (
              <div key={k} className={`relative ${i === 3 ? 'opacity-30 grayscale' : ''}`}>
                <ExpressionFace kind={k} className="size-12" />
                {i === 3 && <span className="absolute inset-0 flex items-center justify-center font-display text-3xl font-bold text-error">✕</span>}
              </div>
            ))}
          </div>
          <div className="flex gap-1.5">
            {[0, 1, 2].map((h) => (
              <Heart key={h} className="size-5" style={{ color, fill: h < 2 ? color : 'transparent' }} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
