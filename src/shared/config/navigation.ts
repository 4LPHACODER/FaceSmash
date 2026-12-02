/**
 * Every link on the site is an href. Section links are `/#id`; pages are real paths.
 * In a React Router app, map these to <Link>; here the prototype resolves them.
 */
export const NAV_ITEMS = [
  { label: 'Home', href: '/#top' },
  { label: 'About', href: '/#about' },
  { label: 'Features', href: '/#features' },
  { label: 'How to Play', href: '/#how-to-play' },
  { label: 'Game Modes', href: '/#game-modes' },
  { label: 'Gallery', href: '/#gallery' },
  { label: 'FAQ', href: '/#faq' },
]

export const FOOTER_COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'About', href: '/#about' },
      { label: 'Features', href: '/#features' },
      { label: 'Game Modes', href: '/game-modes' },
      { label: 'How to Play', href: '/how-to-play' },
      { label: 'Download', href: '/download' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'System Requirements', href: '/system-requirements' },
      { label: 'Installation Guide', href: '/installation-guide' },
      { label: 'FAQ', href: '/#faq' },
      { label: 'Release Notes', href: '/release-notes' },
      { label: 'Troubleshooting', href: '/support' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Use', href: '/terms' },
      { label: 'Third-Party Licenses', href: '/licenses' },
    ],
  },
]

/** Route → landing-page section, for routes that are sections of the home page. */
export const SECTION_ROUTES: Record<string, string> = {
  '/': 'top',
  '/download': 'download',
  '/how-to-play': 'how-to-play',
  '/game-modes': 'game-modes',
  '/gallery': 'gallery',
  '/system-requirements': 'requirements',
}
