import type { ExpressionId } from '../../shared/config/product'

export type GalleryItem = {
  id: string
  faces: ExpressionId[]
  round: number
  caption: string
  tilt: number
  aspect: string
}

/** Illustrated placeholders. Replace with authorized gameplay photographs only. */
export const GALLERY: GalleryItem[] = [
  { id: 'g1', faces: ['smile'], round: 1, caption: 'first try, nailed it', tilt: -2, aspect: '4 / 5' },
  { id: 'g2', faces: ['scream'], round: 3, caption: 'the neighbours heard nothing', tilt: 1.5, aspect: '1 / 1' },
  { id: 'g3', faces: ['smile', 'scream', 'angry', 'sad'], round: 2, caption: 'game night chaos', tilt: -1, aspect: '1 / 1' },
  { id: 'g4', faces: ['sad'], round: 4, caption: 'Oscar-worthy pout', tilt: 2, aspect: '3 / 4' },
  { id: 'g5', faces: ['angry'], round: 5, caption: 'don’t talk to me', tilt: -2.5, aspect: '1 / 1' },
  { id: 'g6', faces: ['smile', 'angry'], round: 6, caption: 'one of us got the memo', tilt: 1, aspect: '4 / 3' },
  { id: 'g7', faces: ['scream'], round: 7, caption: 'streak ×5!!', tilt: -1.5, aspect: '4 / 5' },
  { id: 'g8', faces: ['smile'], round: 8, caption: 'champion energy', tilt: 2.5, aspect: '1 / 1' },
  { id: 'g9', faces: ['sad'], round: 2, caption: 'missed by 0.1s', tilt: -1, aspect: '1 / 1' },
  { id: 'g10', faces: ['angry'], round: 9, caption: 'hard mode face', tilt: 1.5, aspect: '3 / 4' },
  { id: 'g11', faces: ['scream', 'sad', 'smile'], round: 4, caption: 'three-way tie', tilt: -2, aspect: '1 / 1' },
  { id: 'g12', faces: ['smile'], round: 12, caption: 'final round grin', tilt: 1, aspect: '4 / 5' },
]
