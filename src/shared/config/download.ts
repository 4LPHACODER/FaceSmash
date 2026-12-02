/**
 * Centralized Windows download configuration.
 *
 * EVERY download button on the site reads from this object — change it here only.
 *
 * Local hosting (Vite / any static host):
 *   public/
 *   └── downloads/
 *       └── ReactionPaper.exe      ← uploaded by the project owner after it is built and verified
 *
 * GitHub Releases (alternative):
 *   set `githubReleaseUrl` to the direct asset URL, e.g.
 *   https://github.com/OWNER/REPOSITORY/releases/download/VERSION/ReactionPaper.exe
 *
 * Set `available` to false to take a download offline; its buttons then turn disabled. Never set `version`, `fileSize` or `sha256` to
 * values that have not been measured from the real artifact.
 *
 * If the build needs DLLs / resource folders (PyInstaller onedir), ship the whole
 * folder as a ZIP (`releaseType: 'zip'`) or a Setup EXE (`releaseType: 'setup'`)
 * instead of a lone executable.
 */
export type ReleaseType = 'exe' | 'setup' | 'zip'

export const DOWNLOAD_CONFIG = {
  windowsExeUrl: '/downloads/ReactionPaper.exe',
  githubReleaseUrl: null as string | null,
  fileName: 'ReactionPaper.exe',
  platform: 'Windows',
  architecture: 'x64',
  releaseType: 'exe' as ReleaseType,
  version: null as string | null,
  fileSize: null as string | null,
  sha256: null as string | null,
  /** true / false once the owner confirms code-signing status; null = unknown */
  signed: null as boolean | null,
  available: true,
}

/** The URL every button points at: a GitHub release asset wins over the local file. */
export function getDownloadHref(): string {
  return DOWNLOAD_CONFIG.githubReleaseUrl ?? DOWNLOAD_CONFIG.windowsExeUrl
}

export function isDownloadReady(): boolean {
  return DOWNLOAD_CONFIG.available && getDownloadHref().length > 0
}

/** Same-origin files get the `download` attribute; external release assets open directly. */
export function isLocalDownload(): boolean {
  return DOWNLOAD_CONFIG.githubReleaseUrl === null
}

/**
 * Android download configuration. Same rules as Windows: nothing is offered until a
 * real, verified build exists.
 *
 * GitHub Release: set `githubReleaseUrl` to the APK asset URL (the APK is too large for git).
 * Local APK:       public/downloads/FaceSmash-v1.0.0.apk (git-ignored; dev only)
 * Google Play:     set `playStoreUrl` to the real store listing (it wins over both).
 */
export const ANDROID_CONFIG = {
  apkUrl: '/downloads/FaceSmash-v1.0.0.apk',
  githubReleaseUrl: 'https://github.com/4LPHACODER/FaceSmash/releases/download/v2.0.0/FaceSmash-v1.0.0.apk' as string | null,
  playStoreUrl: null as string | null,
  fileName: 'FaceSmash-v1.0.0.apk',
  platform: 'Android',
  /** e.g. 'Android 10 or later' — only once tested */
  minimumOs: null as string | null,
  version: '2.0.0' as string | null,
  fileSize: '122 MB' as string | null,
  sha256: 'c4016e913469d6fac9bd7cb35c186a7054858e4af5c5b11781da88e3622c6aa5' as string | null,
  available: true,
}

export function getAndroidHref(): string {
  return ANDROID_CONFIG.playStoreUrl ?? ANDROID_CONFIG.githubReleaseUrl ?? ANDROID_CONFIG.apkUrl
}

export function isAndroidReady(): boolean {
  return ANDROID_CONFIG.available && getAndroidHref().length > 0
}

/** A same-origin APK gets the `download` attribute; a store listing or release asset opens directly. */
export function isAndroidLocal(): boolean {
  return ANDROID_CONFIG.playStoreUrl === null && ANDROID_CONFIG.githubReleaseUrl === null
}

export const RELEASE_TYPE_LABEL: Record<ReleaseType, string> = {
  exe: 'Standalone executable',
  setup: 'Setup installer',
  zip: 'Portable ZIP',
}
