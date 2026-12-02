import React, { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useReducedMotion } from 'framer-motion'
import { Info, MonitorDown, Pause, Play, RotateCcw, Zap } from 'lucide-react'

import { ExpressionFace } from '../../shared/components/rp/ExpressionFace'
import { SectionHeading } from '../../shared/components/rp/SectionHeading'
import { EXPRESSIONS, EXPRESSION_BY_ID, type ExpressionId } from '../../shared/config/product'
import { navigate } from '../../shared/lib/navigate'

const ROUNDS = 6
const WINDOW_MS = 3000
const TICK = 50

type Phase = 'idle' | 'playing' | 'paused' | 'feedback' | 'finished'
type Result = { kind: ExpressionId; ok: boolean; points: number }

export function GameplayDemo() {
  const reduce = useReducedMotion()
  const [phase, setPhase] = useState<Phase>('idle')
  const [round, setRound] = useState(1)
  const [queue, setQueue] = useState<ExpressionId[]>(() => makeQueue())
  const [remaining, setRemaining] = useState(WINDOW_MS)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [best, setBest] = useState(0)
  const [results, setResults] = useState<Result[]>([])
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null)
  const resumeTo = useRef<Phase>('playing')

  const current = queue[round - 1]
  const upcoming = round < ROUNDS ? queue[round] : null

  const finishRound = useCallback(
    (picked: ExpressionId | null) => {
      const ok = picked === current
      let points = 0
      if (ok) {
        const nextStreak = streak + 1
        points = 100 + Math.round((remaining / WINDOW_MS) * 60) + (nextStreak - 1) * 20
        setStreak(nextStreak)
        setBest((b) => Math.max(b, nextStreak))
        setScore((s) => s + points)
        setFeedback({ ok: true, text: `Match! +${points}` })
      } else {
        setStreak(0)
        setFeedback({ ok: false, text: picked ? `That was ${EXPRESSION_BY_ID[picked].label}. Streak reset.` : 'Time’s up. Streak reset.' })
      }
      setResults((r) => [...r, { kind: current, ok, points }])
      setPhase('feedback')
    },
    [current, remaining, streak],
  )

  // Countdown
  useEffect(() => {
    if (phase !== 'playing') return
    const t = window.setInterval(() => setRemaining((ms) => Math.max(0, ms - TICK)), TICK)
    return () => window.clearInterval(t)
  }, [phase])

  useEffect(() => {
    if (phase === 'playing' && remaining === 0) finishRound(null)
  }, [phase, remaining, finishRound])

  // Brief feedback, then the next round
  useEffect(() => {
    if (phase !== 'feedback') return
    const t = window.setTimeout(() => {
      setFeedback(null)
      if (round >= ROUNDS) {
        setPhase('finished')
      } else {
        setRound((r) => r + 1)
        setRemaining(WINDOW_MS)
        setPhase('playing')
      }
    }, 900)
    return () => window.clearTimeout(t)
  }, [phase, round])

  const start = () => {
    setQueue(makeQueue())
    setRound(1)
    setRemaining(WINDOW_MS)
    setScore(0)
    setStreak(0)
    setBest(0)
    setResults([])
    setFeedback(null)
    setPhase('playing')
  }
  const togglePause = () => {
    if (phase === 'paused') setPhase(resumeTo.current)
    else if (phase === 'playing') {
      resumeTo.current = 'playing'
      setPhase('paused')
    }
  }

  const exp = EXPRESSION_BY_ID[current]
  const live = phase === 'playing'
  const pct = remaining / WINDOW_MS

  return (
    <section id="demo" aria-labelledby="demo-title" className="scroll-mt-20 border-y border-line bg-bg-2 py-24 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <SectionHeading
          id="demo-title"
          eyebrow="TRY THE EXPERIENCE"
          title="Think Fast. React Faster."
          intro="Click the matching expression before the countdown runs out. In the real game, you make the face — here, you pick it."
        />

        <div className="mt-12 overflow-hidden rounded-3xl border border-line bg-bg" role="group" aria-label="Interactive Gameplay Simulation">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3 sm:px-6">
            <p className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-accent-soft">
              <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
              INTERACTIVE GAMEPLAY SIMULATION
            </p>
            <p className="font-mono text-[11px] text-muted">No webcam · no AI · runs in your browser</p>
          </div>

          <div className="grid lg:grid-cols-[1.6fr_1fr]">
            {/* Stage */}
            <div className="relative flex min-h-[460px] flex-col items-center justify-center p-6 sm:p-10">
              {phase === 'idle' && (
                <div className="text-center">
                  <div className="flex justify-center -space-x-3">
                    {EXPRESSIONS.map((e) => (
                      <ExpressionFace key={e.id} kind={e.id} className="size-16 sm:size-20" />
                    ))}
                  </div>
                  <p className="mt-6 font-display text-2xl font-bold text-ink sm:text-3xl">{ROUNDS} rounds. 3 seconds each.</p>
                  <p className="mt-2 text-ink-2">Pick the requested face as fast as you can for speed and streak bonuses.</p>
                  <button
                    type="button"
                    onClick={start}
                    className="mt-8 inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 font-display font-semibold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-[#7C4DEB] active:scale-[0.97]"
                  >
                    <Play className="size-4 fill-current" aria-hidden="true" /> Start Demo
                  </button>
                </div>
              )}

              {(phase === 'playing' || phase === 'paused' || phase === 'feedback') && (
                <div className="flex w-full flex-col items-center">
                  <div className="flex w-full items-center justify-between font-mono text-xs text-ink-2">
                    <span>ROUND {round} / {ROUNDS}</span>
                    <span className={`tabular-nums ${pct < 0.34 ? 'text-error' : 'text-ink'}`}>{(remaining / 1000).toFixed(2)}s</span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-elevated" aria-hidden="true">
                    <div className="h-full rounded-full" style={{ width: `${pct * 100}%`, backgroundColor: exp.color }} />
                  </div>

                  <p className="mt-8 font-mono text-[11px] tracking-[0.16em] text-ink-2">MAKE THIS FACE</p>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={round}
                      initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                      className="flex flex-col items-center"
                    >
                      <p className="font-display text-5xl font-bold tracking-tight sm:text-6xl" style={{ color: exp.color }}>
                        {exp.label.toUpperCase()}
                      </p>
                      <ExpressionFace kind={current} active={live} className="mt-5 size-32 sm:size-40" />
                    </motion.div>
                  </AnimatePresence>

                  <p aria-live="polite" className="mt-4 h-6 text-sm font-semibold">
                    {feedback && (
                      <span className={feedback.ok ? 'text-success' : 'text-error'}>
                        {feedback.ok ? '✓ ' : '✕ '}
                        {feedback.text}
                      </span>
                    )}
                    {phase === 'paused' && <span className="text-warning">Paused</span>}
                  </p>
                </div>
              )}

              {phase === 'finished' && <FinalScore score={score} best={best} results={results} onRestart={start} />}
            </div>

            {/* Side panel */}
            <div className="flex flex-col gap-5 border-t border-line p-6 sm:p-8 lg:border-t-0 lg:border-l">
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.16em] text-ink-2">SCORE</p>
                  <AnimatedNumber value={score} className="mt-1 block font-mono text-4xl font-bold text-ink tabular-nums" />
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.16em] text-ink-2">STREAK</p>
                  <p className="mt-1 flex items-center gap-1.5 font-mono text-4xl font-bold text-smile tabular-nums">
                    {streak > 1 && <Zap className="size-6" aria-hidden="true" />}
                    {streak}x
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-line bg-card p-4">
                <p className="font-mono text-[10px] tracking-[0.16em] text-ink-2">UP NEXT</p>
                {upcoming && phase !== 'idle' && phase !== 'finished' ? (
                  <p className="mt-2 flex items-center gap-3 font-display text-lg font-semibold" style={{ color: EXPRESSION_BY_ID[upcoming].color }}>
                    <ExpressionFace kind={upcoming} className="size-8" />
                    {EXPRESSION_BY_ID[upcoming].label}
                  </p>
                ) : (
                  <p className="mt-2 text-sm text-muted">{phase === 'idle' ? 'Start the demo to see it' : 'Final round'}</p>
                )}
              </div>

              <ol className="flex gap-1.5" aria-label="Round results">
                {Array.from({ length: ROUNDS }).map((_, i) => {
                  const r = results[i]
                  return (
                    <li
                      key={i}
                      className={`flex h-8 flex-1 items-center justify-center rounded-md font-mono text-[11px] font-bold ${
                        !r ? 'bg-elevated text-muted' : r.ok ? 'bg-success/20 text-success' : 'bg-error/20 text-error'
                      }`}
                    >
                      {r ? (r.ok ? '✓' : '✕') : i + 1}
                      <span className="sr-only">{r ? (r.ok ? ' matched' : ' missed') : ' not played'}</span>
                    </li>
                  )
                })}
              </ol>

              <div className="mt-auto flex flex-wrap gap-2">
                {phase !== 'idle' && phase !== 'finished' && (
                  <button
                    type="button"
                    onClick={togglePause}
                    disabled={phase === 'feedback'}
                    className="flex items-center gap-2 rounded-lg border border-line px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:bg-elevated disabled:opacity-50"
                  >
                    {phase === 'paused' ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
                    {phase === 'paused' ? 'Resume Demo' : 'Pause Demo'}
                  </button>
                )}
                {phase !== 'idle' && (
                  <button
                    type="button"
                    onClick={start}
                    className="flex items-center gap-2 rounded-lg border border-line px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:bg-elevated"
                  >
                    <RotateCcw className="size-4" aria-hidden="true" /> Restart Demo
                  </button>
                )}
                <a
                  href="/#download"
                  onClick={(e) => {
                    e.preventDefault()
                    navigate('/#download')
                  }}
                  className="flex items-center gap-2 rounded-lg bg-accent-deep px-4 py-2.5 text-sm font-medium text-accent-soft transition-colors duration-150 hover:text-ink"
                >
                  <MonitorDown className="size-4" aria-hidden="true" /> Download Full Game
                </a>
              </div>
            </div>
          </div>

          {/* Answer buttons */}
          <div className="grid grid-cols-2 gap-px border-t border-line bg-line sm:grid-cols-4">
            {EXPRESSIONS.map((e) => (
              <button
                key={e.id}
                type="button"
                disabled={phase !== 'playing'}
                onClick={() => finishRound(e.id)}
                className="group flex items-center justify-center gap-3 bg-bg px-4 py-5 font-display text-lg font-semibold text-ink transition-[background-color] duration-150 ease-out enabled:hover:bg-card enabled:active:bg-elevated disabled:cursor-not-allowed disabled:text-muted"
              >
                <ExpressionFace kind={e.id} className="size-9 transition-transform duration-150 ease-out group-enabled:group-active:scale-90" title="" />
                <span>{e.label}</span>
              </button>
            ))}
          </div>
        </div>

        <p className="mt-5 flex max-w-3xl items-start gap-2 text-sm text-ink-2">
          <Info className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden="true" />
          This website simulation uses buttons only — it does not use your camera or any facial recognition. The
          desktop game uses webcam-based recognition of performed gestures.
        </p>
      </div>
    </section>
  )
}

