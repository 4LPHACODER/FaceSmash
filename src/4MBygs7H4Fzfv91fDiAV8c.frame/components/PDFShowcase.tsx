import React, { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Check, Crown } from 'lucide-react'

import { ExpressionFace } from '../../shared/components/rp/ExpressionFace'
import { SectionHeading } from '../../shared/components/rp/SectionHeading'
import { SiteLink } from '../../shared/components/rp/SiteLink'
import type { ExpressionId } from '../../shared/config/product'
import type { Navigate } from '../../shared/lib/navigate'

type StyleId = 'best' | 'sequence' | 'contact' | 'multi' | 'champion'

const STYLES: { id: StyleId; name: string; body: string }[] = [
  { id: 'best', name: 'Best Moments', body: 'A collection of selected facial reaction photographs from each round.' },
  { id: 'sequence', name: 'Reaction Sequence', body: 'Chronological photographs showing how facial gestures change throughout gameplay.' },
  { id: 'contact', name: 'Full Contact Sheet', body: 'A multi-page collection of available authorized reaction photographs.' },
  { id: 'multi', name: 'Multiplayer Edition', body: 'A group report containing participating players’ authorized photographs, scores, rankings, and match results.' },
  { id: 'champion', name: 'Champion Edition', body: 'A personalized winner souvenir featuring final rankings and an authorized winner photograph.' },
]

const DETAILS = ['A4 standard paper', '210 × 297 mm', 'Downloadable PDF', 'Printable layouts', 'Individual and group reports', 'Customizable photograph selection']

