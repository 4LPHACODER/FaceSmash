import React, { useState } from 'react'

import Home from '../4MBygs7H4Fzfv91fDiAV8c.frame'
import InstallationGuide from '../eFTafWfKDzyinuuADbnmWq.frame'
import ReleaseNotes from '../fPLpEKgXs5qiGjQjvqUfv5.frame'
import PrivacyPolicy from '../pJPosea8azrmzdcTxw99cm.frame'
import TermsAndLicenses from '../tBSs1tGMqarLSAL8Xb71T3.frame'
import Support from '../6AW8b1DUcwieFZsXd2NrRN.frame'

import { SECTION_ROUTES } from '../shared/config/navigation'

const HOME = '4MBygs7H4Fzfv91fDiAV8c'
const INSTALL = 'eFTafWfKDzyinuuADbnmWq'
const RELEASES = 'fPLpEKgXs5qiGjQjvqUfv5'
const PRIVACY = 'pJPosea8azrmzdcTxw99cm'
const LEGAL = 'tBSs1tGMqarLSAL8Xb71T3'
const SUPPORT = '6AW8b1DUcwieFZsXd2NrRN'

/** The size every frame draws at, unless one exports its own. */
export const viewport = 'web'

export const folders = [{ id: 'pages', name: 'Pages', frames: [INSTALL, RELEASES, PRIVACY, LEGAL, SUPPORT] }]

export const args = {
  showBanner: true,
}

export const argTypes = {
  showBanner: { control: 'boolean' },
}

type Props = Partial<typeof args> & { start?: string }

/** Route table: /installation-guide etc. are pages; /download etc. are sections of the home page. */
const PAGE_ROUTES: Record<string, { screen: string; doc?: 'terms' | 'licenses' }> = {
  '/installation-guide': { screen: INSTALL },
  '/release-notes': { screen: RELEASES },
  '/privacy': { screen: PRIVACY },
  '/terms': { screen: LEGAL, doc: 'terms' },
  '/licenses': { screen: LEGAL, doc: 'licenses' },
  '/support': { screen: SUPPORT },
}

export default function ReactionPaperWebsite(props: Props) {
  const { showBanner, start } = { ...args, ...props }
  const [screen, setScreen] = useState(() => start ?? HOME)
  const [doc, setDoc] = useState<'terms' | 'licenses'>('terms')
  const [anchor, setAnchor] = useState<{ id?: string; key: number }>({ key: 0 })

  const onNavigate = (href: string) => {
    const [path = '/', hash] = href.split('#')
    const page = PAGE_ROUTES[path || '/']
    if (page) {
      if (page.doc) setDoc(page.doc)
      setScreen(page.screen)
      return
    }
    setScreen(HOME)
    setAnchor((a) => ({ id: hash ?? SECTION_ROUTES[path || '/'] ?? 'top', key: a.key + 1 }))
  }

  if (screen === INSTALL) return <InstallationGuide onNavigate={onNavigate} />
  if (screen === RELEASES) return <ReleaseNotes onNavigate={onNavigate} />
  if (screen === PRIVACY) return <PrivacyPolicy onNavigate={onNavigate} />
  if (screen === LEGAL) return <TermsAndLicenses doc={doc} onNavigate={onNavigate} />
  if (screen === SUPPORT) return <Support onNavigate={onNavigate} />
  return <Home showBanner={showBanner} onNavigate={onNavigate} anchor={anchor.id} anchorKey={anchor.key} />
}
