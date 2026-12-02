import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, ScanFace } from 'lucide-react'

import { ExpressionFace } from '../../shared/components/rp/ExpressionFace'
import { EXPRESSIONS, EXPRESSION_BY_ID, type ExpressionId } from '../../shared/config/product'

const ORDER: ExpressionId[] = ['angry', 'smile', 'scream', 'sad']
const START = 3

/** Illustrative concept of the desktop game, cycling through challenges on its own. */
export function HeroGameWindow() {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [time, setTime] = useState(START)
  const [matched, setMatched] = useState(false)
  const [score, setScore] = useState(1245)
  const [streak, setStreak] = useState(4)
  const [shots, setShots] = useState<ExpressionId[]>(['sad', 'smile', 'scream'])

  const kind = ORDER[i % ORDER.length]
  const exp = EXPRESSION_BY_ID[kind]
  const matchAt = [0.85, 1.4, 1.1, 1.65][i % 4]

  useEffect(() => {
    if (matched) {
      const t = window.setTimeout(() => {
        setMatched(false)
        setTime(START)
        setI((n) => n + 1)
      }, 1100)
      return () => window.clearTimeout(t)
    }
    const t = window.setInterval(() => setTime((s) => Math.max(0, +(s - 0.05).toFixed(2))), 50)
    return () => window.clearInterval(t)
  }, [matched])

  useEffect(() => {
    if (matched || time > matchAt) return
    setMatched(true)
    setScore((v) => v + 100 + Math.round(time * 40))
    setStreak((v) => v + 1)
    setShots((p) => [...p.slice(-3), kind])
  }, [time, matched, matchAt, kind])

  return (
    <div className="relative mx-auto w-full max-w-[600px] px-3 py-12 sm:px-10">
      <FloatCard kind="smile" className="top-0 left-0 -rotate-[10deg]" delay={0} reduce={!!reduce} />
      <FloatCard kind="sad" className="top-2 right-0 rotate-[9deg]" delay={0.6} reduce={!!reduce} />
      <FloatCard kind="scream" className="bottom-6 left-1 rotate-[7deg]" delay={1.2} reduce={!!reduce} />
      <FloatCard kind="angry" className="right-1 bottom-0 -rotate-[8deg]" delay={1.8} reduce={!!reduce} />

      <div className="[perspective:1400px]">
        <figure
          className="relative z-10 overflow-hidden rounded-2xl border border-line bg-bg-2 shadow-[0_40px_80px_-30px_rgba(139,92,246,0.45)] [transform:rotateY(-7deg)_rotateX(4deg)]"
          aria-label="Illustrative concept of the Reaction Paper game window"
        >
          <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
            <span className="size-2.5 rounded-full bg-angry" />
            <span className="size-2.5 rounded-full bg-smile" />
            <span className="size-2.5 rounded-full bg-success" />
            <span className="mx-auto font-mono text-[10px] tracking-[0.2em] text-muted">REACTION PAPER</span>
          </div>

          <div className="space-y-3 p-3 sm:p-4">
            <div
              className="flex items-end justify-between rounded-xl border px-4 py-3"
              style={{ borderColor: `${exp.color}55`, backgroundColor: `${exp.color}14` }}
            >
              <div className="min-w-0">
                <p className="font-mono text-[10px] tracking-[0.16em] text-ink-2">CURRENT CHALLENGE</p>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={kind}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                    className="font-display text-3xl font-bold tracking-tight sm:text-4xl"
                    style={{ color: exp.color }}
                  >
                    {exp.label.toUpperCase()}!
                  </motion.p>
                </AnimatePresence>
              </div>
              <div className="text-right">
                <p className="font-mono text-[10px] tracking-[0.16em] text-ink-2">TIME</p>
                <p className="font-mono text-3xl font-bold text-ink tabular-nums sm:text-4xl">{time.toFixed(2)}s</p>
              </div>
            </div>

            <div className="grid grid-cols-[1fr_auto] gap-3">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line bg-[#0d1019]">
                <div
                  className="absolute inset-0 opacity-40"
                  style={{
                    backgroundImage:
                      'linear-gradient(#2A3142 1px, transparent 1px), linear-gradient(90deg, #2A3142 1px, transparent 1px)',
                    backgroundSize: '22px 22px',
                  }}
                  aria-hidden="true"
                />
                <span className="absolute top-2 left-2 flex items-center gap-1.5 rounded-md bg-black/50 px-2 py-1 font-mono text-[9px] tracking-wider text-ink-2">
                  <span className="size-1.5 rounded-full bg-error" /> CAM 01 · ILLUSTRATION
                </span>
                <svg viewBox="0 0 200 150" className="absolute inset-x-0 bottom-0 w-full" aria-hidden="true">
                  <path d="M40 150 Q45 112 100 108 Q155 112 160 150 Z" fill="#2A3142" />
                </svg>
                <div className="absolute top-[14%] left-1/2 w-[38%] -translate-x-1/2">
                  <ExpressionFace kind={kind} faceColor="#4B5470" active={!matched} className="w-full" />
                </div>
                <div
                  className={`absolute top-[10%] left-1/2 h-[64%] w-[46%] -translate-x-1/2 rounded-lg border-2 border-dashed transition-colors duration-200 ${
                    matched ? 'border-success' : 'border-cyan/70'
                  }`}
                  aria-hidden="true"
                />
                <span
                  className={`absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-bold tracking-wider whitespace-nowrap ${
                    matched ? 'bg-success text-bg' : 'bg-black/60 text-cyan'
                  }`}
                  role="status"
                >
                  {matched ? <Check className="size-3" /> : <ScanFace className="size-3" />}
                  {matched ? 'MATCHED' : 'ANALYZING'}
                </span>
              </div>

              <div className="flex w-[104px] flex-col gap-3 sm:w-[132px]">
                <div className="flex-1 rounded-xl border border-line bg-card p-3">
                  <p className="font-mono text-[9px] tracking-[0.16em] text-ink-2">TOTAL SCORE</p>
                  <p className="mt-1 font-mono text-xl font-bold text-ink tabular-nums sm:text-2xl">
                    {score.toLocaleString('en-US')}
                  </p>
                </div>
                <div className="flex-1 rounded-xl border border-line bg-card p-3">
                  <p className="font-mono text-[9px] tracking-[0.16em] text-ink-2">STREAK</p>
                  <p className="mt-1 font-display text-xl font-bold text-smile sm:text-2xl">{streak}x</p>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-elevated">
                    <div
                      className="h-full rounded-full bg-success transition-[width] duration-300 ease-out"
                      style={{ width: `${Math.min(100, (streak % 10) * 10 + 10)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <p className="mr-1 font-mono text-[9px] tracking-[0.16em] whitespace-nowrap text-muted">CAPTURED</p>
              {shots.map((s, n) => (
                <motion.div
                  key={`${s}-${n}-${shots.length}-${i}`}
                  initial={n === shots.length - 1 && !reduce ? { opacity: 0, scale: 0.96 } : false}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-md border-2 border-ink/90 bg-ink p-0.5"
                >
                  <div className="rounded-[3px] bg-bg-2 p-1">
                    <ExpressionFace kind={s} className="size-6 sm:size-7" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </figure>
      </div>
      <p className="relative z-10 mt-5 text-center text-xs text-muted">
        Concept illustration of the desktop game — not an in-game screenshot.
      </p>
      <span className="sr-only">Expressions in the game: {EXPRESSIONS.map((e) => e.label).join(', ')}.</span>
    </div>
  )
}

function FloatCard({ kind, className, delay, reduce }: { kind: ExpressionId; className: string; delay: number; reduce: boolean }) {
  const exp = EXPRESSION_BY_ID[kind]
  return (
    <div className={`absolute z-20 ${className}`}>
      <motion.div
        animate={reduce ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 4.5, delay, repeat: Infinity, ease: 'easeInOut' }}
        className="flex w-[72px] flex-col items-center gap-1.5 rounded-xl border-[3px] border-white/15 px-2 pt-2.5 pb-2 shadow-xl sm:w-[92px]"
        style={{ backgroundColor: exp.color }}
      >
        <ExpressionFace kind={kind} tone="ink" className="size-11 sm:size-14" />
        <span className="font-display text-[10px] font-bold tracking-[0.14em] text-bg sm:text-[11px]">
          {exp.label.toUpperCase()}
        </span>
      </motion.div>
    </div>
  )
}
