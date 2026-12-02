# Reaction Paper

Marketing site for **Reaction Paper**, a camera party game where players match four expressions — smile, sad, scream, and angry — on Easy, Normal, or Hard.

The site is a Vite + React + Tailwind app. Download buttons, navigation, and product copy all read from shared config, so a release update is a file drop plus one config change.

Originally exported from [this design](https://www.magicpatterns.com/os/tBPEtaE9rfA2z8tL4eBtk6?file=23LZ5SFJMTdGUeN2cHvKaU) on [Magic Patterns](https://magicpatterns.com).

## Requirements

- Node.js 20 or later
- npm

## Scripts

```bash
npm install      # install dependencies
npm run dev      # local site at http://localhost:5173
npm run build    # static output in dist/
npm run preview  # serve the production build
```

## Downloads

Every Windows and Android button reads [`src/shared/config/download.ts`](src/shared/config/download.ts).

| Platform | Where it is served from |
| --- | --- |
| Windows x64 | `public/downloads/ReactionPaper.exe` in git (`/downloads/ReactionPaper.exe`) |
| Android 1.0.0 | GitHub Release asset set in `ANDROID_CONFIG.githubReleaseUrl` |

The APK is about 122 MiB, which is over GitHub's 100 MB push limit, so `*.apk` is git-ignored. Host it as a GitHub Release asset:

1. On GitHub, open the repository and go to **Releases → Draft a new release**.
2. Set the tag to `v1.0.0` and attach `FaceSmash-v1.0.0.apk` from your machine.
3. Publish, then copy the asset's download URL into `ANDROID_CONFIG.githubReleaseUrl`.

The local APK under `public/downloads/` is only for `npm run dev`. Delete it before running `npm run build` or deploying `dist/`, or the build will include it.

For a new version, update `githubReleaseUrl`, `fileName`, and `version` together. Set `available` to `false` to disable a platform’s buttons. Leave `fileSize` and `sha256` empty unless you have measured them from the file you are shipping.

Each platform's `githubReleaseUrl` overrides its local file. For Android, a Play Store URL (`playStoreUrl`) overrides both.

## Where to edit

| Change | File |
| --- | --- |
| Download URLs, versions, availability | [`src/shared/config/download.ts`](src/shared/config/download.ts) |
| Name, tagline, expressions, difficulties | [`src/shared/config/product.ts`](src/shared/config/product.ts) |
| Nav and footer links | [`src/shared/config/navigation.ts`](src/shared/config/navigation.ts) |

`product.ts` leaves unknown facts as `null` (owner, price, measured hardware). The site hides those instead of inventing them.

## Pages

Home sections: About, Features, How to Play, Game Modes, Gallery, FAQ, Download, and System Requirements.

Standalone pages:

- `/installation-guide`
- `/release-notes`
- `/privacy`
- `/terms`
- `/licenses`
- `/support`

`/download`, `/how-to-play`, `/game-modes`, `/gallery`, and `/system-requirements` scroll to sections on the home page.
