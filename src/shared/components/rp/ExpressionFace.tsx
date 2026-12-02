import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'

import type { ExpressionId } from '../../config/product'
import { EXPRESSION_BY_ID } from '../../config/product'

type Props = {
  kind: ExpressionId
  /** Plays the expression's motion: a grin bounce, a falling tear, a shake. */
  active?: boolean
  className?: string
  /** Use a dark face on a coloured tile instead of a coloured face. */
  tone?: 'color' | 'ink'
  title?: string
  /** Override the face fill, e.g. a neutral skin tone inside a camera preview. */
  faceColor?: string
}

const INK = '#0B0C14'

/** Original vector face for each of the four game expressions. */
export function ExpressionFace({ kind, active = false, className = 'size-24', tone = 'color', title, faceColor }: Props) {
  const reduce = useReducedMotion()
  const play = active && !reduce
  const fill = faceColor ?? (tone === 'color' ? EXPRESSION_BY_ID[kind].color : INK)
  const line = tone === 'color' ? INK : EXPRESSION_BY_ID[kind].color
  const label = title ?? `${EXPRESSION_BY_ID[kind].label} face illustration`

  const shake = play && (kind === 'angry' || kind === 'scream')
  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label={label}>
      <motion.g
        style={{ originX: '50px', originY: '50px' }}
        animate={
          shake
            ? { x: [0, -1.6, 1.6, -1.2, 1.2, 0] }
            : play && kind === 'smile'
              ? { y: [0, -3, 0] }
              : { x: 0, y: 0 }
        }
        transition={{ duration: shake ? 0.4 : 0.6, repeat: play ? Infinity : 0, repeatDelay: 0.5, ease: 'easeOut' }}
      >
        <circle cx="50" cy="50" r="44" fill={fill} />
        {kind === 'smile' && <Smile line={line} play={play} />}
        {kind === 'sad' && <Sad line={line} fill={fill} play={play} />}
        {kind === 'scream' && <Scream line={line} play={play} />}
        {kind === 'angry' && <Angry line={line} play={play} />}
      </motion.g>
    </svg>
  )
}

function Smile({ line, play }: { line: string; play: boolean }) {
  return (
    <>
      <path d="M28 44 Q35 35 42 44" stroke={line} strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M58 44 Q65 35 72 44" stroke={line} strokeWidth="5" fill="none" strokeLinecap="round" />
      <motion.path
        d="M27 57 Q50 86 73 57 Q50 64 27 57 Z"
        fill={line}
        style={{ originX: '50px', originY: '58px' }}
        animate={{ scale: play ? [1, 1.1, 1] : 1 }}
        transition={{ duration: 0.6, repeat: play ? Infinity : 0, repeatDelay: 0.5, ease: 'easeOut' }}
      />
      <path d="M40 70 Q50 76 60 70 Q50 80 40 70 Z" fill="#F43F5E" opacity="0.9" />
    </>
  )
}

function Sad({ line, fill, play }: { line: string; fill: string; play: boolean }) {
  return (
    <>
      <path d="M27 38 L42 32" stroke={line} strokeWidth="4.5" strokeLinecap="round" />
      <path d="M73 38 L58 32" stroke={line} strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="36" cy="47" r="4.5" fill={line} />
      <circle cx="64" cy="47" r="4.5" fill={line} />
      <path d="M35 74 Q50 61 65 74" stroke={line} strokeWidth="5" fill="none" strokeLinecap="round" />
      <motion.path
        d="M35 55 Q31 62 35 65 Q39 62 35 55 Z"
        fill={fill === INK ? '#60A5FA' : '#E0F2FE'}
        stroke={line}
        strokeWidth="1.2"
        animate={play ? { y: [0, 14], opacity: [1, 0] } : { y: 0, opacity: 1 }}
        transition={{ duration: 0.9, repeat: play ? Infinity : 0, repeatDelay: 0.3, ease: 'linear' }}
      />
    </>
  )
}

function Scream({ line, play }: { line: string; play: boolean }) {
  return (
    <>
      <path d="M26 30 Q34 22 43 29" stroke={line} strokeWidth="4.5" fill="none" strokeLinecap="round" />
      <path d="M74 30 Q66 22 57 29" stroke={line} strokeWidth="4.5" fill="none" strokeLinecap="round" />
      <ellipse cx="36" cy="43" rx="5.5" ry="7" fill={line} />
      <ellipse cx="64" cy="43" rx="5.5" ry="7" fill={line} />
      <motion.ellipse
        cx="50"
        cy="69"
        rx="11"
        ry="14"
        fill={line}
        style={{ originX: '50px', originY: '62px' }}
        animate={{ scaleY: play ? [1, 1.2, 1] : 1 }}
        transition={{ duration: 0.4, repeat: play ? Infinity : 0, repeatDelay: 0.5, ease: 'easeOut' }}
      />
    </>
  )
}

function Angry({ line, play }: { line: string; play: boolean }) {
  return (
    <>
      <motion.g animate={{ y: play ? [0, 2.5, 0] : 0 }} transition={{ duration: 0.4, repeat: play ? Infinity : 0, repeatDelay: 0.5 }}>
        <path d="M25 33 L44 42" stroke={line} strokeWidth="6" strokeLinecap="round" />
        <path d="M75 33 L56 42" stroke={line} strokeWidth="6" strokeLinecap="round" />
      </motion.g>
      <circle cx="37" cy="50" r="4.5" fill={line} />
      <circle cx="63" cy="50" r="4.5" fill={line} />
      <rect x="34" y="65" width="32" height="11" rx="3" fill={line} />
      <path d="M42 65 V76 M50 65 V76 M58 65 V76 M34 70.5 H66" stroke={line === INK ? '#F8FAFC' : '#0B0C14'} strokeWidth="1.5" opacity="0.8" />
    </>
  )
}
