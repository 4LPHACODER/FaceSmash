import React from 'react'

import { navigate, type Navigate } from '../../lib/navigate'

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string
  onNavigate?: Navigate
}

/** A real <a href> that routes through the site navigator, so keyboard and middle-click still work. */
export function SiteLink({ href, onNavigate, onClick, children, ...rest }: Props) {
  return (
    <a
      href={href}
      onClick={(e) => {
        onClick?.(e)
        if (e.metaKey || e.ctrlKey || e.shiftKey) return
        e.preventDefault()
        navigate(href, onNavigate)
      }}
      {...rest}
    >
      {children}
    </a>
  )
}
