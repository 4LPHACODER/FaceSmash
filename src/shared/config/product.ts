/**
 * Centralized product facts. Anything set to `null` is a fact the project owner
 * has not supplied yet — the site hides it or says so rather than inventing it.
 */
export const PRODUCT = {
  name: 'REACTION PAPER',
  tagline: 'MAKE A FACE. MAKE IT COUNT.',
  secondaryTagline: 'Your Face. Your Reactions. Your Score.',
  marketing: 'Four expressions. One camera. Endless reactions.',
  category: 'AI-Powered Rhythm and Facial Expression Party Game',
  /** e.g. 'Free to play' — only once confirmed by the owner */
  pricing: null as string | null,
  /** e.g. 'Jane Doe' — used in the footer copyright */
  owner: null as string | null,
  /** Platforms with a real, downloadable release artifact */
  verifiedPlatforms: [] as string[],
  /** Real gameplay video URL. While null, "Watch Gameplay" scrolls to the simulation. */
  gameplayVideoUrl: null as string | null,
}

export type ExpressionId = 'smile' | 'sad' | 'scream' | 'angry'

export const EXPRESSIONS: {
  id: ExpressionId
  label: string
  color: string
  tagline: string
  description: string
  cue: string
}[] = [
  {
    id: 'smile',
    label: 'Smile',
    color: '#FBBF24',
    tagline: 'Show your biggest smile.',
    description: 'Raise your mouth corners and bring your happiest-looking expression to the challenge.',
    cue: 'Mouth corners up',
  },
  {
    id: 'sad',
    label: 'Sad',
    color: '#60A5FA',
    tagline: 'Bring on the dramatic pout.',
    description:
      'Perform a sad-looking gesture using visible eyebrow, mouth-corner, or pouting movements.',
    cue: 'Brows in, corners down',
  },
  {
    id: 'scream',
    label: 'Scream',
    color: '#FB923C',
    tagline: 'Make your loudest-looking face.',
    description:
      'Open your mouth wide and perform an exaggerated scream expression. No actual vocal screaming is required.',
    cue: 'Mouth wide open',
  },
  {
    id: 'angry',
    label: 'Angry',
    color: '#F43F5E',
    tagline: 'Show your fiercest frown.',
    description: 'Lower your eyebrows and create your strongest angry-looking expression.',
    cue: 'Brows down, hard frown',
  },
]

export const EXPRESSION_BY_ID = Object.fromEntries(EXPRESSIONS.map((e) => [e.id, e])) as Record<
  ExpressionId,
  (typeof EXPRESSIONS)[number]
>

export type DifficultyId = 'easy' | 'normal' | 'hard'

export const DIFFICULTIES: {
  id: DifficultyId
  label: string
  color: string
  rounds: number
  intensity: number
  blurb: string
  /** Verified reaction window in seconds, from the game's settings. null = not yet verified. */
  reactionWindowSeconds: number | null
}[] = [
  {
    id: 'easy',
    label: 'Easy',
    color: '#22C55E',
    rounds: 4,
    intensity: 1,
    blurb: 'Relaxed reaction windows for new players.',
    reactionWindowSeconds: null,
  },
  {
    id: 'normal',
    label: 'Normal',
    color: '#8B5CF6',
    rounds: 8,
    intensity: 2,
    blurb: 'A balanced challenge of speed and expression accuracy.',
    reactionWindowSeconds: null,
  },
  {
    id: 'hard',
    label: 'Hard',
    color: '#F43F5E',
    rounds: 12,
    intensity: 3,
    blurb: 'Rapid facial challenges, faster transitions, and intense rhythm-based gameplay.',
    reactionWindowSeconds: null,
  },
]

/** Measured hardware requirements. null = not yet measured; shown as "To be confirmed". */
export const MEASURED_REQUIREMENTS = {
  processor: null as string | null,
  memory: null as string | null,
  graphics: null as string | null,
  storage: null as string | null,
}

/** Only links that exist are shown. Leave null to hide. */
export const SOCIAL_LINKS: { id: string; label: string; url: string | null }[] = [
  { id: 'github', label: 'GitHub', url: null },
  { id: 'facebook', label: 'Facebook', url: null },
  { id: 'instagram', label: 'Instagram', url: null },
  { id: 'tiktok', label: 'TikTok', url: null },
  { id: 'youtube', label: 'YouTube', url: null },
]
