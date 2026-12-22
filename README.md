# LIVE BLUSH *(working title)*

> **18+ Adult Audience Disclaimer**: Fictional characters only. Every character depicted or referenced in this game is a consenting adult (23+ years old). Content is comedic anime/manhwa ecchi & suggestive fan-service — strictly non-explicit.

Browser-based mobile-first (`9:16` portrait + desktop two-panel) idle/clicker game built with **TypeScript + Vite**.

## Current Phase: **Phase 0 (Scaffold, CI & Playable Placeholder Shell)**
- Consolidated specs in [`/docs/MASTER_BRIEF.md`](docs/MASTER_BRIEF.md) + Addendums [`v1.1`](docs/ADDENDUM_v1.1.md), [`v1.2`](docs/ADDENDUM_v1.2.md), [`v1.3`](docs/ADDENDUM_v1.3.md).
- Verified sandbox & image-generation audit in [`/docs/CAPABILITY_AUDIT.md`](docs/CAPABILITY_AUDIT.md).
- Playable placeholder shell with **18+ Age Gate**, **RU / EN** localization, **Room Cam / Webcam POV (480p)** toggle + **Lens Poke (`BOOP!`)**, procedural 60fps adult silhouette placeholder (zero AI heroine art generated prior to Phase 1A approval), **Foot Content ON/OFF** toggle, **Streamer-Safe Blur**, and **Boss Key (`Esc`)**.

## Quick Start

```bash
# Install dependencies
npm install

# Start development server (binds to 0.0.0.0:5173)
npm run dev

# Run full verification suite (typecheck + Vitest + asset/i18n gates + production build)
npm run verify

# Preview static production build
npm run preview
```

## Project Structure

```text
/src
  /core        Store, game loop, versioned save shell, asset manifest resolver
  /economy     Big-number formatter, exponential upgrade cost math, click/idle formulas
  /i18n        Bilingual RU + EN JSON dictionaries & typed translator (zero hardcoded UI strings)
  /scenes      60fps Canvas 2D stage renderer (procedural placeholder silhouette + Webcam POV filter)
  /systems     Narrative meters (Shyness, Thrill, Ban Risk, Foot Appeal) & sample StreamNest chat
  /ui          18+ Age Gate, Stream HUD, Camera toggle, Meta-goal bar, Tabs, Boss Key
  /vfx         Floating comic numbers (+$, DOKI!, BOOP!), heart/sparkle particles, lens smudges
/public/assets Static optimized assets (`img/`, `audio/`, `fonts/`, `asset_manifest.json`)
/assets_source Canon reference sheets (`canon/`), prompt library (`prompts/`), raw outputs (`raw/` gitignored)
/docs          Master brief, addendums, capability audit, roadmap, changelog, third-party & credits
/tools         Asset manifest, file-size budget (<250 KB/sprite, <3 MB initial), and i18n parity checks
/tests         Vitest unit test suites
```

## Deployment (GitHub Pages)
Pushes to `main` automatically run `.github/workflows/ci-pages.yml` and publish `./dist` to **GitHub Pages** (ensure *Settings → Pages → Source* is set to **GitHub Actions**).
