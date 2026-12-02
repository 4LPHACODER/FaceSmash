import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Camera, Laptop, Maximize2, Palette, ShieldCheck, Volume2, Zap } from 'lucide-react'

import { ExpressionFace } from '../../shared/components/rp/ExpressionFace'
import { SectionHeading } from '../../shared/components/rp/SectionHeading'
import type { ExpressionId } from '../../shared/config/product'

export function FeatureGrid() {
  return (
    <section id="features" aria-labelledby="features-title" className="scroll-mt-20 border-t border-line bg-bg-2 py-24 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <SectionHeading id="features-title" eyebrow="BUILT DIFFERENT" title="Everything You Need for an Unforgettable Reaction." />

        <div className="mt-14 grid gap-4 lg:grid-cols-12">
          <Tile className="lg:col-span-7 lg:row-span-2" title="AI Facial Expression Recognition" body="Real-time computer vision evaluates performed facial gestures using facial landmarks and expression-related features." large>
            <LandmarkVisual />
          </Tile>
          <Tile className="lg:col-span-5" title="Local Multiplayer" body="Challenge two to four players simultaneously using a shared webcam and independently tracked player slots." large>
            <MultiplayerVisual />
          </Tile>
          <Tile className="lg:col-span-5" title="Offline AI Processing" body="Facial expression processing runs locally on your computer after the required resources are installed.">
            <OfflineVisual />
          </Tile>

          <Tile className="lg:col-span-5" title="Rhythm-Based Gameplay" body="React to changing facial challenges while playing to the rhythm of your selected music.">
            <RhythmVisual />
          </Tile>
          <Tile className="lg:col-span-7" title="Continuous Reaction Capture" body="Capture memorable facial moments throughout gameplay, including successful reactions, failed attempts, and unexpected expressions.">
            <StripVisual />
          </Tile>

          <Tile className="lg:col-span-7" title="Printable Reaction Papers" body="Turn your reactions into personalized, downloadable A4 PDFs featuring photographs, scores, and gameplay results." large>
            <PaperVisual />
          </Tile>
          <Tile className="lg:col-span-5" title="Competitive Scoring" body="Earn points through correct reactions, speed bonuses, and consecutive successful expression streaks.">
            <ScoreVisual />
          </Tile>

          <Tile className="lg:col-span-12" title="Modern Gaming Experience" body="Enjoy responsive interfaces, visual feedback, sound effects, customizable themes, and fullscreen gameplay." horizontal>
            <ModernVisual />
          </Tile>
        </div>
      </div>
    </section>
  )
}

function Tile({
  className = '',
  title,
  body,
  children,
  large = false,
  horizontal = false,
}: {
  className?: string
  title: string
  body: string
  children: React.ReactNode
  large?: boolean
  horizontal?: boolean
}) {
  return (
    <article
      className={`flex min-w-0 overflow-hidden rounded-2xl border border-line bg-card ${
        horizontal ? 'flex-col md:flex-row md:items-center' : 'flex-col'
      } ${className}`}
    >
      <div className={`relative ${horizontal ? 'md:w-1/2 md:order-2' : ''} flex-1`}>{children}</div>
      <div className={`p-6 sm:p-7 ${horizontal ? 'md:w-1/2 md:order-1 md:p-10' : ''}`}>
        <h3 className={`font-display font-bold tracking-tight text-ink ${large || horizontal ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>{title}</h3>
        <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink-2 sm:text-base">{body}</p>
      </div>
    </article>
  )
}

function LandmarkVisual() {
  const reduce = useReducedMotion()
  const bars: [ExpressionId, string, number][] = [
    ['smile', 'Mouth corners', 0.86],
    ['scream', 'Mouth opening', 0.22],
    ['angry', 'Brow lowering', 0.12],
    ['sad', 'Inner brow raise', 0.08],
  ]
  return (
    <div className="grid min-h-[300px] grid-cols-1 gap-6 p-6 sm:grid-cols-[1fr_1.1fr] sm:p-8 lg:min-h-[420px]">
      <div className="relative mx-auto aspect-square w-full max-w-[260px] self-center">
        <svg viewBox="0 0 100 100" className="size-full" aria-hidden="true">
          <ellipse cx="50" cy="52" rx="34" ry="42" fill="none" stroke="#2A3142" strokeWidth="1" />
          {MESH.map(([x, y], i) => (
            <motion.circle
              key={i}
              cx={x}
              cy={y}
              r="1.3"
              fill={i > 11 ? '#FBBF24' : '#22D3EE'}
              animate={reduce ? undefined : { opacity: [0.35, 1, 0.35] }}
              transition={{ duration: 2, delay: i * 0.08, repeat: Infinity }}
            />
          ))}
          <path d="M34 66 Q50 80 66 66" stroke="#FBBF24" strokeWidth="1.2" fill="none" strokeDasharray="2 2" />
        </svg>
      </div>
      <div className="self-center">
        <p className="font-mono text-[10px] tracking-[0.16em] text-ink-2">CHALLENGE · SMILE</p>
        <ul className="mt-4 space-y-4">
          {bars.map(([kind, label, v], i) => (
            <li key={kind}>
              <div className="flex justify-between text-xs">
                <span className="text-ink-2">{label}</span>
                <span className="font-mono text-ink">{v.toFixed(2)}</span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-elevated">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: COLORS[kind] }}
                  initial={reduce ? false : { width: 0 }}
                  whileInView={{ width: `${v * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.06, ease: [0.23, 1, 0.32, 1] }}
                />
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-success/15 px-3 py-1 font-mono text-[11px] font-bold text-success">
          ✓ GESTURE VALIDATED
        </p>
        <p className="mt-3 text-[11px] text-muted">Illustrative feature values</p>
      </div>
    </div>
  )
}