export function PDFShowcase({ onNavigate }: { onNavigate?: Navigate }) {
  const [style, setStyle] = useState<StyleId>('best')
  const reduce = useReducedMotion()
  const others = STYLES.filter((s) => s.id !== style).slice(0, 2)

  return (
    <section id="reaction-papers" aria-labelledby="pdf-title" className="scroll-mt-20 overflow-hidden py-24 lg:py-36">
      <div className="mx-auto grid max-w-[1360px] items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <SectionHeading
            id="pdf-title"
            eyebrow="MORE THAN A HIGH SCORE"
            title={
              <>
                Your Reactions. <span className="text-accent">On Paper.</span>
              </>
            }
            intro="Reaction Paper does more than record your score. With your permission, it captures memorable facial reaction moments and compiles them into personalized, printable A4 documents."
          />

          <div role="tablist" aria-label="Report styles" className="mt-10 flex flex-col border-t border-line">
            {STYLES.map((s) => {
              const on = s.id === style
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls="pdf-preview"
                  onClick={() => setStyle(s.id)}
                  className="group grid grid-cols-[1fr_auto] items-center gap-4 border-b border-line py-4 text-left"
                >
                  <span>
                    <span className={`block font-display text-lg font-semibold transition-colors duration-150 ${on ? 'text-ink' : 'text-ink-2 group-hover:text-ink'}`}>
                      {s.name}
                    </span>
                    {on && <span className="mt-1 block text-sm leading-relaxed text-ink-2">{s.body}</span>}
                  </span>
                  <span className={`size-2.5 rounded-full ${on ? 'bg-accent' : 'bg-line'}`} aria-hidden="true" />
                </button>
              )
            })}
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-ink-2">
            {DETAILS.map((d) => (
              <li key={d} className="flex items-center gap-2">
                <Check className="size-4 shrink-0 text-accent-soft" aria-hidden="true" />
                {d}
              </li>
            ))}
          </ul>

          <SiteLink
            href="/#download"
            onNavigate={onNavigate}
            className="mt-10 inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-4 font-display font-semibold whitespace-nowrap text-white transition-[background-color,transform] duration-150 ease-out hover:bg-[#7C4DEB] active:scale-[0.97]"
          >
            Create Your Own Reaction Paper <ArrowRight className="size-4" aria-hidden="true" />
          </SiteLink>
        </div>

        <figure id="pdf-preview" role="tabpanel" aria-label={`${STYLES.find((s) => s.id === style)!.name} preview`} className="relative">
          <div className="relative mx-auto h-[520px] w-full max-w-[560px] sm:h-[640px]">
            {others.map((o, i) => (
              <div
                key={o.id}
                className="absolute top-10 w-[62%] opacity-50"
                style={{ left: i === 0 ? '0%' : '38%', transform: `rotate(${i === 0 ? -8 : 7}deg)` }}
                aria-hidden="true"
              >
                <A4Page style={o.id} />
              </div>
            ))}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={style}
                initial={reduce ? false : { opacity: 0, y: 16, rotate: -1 }}
                animate={{ opacity: 1, y: 0, rotate: 1.5 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                className="absolute top-0 left-1/2 w-[72%] -translate-x-1/2 shadow-[0_50px_80px_-30px_rgba(0,0,0,0.8)]"
              >
                <A4Page style={style} />
              </motion.div>
            </AnimatePresence>
          </div>
          <figcaption className="mt-2 text-center text-xs text-muted">Illustrative layout preview — not a generated report.</figcaption>
        </figure>
      </div>
    </section>
  )
}

const PLAYERS: { n: string; k: ExpressionId; s: number; c: string }[] = [
  { n: 'Player 1', k: 'smile', s: 3480, c: '#8B5CF6' },
  { n: 'Player 2', k: 'scream', s: 3120, c: '#22D3EE' },
  { n: 'Player 3', k: 'angry', s: 2760, c: '#FBBF24' },
  { n: 'Player 4', k: 'sad', s: 2410, c: '#F43F5E' },
]
const SEQ: ExpressionId[] = ['smile', 'sad', 'scream', 'angry', 'smile', 'scream', 'sad', 'angry', 'smile', 'angry', 'scream', 'sad']

function A4Page({ style }: { style: StyleId }) {
  const title = STYLES.find((s) => s.id === style)!.name
  return (
    <div className="flex flex-col rounded-[3px] bg-[#FAFAF7] p-[7%] text-bg" style={{ aspectRatio: '210 / 297' }}>
      <div className="flex items-start justify-between border-b-2 border-bg pb-2">
        <div>
          <p className="font-display text-[clamp(10px,1.6vw,15px)] leading-none font-bold tracking-wider">REACTION PAPER</p>
          <p className="mt-1 font-mono text-[clamp(7px,0.9vw,9px)] text-bg/60">{title.toUpperCase()}</p>
        </div>
        <p className="font-mono text-[clamp(7px,0.9vw,9px)] text-bg/60">A4 · 210×297</p>
      </div>

      <div className="mt-3 flex-1">
        {style === 'best' && (
          <div className="grid grid-cols-2 gap-2">
            {(['smile', 'scream', 'sad', 'angry'] as ExpressionId[]).map((k, i) => (
              <Photo key={k} k={k} caption={`Round ${i + 1}`} />
            ))}
          </div>
        )}
        {style === 'sequence' && (
          <div className="grid grid-cols-3 gap-1.5">
            {SEQ.slice(0, 9).map((k, i) => (
              <Photo key={i} k={k} caption={`${(i * 0.8).toFixed(1)}s`} small />
            ))}
          </div>
        )}
        {style === 'contact' && (
          <div className="grid grid-cols-4 gap-1">
            {SEQ.concat(SEQ.slice(0, 8)).map((k, i) => (
              <Photo key={i} k={k} small />
            ))}
          </div>
        )}
        {style === 'multi' && (
          <ol className="space-y-1.5">
            {PLAYERS.map((p, i) => (
              <li key={p.n} className="flex items-center gap-2 rounded-sm border border-bg/15 p-1.5">
                <span className="font-mono text-[10px] font-bold">#{i + 1}</span>
                <div className="rounded-sm p-0.5" style={{ backgroundColor: p.c }}>
                  <ExpressionFace kind={p.k} className="size-7" />
                </div>
                <span className="flex-1 text-[10px] font-semibold">{p.n}</span>
                <span className="font-mono text-[10px] font-bold">{p.s.toLocaleString('en-US')}</span>
              </li>
            ))}
          </ol>
        )}
        {style === 'champion' && (
          <div className="flex flex-col items-center text-center">
            <Crown className="size-6 text-[#B7791F]" aria-hidden="true" />
            <p className="font-display text-[clamp(14px,2.4vw,22px)] font-bold">CHAMPION</p>
            <div className="mt-2 w-[62%] rounded-sm bg-bg p-1.5">
              <div className="flex aspect-square items-center justify-center bg-bg-2">
                <ExpressionFace kind="smile" className="w-3/4" />
              </div>
            </div>
            <p className="mt-2 font-mono text-[11px] font-bold">Player 1 · 3,480 pts</p>
          </div>
        )}
      </div>

      <div className="mt-3 flex items-end justify-between border-t border-bg/20 pt-2">
        <div>
          <p className="font-mono text-[clamp(6px,0.8vw,8px)] text-bg/60">FINAL SCORE</p>
          <p className="font-mono text-[clamp(12px,2vw,18px)] font-bold">3,480</p>
        </div>
        <p className="font-mono text-[clamp(6px,0.8vw,8px)] text-bg/60">SAMPLE · ILLUSTRATIVE</p>
      </div>
    </div>
  )
}

function Photo({ k, caption, small = false }: { k: ExpressionId; caption?: string; small?: boolean }) {
  return (
    <div className="rounded-[2px] bg-bg p-[3px]">
      <div className="flex aspect-square items-center justify-center bg-bg-2">
        <ExpressionFace kind={k} className={small ? 'w-2/3' : 'w-3/5'} />
      </div>
      {caption && <p className="mt-[2px] text-center font-mono text-[8px] text-ink">{caption}</p>}
    </div>
  )
}
