import React, { useState } from 'react'
import { Info } from 'lucide-react'

import { ExpressionFace } from '../../shared/components/rp/ExpressionFace'
import { SectionHeading } from '../../shared/components/rp/SectionHeading'
import { EXPRESSIONS, type ExpressionId } from '../../shared/config/product'

export function ExpressionCards() {
  const [active, setActive] = useState<ExpressionId | null>(null)
  return (
    <section id="expressions" aria-labelledby="expressions-title" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <SectionHeading
          id="expressions-title"
          eyebrow="THE FOUR CHALLENGES"
          title="Four Faces. Endless Possibilities."
          intro="Every round asks for one of four performed gestures. Hover or focus a card to see what the camera is looking for."
        />

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EXPRESSIONS.map((e) => {
            const on = active === e.id
            return (
              <li
                key={e.id}
                tabIndex={0}
                aria-label={`${e.label}: ${e.tagline} ${e.description}`}
                onMouseEnter={() => setActive(e.id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(e.id)}
                onBlur={() => setActive(null)}
                className="group relative flex min-h-[440px] flex-col overflow-hidden rounded-3xl border-2 bg-card p-6 transition-[transform,border-color,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:scale-[1.02] focus-visible:scale-[1.02] lg:min-h-[500px]"
                style={{ borderColor: on ? e.color : '#2A3142', backgroundColor: on ? `${e.color}12` : undefined }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-3xl font-bold tracking-tight" style={{ color: e.color }}>
                    {e.label.toUpperCase()}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-muted">{e.cue.toUpperCase()}</span>
                </div>

                <div className="flex flex-1 items-center justify-center py-8">
                  <ExpressionFace kind={e.id} active={on} className="w-[62%] max-w-[180px]" />
                </div>

                <div aria-hidden="true">
                  <p className="font-display text-xl font-semibold text-ink">{e.tagline}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-2 transition-opacity duration-200 ease-out lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100">
                    {e.description}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>

        <p className="mt-8 flex max-w-3xl items-start gap-2 text-sm text-ink-2">
          <Info className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden="true" />
          Reaction Paper recognizes visible, performed facial gestures. It does not detect or determine anyone’s actual
          emotions.
        </p>
      </div>
    </section>
  )
}