function MultiplayerVisual() {
  const players = [
    { n: 'P1', c: '#8B5CF6', k: 'smile' as ExpressionId, s: 1240 },
    { n: 'P2', c: '#22D3EE', k: 'scream' as ExpressionId, s: 980 },
    { n: 'P3', c: '#FBBF24', k: 'angry' as ExpressionId, s: 1105 },
    { n: 'P4', c: '#F43F5E', k: 'sad' as ExpressionId, s: 860 },
  ]
  return (
    <div className="grid grid-cols-4 gap-2 p-6 pb-0 sm:p-7 sm:pb-0">
      {players.map((p) => (
        <div key={p.n} className="rounded-xl border-2 bg-bg-2 p-2 text-center" style={{ borderColor: p.c }}>
          <p className="font-mono text-[10px] font-bold" style={{ color: p.c }}>{p.n}</p>
          <ExpressionFace kind={p.k} faceColor="#4B5470" className="mx-auto my-1.5 w-full max-w-14" />
          <p className="font-mono text-xs text-ink tabular-nums">{p.s}</p>
        </div>
      ))}
    </div>
  )
}

function OfflineVisual() {
  return (
    <div className="flex items-center justify-center gap-4 px-6 pt-7 sm:px-7">
      <div className="flex size-14 items-center justify-center rounded-xl bg-elevated text-ink-2"><Camera className="size-6" aria-hidden="true" /></div>
      <span className="h-px w-8 bg-line" aria-hidden="true" />
      <div className="relative flex size-20 items-center justify-center rounded-2xl border border-line bg-bg-2 text-ink">
        <Laptop className="size-9" aria-hidden="true" />
        <span className="absolute -right-3 -bottom-3 flex size-9 items-center justify-center rounded-full bg-success text-bg">
          <ShieldCheck className="size-5" aria-hidden="true" />
        </span>
      </div>
      <span className="font-mono text-[10px] tracking-[0.14em] text-success">ON-DEVICE</span>
    </div>
  )
}