function FinalScore({ score, best, results, onRestart }: { score: number; best: number; results: Result[]; onRestart: () => void }) {
  const hits = results.filter((r) => r.ok).length
  return (
    <div className="text-center" role="status">
      <p className="font-mono text-[11px] tracking-[0.16em] text-ink-2">FINAL SCORE</p>
      <AnimatedNumber value={score} className="mt-2 block font-mono text-7xl font-bold text-ink tabular-nums" />
      <p className="mt-4 text-ink-2">
        {hits} of {results.length} matched · best streak {best}x
      </p>
      <div className="mt-6 flex justify-center gap-2">
        {results.map((r, i) => (
          <div key={i} className={`rounded-lg p-1 ${r.ok ? 'bg-success/20' : 'bg-error/20 opacity-60'}`}>
            <ExpressionFace kind={r.kind} className="size-9" />
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={onRestart}
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 font-display font-semibold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-[#7C4DEB] active:scale-[0.97]"
      >
        <RotateCcw className="size-4" aria-hidden="true" /> Play Again
      </button>
    </div>
  )
}

function AnimatedNumber({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const prev = useRef(value)
  useEffect(() => {
    const from = prev.current
    prev.current = value
    const controls = animate(from, value, {
      duration: 0.3,
      ease: [0.23, 1, 0.32, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = Math.round(v).toLocaleString('en-US')
      },
    })
    return () => controls.stop()
  }, [value])
  return (
    <span ref={ref} className={className}>
      {value.toLocaleString('en-US')}
    </span>
  )
}

function makeQueue(): ExpressionId[] {
  const ids = EXPRESSIONS.map((e) => e.id)
  const q: ExpressionId[] = []
  for (let i = 0; i < ROUNDS; i++) {
    let next = ids[Math.floor(Math.random() * ids.length)]
    while (next === q[i - 1]) next = ids[Math.floor(Math.random() * ids.length)]
    q.push(next)
  }
  return q
}
