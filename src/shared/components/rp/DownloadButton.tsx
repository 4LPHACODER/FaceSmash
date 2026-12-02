import React from 'react'
import { Clock } from 'lucide-react'

import { AndroidIcon, WindowsIcon } from './Brand'
import {
  ANDROID_CONFIG,
  DOWNLOAD_CONFIG,
  getAndroidHref,
  getDownloadHref,
  isAndroidLocal,
  isAndroidReady,
  isDownloadReady,
  isLocalDownload,
} from '../../config/download'

type Platform = 'windows' | 'android'

type Props = {
  platform?: Platform
  label?: string
  size?: 'md' | 'lg'
  fullWidth?: boolean
  /** Secondary look, for a platform shown beside the main one. */
  variant?: 'primary' | 'secondary'
  className?: string
}

/**
 * The one download control for each platform. It reads the platform's config and either
 * links to the real release (a direct anchor; nothing is fetched until the visitor clicks)
 * or, if the platform is switched off in config, shows a disabled state. It never fakes progress or success.
 */
export function DownloadButton({
  platform = 'windows',
  label,
  size = 'md',
  fullWidth = false,
  variant = 'primary',
  className = '',
}: Props) {
  const p = PLATFORMS[platform]
  const ready = p.ready()
  const text = label ?? p.label
  const Icon = p.icon
  const pad = size === 'lg' ? 'px-6 py-4' : 'px-5 py-3'

  if (!ready) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        className={`flex cursor-not-allowed items-center gap-3 rounded-xl border border-line bg-elevated ${pad} text-left ${fullWidth ? 'w-full' : ''} ${className}`}
      >
        <Icon className="size-5 shrink-0 text-ink-2" />
        <span className="min-w-0">
          <span className="block font-display text-[15px] font-semibold whitespace-nowrap text-ink">{text}</span>
          <span className="flex items-center gap-1.5 text-xs whitespace-nowrap text-ink-2">
            <Clock className="size-3" aria-hidden="true" />
            {p.soon}
          </span>
        </span>
      </button>
    )
  }

  const look =
    variant === 'primary'
      ? 'bg-accent text-white hover:bg-[#7C4DEB]'
      : 'border border-line bg-card text-ink hover:bg-elevated'
  return (
    <a
      href={p.href()}
      {...(p.local() ? { download: p.fileName } : { target: '_blank', rel: 'noopener noreferrer' })}
      className={`group flex items-center gap-3 rounded-xl ${look} ${pad} text-left transition-[background-color,transform] duration-150 ease-out active:scale-[0.98] ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      <Icon className="size-5 shrink-0 transition-transform duration-150 ease-out group-hover:-translate-y-0.5" />
      <span className="min-w-0">
        <span className="block font-display text-[15px] font-semibold whitespace-nowrap">{text}</span>
        <span className={`block text-xs whitespace-nowrap ${variant === 'primary' ? 'text-white/80' : 'text-ink-2'}`}>{p.meta()}</span>
      </span>
    </a>
  )
}

const PLATFORMS: Record<
  Platform,
  {
    label: string
    soon: string
    icon: (props: { className?: string }) => React.ReactElement
    fileName: string
    ready: () => boolean
    href: () => string
    local: () => boolean
    meta: () => string
  }
> = {
  windows: {
    label: 'Download for Windows',
    soon: 'Currently unavailable',
    icon: WindowsIcon,
    fileName: DOWNLOAD_CONFIG.fileName,
    ready: isDownloadReady,
    href: getDownloadHref,
    local: isLocalDownload,
    meta: () =>
      [DOWNLOAD_CONFIG.platform, DOWNLOAD_CONFIG.architecture, DOWNLOAD_CONFIG.version, DOWNLOAD_CONFIG.fileSize]
        .filter(Boolean)
        .join(' · '),
  },
  android: {
    label: 'Download for Android',
    soon: 'Currently unavailable',
    icon: AndroidIcon,
    fileName: ANDROID_CONFIG.fileName,
    ready: isAndroidReady,
    href: getAndroidHref,
    local: isAndroidLocal,
    meta: () =>
      ANDROID_CONFIG.playStoreUrl
        ? 'Get it on Google Play'
        : [ANDROID_CONFIG.platform, 'APK', ANDROID_CONFIG.version, ANDROID_CONFIG.fileSize].filter(Boolean).join(' · '),
  },
}