function RhythmVisual() {
  const reduce = useReducedMotion()
  const beats: ExpressionId[] = ['smile', 'sad', 'scream', 'angry', 'smile']
  return (
    <div className="px-6 pt-7 sm:px-7">
      <div className="relative h-24 rounded-xl bg-bg-2">
        <div className="absolute inset-x-4 top-1/2 h-px bg-line" aria-hidden="true" />
        <div className="absolute inset-x-4 top-1/2 flex -translate-y-1/2 justify-between">
          {beats.map((k, i) => (
            <motion.div
              key={i}
              animate={reduce ? undefined : { scale: [1, 1.12, 1] }}
              transition={{ duration: 0.25, delay: i * 0.5, repeat: Infinity, repeatDelay: 2.25 }}
            >
              <ExpressionFace kind={k} className="size-9" />
            </motion.div>
          ))}
        </div>
        <motion.div
          className="absolute top-2 bottom-2 w-0.5 rounded bg-accent"
          animate={reduce ? { left: '30%' } : { left: ['4%', '96%'] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
          aria-hidden="true"
        />
      </div>
    </div>
  )
}

function StripVisual() {
  const shots: { k: ExpressionId; r: number; ok: boolean }[] = [
    { k: 'smile', r: 1, ok: true },
    { k: 'sad', r: 2, ok: true },
    { k: 'scream', r: 3, ok: false },
    { k: 'angry', r: 4, ok: true },
    { k: 'smile', r: 5, ok: true },
  ]
  return (
    <div className="overflow-hidden px-6 pt-7 sm:px-7">
      <ol className="flex gap-3">
        {shots.map((s, i) => (
          <li key={i} className={`w-24 shrink-0 rounded-md bg-ink p-1.5 pb-2 sm:w-28 ${i % 2 ? 'rotate-2' : '-rotate-2'}`}>
            <div className="flex aspect-square items-center justify-center rounded-sm bg-bg-2">
              <ExpressionFace kind={s.k} className="w-3/4" />
            </div>
            <p className="mt-1.5 flex justify-between font-mono text-[9px] font-bold text-bg">
              <span>R{s.r}</span>
              <span>{s.ok ? '✓ MATCH' : '✕ MISS'}</span>
            </p>
          </li>
        ))}
      </ol>
    </div>
  )
}

function PaperVisual() {
  return (
    <div className="relative h-[260px] overflow-hidden sm:h-[300px]">
      {[-9, 4, -2].map((rot, i) => (
        <div
          key={i}
          className="absolute top-8 w-[150px] rounded-sm bg-ink p-3 shadow-2xl sm:w-[180px]"
          style={{ left: `calc(${18 + i * 22}% - 60px)`, transform: `rotate(${rot}deg)`, aspectRatio: '210 / 297' }}
        >
          <p className="font-display text-[9px] font-bold tracking-wider text-bg">REACTION PAPER</p>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            {(['smile', 'sad', 'scream', 'angry'] as ExpressionId[]).map((k) => (
              <div key={k} className="flex aspect-square items-center justify-center rounded-[2px] bg-bg-2">
                <ExpressionFace kind={k} className="w-3/4" />
              </div>
            ))}
          </div>
          <div className="mt-2 space-y-1">
            <div className="h-1 w-3/4 rounded bg-bg/30" />
            <div className="h-1 w-1/2 rounded bg-bg/20" />
          </div>
          <p className="mt-2 font-mono text-[10px] font-bold text-bg">SCORE 3,480</p>
        </div>
      ))}
    </div>
  )
}

function ScoreVisual() {
  return (
    <div className="flex items-end gap-5 px-6 pt-7 sm:px-7">
      <div>
        <p className="font-mono text-[10px] tracking-[0.16em] text-ink-2">SCORE</p>
        <p className="font-mono text-4xl font-bold text-ink tabular-nums">2,480</p>
      </div>
      <div className="mb-1 space-y-1 font-mono text-xs">
        <p className="text-success">+100 match</p>
        <p className="text-cyan">+40 speed</p>
        <p className="flex items-center gap-1 text-smile"><Zap className="size-3" aria-hidden="true" />×3 combo</p>
      </div>
    </div>
  )
}

function ModernVisual() {
  const chips = [
    { icon: Volume2, label: 'Sound effects' },
    { icon: Palette, label: 'Custom themes' },
    { icon: Maximize2, label: 'Fullscreen' },
  ]
  return (
    <div className="px-6 pt-2 pb-6 md:p-10">
      <div className="rounded-xl border border-line bg-bg-2 p-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.16em] text-ink-2">ROUND 6 / 8</span>
          <span className="font-mono text-[10px] text-accent-soft">THEME · VIOLET</span>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-elevated">
          <div className="h-full w-3/4 rounded-full bg-accent" />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2">
          {chips.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-1.5 rounded-lg bg-elevated px-2.5 py-1.5 text-xs whitespace-nowrap text-ink">
              <Icon className="size-3.5 text-cyan" aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

const COLORS: Record<ExpressionId, string> = { smile: '#FBBF24', sad: '#60A5FA', scream: '#FB923C', angry: '#F43F5E' }

const MESH: [number, number][] = [
  [50, 12], [32, 20], [68, 20], [20, 40], [80, 40], [18, 60], [82, 60], [28, 80], [72, 80], [50, 92],
  [36, 40], [64, 40], [34, 66], [42, 72], [50, 74], [58, 72], [66, 66], [50, 54],
]
