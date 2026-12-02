import React from 'react'

import { DocBlock, DocPage } from '../shared/components/rp/DocPage'
import type { Navigate } from '../shared/lib/navigate'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function PrivacyPolicy(props: Props) {
  const { onNavigate } = { ...args, ...props }
  return (
    <DocPage
      eyebrow="PRIVACY POLICY"
      title="Your face stays on your computer."
      intro="How the Reaction Paper desktop game and this website handle camera frames, photographs and data."
      draft
      onNavigate={onNavigate}
    >
      <DocBlock title="Camera processing">
        <p>
          The game analyzes webcam frames on your computer to check whether a requested facial gesture was performed.
          Facial expression processing is designed to run locally, without sending camera frames to a server.
        </p>
        <p>Raw webcam video is not stored by default.</p>
      </DocBlock>
      <DocBlock title="Reaction photographs">
        <ul>
          <li>Photographs are captured only with appropriate consent.</li>
          <li>You can play without authorizing photograph capture.</li>
          <li>In multiplayer, each participant’s photographs in a group report require their consent.</li>
          <li>You can review, manage and delete photographs the application manages.</li>
        </ul>
      </DocBlock>
      <DocBlock title="Reaction Papers and game history">
        <p>
          Generated Reaction Paper PDFs and local game history (stored with SQLite) are saved on your computer. There is
          no automatic cloud upload of facial images.
        </p>
      </DocBlock>
      <DocBlock title="Identity">
        <p>
          Reaction Paper recognizes performed gestures such as a smile or a frown. It is not designed to identify who
          you are or to determine your actual emotions.
        </p>
      </DocBlock>
      <DocBlock title="This website">
        <p>
          The website does not use your camera. The gameplay simulation runs in your browser with buttons only. The
          Windows file is transferred only when you choose to download it.
        </p>
      </DocBlock>
      <DocBlock title="Contact">
        <p>Contact details will be provided by the project owner before publication.</p>
      </DocBlock>
    </DocPage>
  )
}

export const args = {}
