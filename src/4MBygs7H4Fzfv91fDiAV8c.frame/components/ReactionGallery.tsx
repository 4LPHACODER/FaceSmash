import React, { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, ImageOff } from 'lucide-react'

import { Dialog } from '../../shared/components/rp/Dialog'
import { ExpressionFace } from '../../shared/components/rp/ExpressionFace'
import { SectionHeading } from '../../shared/components/rp/SectionHeading'
import { EXPRESSION_BY_ID, type ExpressionId } from '../../shared/config/product'

import { GALLERY, type GalleryItem } from './galleryData'

type Filter = 'all' | ExpressionId | 'multiplayer'
const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All Reactions' },
  { id: 'smile', label: 'Smile' },
  { id: 'sad', label: 'Sad' },
  { id: 'scream', label: 'Scream' },
  { id: 'angry', label: 'Angry' },
  { id: 'multiplayer', label: 'Multiplayer' },
]

export function ReactionGallery() {
  const [filter, setFilter] = useState<Filter>('all')
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const reduce = useReducedMotion()

  const items = useMemo(
    () =>
      GALLERY.filter((g) =>
        filter === 'all' ? true : filter === 'multiplayer' ? g.faces.length > 1 : g.faces.length === 1 && g.faces[0] === filter,
      ),
    [filter],
  )

  const step = (d: number) => setOpenIndex((i) => (i === null ? null : (i + d + items.length) % items.length))

  useEffect(() => {
    if (openIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const current = openIndex !== null ? items[openIndex] : null

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="scroll-mt-20 border-t border-line bg-bg-2 py-24 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="gallery-title" eyebrow="REACTION GALLERY" title="Every Reaction Tells a Story." />
          <div role="group" aria-label="Filter reactions" className="flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const on = f.id === filter
              const color = f.id !== 'all' && f.id !== 'multiplayer' ? EXPRESSION_BY_ID[f.id].color : '#8B5CF6'
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(f.id)}
                  className="rounded-full border px-4 py-2 text-sm font-medium whitespace-nowrap transition-[background-color,border-color,color] duration-150 ease-out"
                  style={on ? { backgroundColor: color, borderColor: color, color: '#08090F' } : { borderColor: '#2A3142', color: '#A1A9BC' }}
                >
                  {f.label}
                </button>
              )
            })}
          </div>
        </div>

        <p className="mt-6 flex items-center gap-2 text-xs text-muted">
          <ImageOff className="size-3.5" aria-hidden="true" />
          Illustrated placeholders. Real gameplay photographs will appear here only with players’ permission.
        </p>

        <ul className="mt-10 columns-2 gap-4 sm:columns-3 lg:columns-4 [&>li]:mb-4">
          <AnimatePresence initial={false}>
            {items.map((g, i) => (
              <motion.li
                key={g.id}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                className="break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(i)}
                  aria-label={`Open ${g.caption}, round ${g.round}`}
                  className="block w-full rounded-sm bg-ink p-2 pb-3 text-left shadow-lg transition-[rotate] duration-200 ease-out [rotate:var(--tilt)] hover:[rotate:0deg] focus-visible:[rotate:0deg]"
                  style={{ '--tilt': `${g.tilt}deg` } as React.CSSProperties}
                >
                  <Polaroid item={g} />
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>

      <Dialog open={current !== null} onClose={() => setOpenIndex(null)} label={current ? `${current.caption}, round ${current.round}` : 'Photo'} className="max-w-3xl">
        {current && (
          <div className="rounded-md bg-ink p-3 pb-5 sm:p-4 sm:pb-6">
            <Polaroid item={current} large />
            <div className="mt-4 flex items-center justify-between gap-3">
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="rounded-lg bg-bg p-2.5 text-ink">
                <ChevronLeft className="size-5" />
              </button>
              <p className="font-mono text-xs text-bg/70">
                {openIndex! + 1} / {items.length} · Illustrated placeholder
              </p>
              <button type="button" onClick={() => step(1)} aria-label="Next photo" className="rounded-lg bg-bg p-2.5 text-ink">
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>
        )}
      </Dialog>
    </section>
  )
}

function Polaroid({ item, large = false }: { item: GalleryItem; large?: boolean }) {
  const main = EXPRESSION_BY_ID[item.faces[0]]
  const multi = item.faces.length > 1
  return (
    <>
      <div
        className="relative flex items-center justify-center overflow-hidden rounded-[2px]"
        style={{ backgroundColor: multi ? '#22283A' : `${main.color}30`, aspectRatio: large ? '4 / 3' : item.aspect }}
      >
        {multi ? (
          <div className="grid w-full grid-cols-2 gap-[6%] p-[10%]">
            {item.faces.map((k, i) => (
              <ExpressionFace key={i} kind={k} className="w-full" />
            ))}
          </div>
        ) : (
          <ExpressionFace kind={item.faces[0]} active={large} className={large ? 'w-2/5' : 'w-3/5'} />
        )}
        <span className="absolute top-2 left-2 rounded bg-bg/80 px-1.5 py-0.5 font-mono text-[10px] font-bold text-ink">R{item.round}</span>
        <span
          className="absolute top-2 right-2 rounded px-1.5 py-0.5 font-mono text-[10px] font-bold text-bg"
          style={{ backgroundColor: multi ? '#8B5CF6' : main.color }}
        >
          {multi ? `${item.faces.length}P` : main.label.toUpperCase()}
        </span>
      </div>
      <p className={`mt-2 font-hand leading-tight text-bg ${large ? 'text-3xl' : 'text-xl'}`}>{item.caption}</p>
    </>
  )
}
