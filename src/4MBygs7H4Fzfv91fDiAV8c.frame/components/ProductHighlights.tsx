import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const FACTS = [
  { value: '4', label: 'Facial Expressions', color: 'text-smile' },
  { value: '2–4', label: 'Local Multiplayer', color: 'text-sad' },
  { value: 'AI', label: 'Real-Time Recognition', color: 'text-cyan' },
  { value: 'A4', label: 'Printable Reaction Papers', color: 'text-accent-soft' },
]

export function ProductHighlights() {
  const reduce = useReducedMotion()
  return (
    <section aria-label="Product highlights" className="border-y border-line bg-bg-2">
      <ul className="mx-auto grid max-w-[1360px] grid-cols-2 gap-px bg-line lg:grid-cols-4">
        {FACTS.map((f, i) => (
          <motion.li
            key={f.label}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.28, delay: i * 0.05, ease: [0.23, 1, 0.32, 1] }}
            className="flex flex-col gap-1 bg-bg-2 px-5 py-8 sm:px-8 lg:py-10"
          >
            <span className={`font-display text-5xl font-bold tracking-tight lg:text-6xl ${f.color}`}>{f.value}</span>
            <span className="text-sm text-ink-2">{f.label}</span>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
