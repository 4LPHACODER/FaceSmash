import React from 'react'

import { Dialog } from '../../shared/components/rp/Dialog'

/** Only rendered when a real gameplay video URL is configured in PRODUCT.gameplayVideoUrl. */
export function VideoModal({ open, onClose, src }: { open: boolean; onClose: () => void; src: string }) {
  return (
    <Dialog open={open} onClose={onClose} label="Reaction Paper gameplay video" className="max-w-5xl">
      <video src={src} controls className="aspect-video w-full rounded-2xl border border-line bg-black" />
    </Dialog>
  )
}
