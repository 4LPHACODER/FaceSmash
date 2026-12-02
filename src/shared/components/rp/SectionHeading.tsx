import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'

type Props = {
  eyebrow?: string
  title: React.ReactNode
  intro?: React.ReactNode
  align?: 'left' | 'center'
  id?: string
}

/** Section heading group. It fades up once as it enters; nothing else on the page waits for it. */
export function SectionHeading({ eyebrow, title, intro, align = 'left', id }: Props) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
      className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}
    >
      {eyebrow && <p className="font-mono text-xs font-medium tracking-[0.18em] text-accent-soft">{eyebrow}</p>}
      <h2
        id={id}
        className="mt-4 font-display text-4xl leading-[1.02] font-bold tracking-[-0.02em] text-balance text-ink sm:text-5xl lg:text-6xl"
      >
        {title}
      </h2>
      {intro && <div className="mt-5 text-base leading-relaxed text-pretty text-ink-2 sm:text-lg">{intro}</div>}
    </motion.div>
  )
}
