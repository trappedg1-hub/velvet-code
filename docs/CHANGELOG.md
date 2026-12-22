# Changelog

All notable changes to **LIVE BLUSH** are documented in this file.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [0.0.3-p1b] - 2026-12-22 — Phase 1A Heroine Lock + Phase 1B Style Canon (Reina "ReiVolt")

### Approved
- **Candidate C — Reina "ReiVolt" Morimoto approved** as the heroine (23, adult, tall curvy gap-moe beauty): a **broke beginner late-night streamer** — cracked laptop, `480p` clip-on webcam, budget USB mic on a taped boom, one ring light, noodle cup, thin-wall whisper comedy.
- **Canon correction (user: "Она стример не диджей")**: an earlier draft made her a bedroom DJ. All DJ language, props, jargon, mechanics and colours were removed from the bible, voice bible, colour script, backlog and UI copy; the Webcam POV test was **regenerated** with a streamer desk and no turntables/controllers.

### Added
- `/docs/character_bible.md` — **locked** `STYLE PREFIX` (Korean webtoon/manhwa + bold-contour hybrid), verbatim `IDENTITY BLOCK`, `S1_CANON` outfit, expression/pose discipline, 7-step prompt assembly order, do/never rules, asset naming + manifest convention.
- `/docs/color_script.md` — 30-value locked hex palette, runtime blush/heat gradient string, 3 lighting kits (`KIT_MONITOR_LAMP` / `KIT_NEON_RIM` / `KIT_GOLDEN_BACKLIGHT`), hosiery overlay table with the inverse-grazing rule, stage mood arc, colorist QA gate.
- `/docs/voice_bible.md` — vocal identity, stage-by-stage RU/EN signature lines (native RU), 5 reusable comedy mechanics, bubble length rules, Phase 6 audio intent, compliance guardrails.
- `prototypes/p1b-style/render-p1b-sheets.mjs` — runs the production chroma pipeline over the 3 style directions and composites the Studio Dailies sheet.
- `prototypes/p1b-style/p1b_style_and_pov_sheet.png` — A/B/C style directions + 480p webcam POV test.
- `assets_source/derived/p1b/style_test_webcam_pov_480p.webp` — `480x640` in-game 480p webcam proof.

### Measured
- Keyed reference sprites (Reina, `S1_CANON`): `65.0 / 70.5 / 76.3 KB` WebP at `q86`, sizes `381–391 × 1132`, bottom-center anchor `0.4987, 0.9938`, **zero green fringe** on silver-lilac hair.
- 480p POV proof: `480×640`, `53.7 KB` WebP.

### Changed
- `docs/character_candidates.md` — Candidate C rewritten as a beginner streamer; approval + correction recorded; Phase 1A identity wording marked superseded by the bible.
- `src/i18n/en.json` + `src/i18n/ru.json` — phase badge → `PHASE 1B · CANON LOCKED`, canon footer → Reina's canon line (`BEGINNER STREAMER` / `НАЧИНАЮЩИЙ СТРИМЕР`), placeholder subtitle updated.

## [0.0.2-p0.5] - 2026-12-22 — Phase 0.5: Open-Source Research, Stack Lock & 2 Technical PoCs
### Added
- **Research & Architecture Decisions (`/docs` & `/assets_source/prompts`)**:
  - `/docs/RESEARCH.md` — full `D1–D10` open-source repository & npm evaluation with live verified licenses, bundle sizes, and `ADOPT / MAYBE / REJECT` verdicts (including Compliance Veto on unlicensed `jsfxr` and proprietary `Live2D Cubism`).
  - `/docs/consistency_playbook.md` — Arena `generate_image({ images: [...] })` consistency pipeline, 6-point adult/5-toe/hosiery QA gate, and optional local ComfyUI Plan B notes.
  - `/docs/TECH_DECISIONS.md` — final stack lock across rendering, state, big numbers, webtoon reader, Web Audio + `ZzFX`, native RU/EN i18n, and `sharp` asset pipeline.
  - `/assets_source/prompts/library.md` — starter modular style prefixes, camera/POV snippets, 5-toe anchors, and chroma background rules.
- **Proofs of Concept (`/tools` & `/prototypes` — excluded from game bundle)**:
  - **PoC A (`/tools/chroma-cutout.mjs` + `/prototypes/poc-a-chroma/`)**: `sharp` (`Apache-2.0`) color-difference soft-ramp chroma key + green/magenta despill + auto-trim + anchor calculation → `7.5 KB` transparent `WebP`, verified on semi-sheer violet chiffon + `20D` stocking + green hair spill (`tests/chromaCutout.test.ts`).
  - **PoC B (`/prototypes/puppet-webcam-poc.html` + `/prototypes/poc-b-puppet/`)**: 60fps 7-layer 2D mannequin puppet (3.5s breath, `100ms` blink, strip-sheared hair sway, runtime `20D`/Pearl/Fishnet hosiery mask swap) + WebGL2 GLSL `480p` fisheye/chromatic/grain/smudge Webcam POV filter.

## [0.0.1-p0] - 2026-12-22 — Phase 0 Scaffold + Studio Mode (v1.8) + Fabric/Hosiery Craft Research
### Added
- **Studio Governance & Specifications (`/docs`)**:
  - Consolidated `/docs/MASTER_BRIEF.md` (`v1.8` hierarchy) + verbatim `/docs/ADDENDUM_v1.1.md`, `/docs/ADDENDUM_v1.2.md`, `/docs/ADDENDUM_v1.3.md`, and `/docs/ADDENDUM_v1.8_STUDIO.md`.
  - `/docs/CAPABILITY_AUDIT.md`, `/docs/STATE.md`, `/docs/BACKLOG.md`, `/docs/COMPLIANCE_CHECKLIST.md`, `/docs/STUDIO_NOTES.md`, `/docs/ROADMAP.md`, `/docs/CREDITS.md`, and `/docs/THIRD_PARTY.md`.
- **Fabric, Sheer, Mesh & Hosiery Research + Generator Upgrade**:
  - `/docs/FABRIC_AND_HOSIERY_RESEARCH.md` — optical physics of `10D–80D` nylon hosiery (filament gap occlusion at grazing angles, anisotropic satin streaks, warm subcutaneous blush bleed), diamond warp-knit fishnet topology & moiré countermeasures, non-explicit adult anime/manhwa tension/compression fold grammar, elastic skindentation (`Seam Stress`), 5-toe hosiery reinforcement zones, and colorist hex ramps for the 3 Studio Lighting Kits.
  - `/assets_source/prompts/fabric_library.md` — modular, filter-safe outfit, hosiery, and lighting prompt presets + refusal softening ladder.
  - `/tools/fabric-prompt-helper.mjs` (`+.d.mts`) — CLI & ES module composing optical fabric/hosiery blocks and linting prompts for Section 1 safety & saboteur tokens.
- **Project Scaffold, CI & Playable Placeholder Shell**:
  - TypeScript + Vite 8 + Vitest 5 (`0` audit vulnerabilities, `16.27 KB` gzipped build) + `.github/workflows/ci-pages.yml`.
  - `/public/assets/asset_manifest.json` + `/tools/check-assets.mjs` budget/schema/i18n parity gate.
  - Playable bilingual (`RU / EN`) placeholder shell: `<meta name="robots" content="noindex, nofollow">`, first-launch **18+ Age Gate**, StreamNest HUD, `"Rent this month ($450)"` goal bar, procedural 60fps 23+ adult streamer silhouette placeholder, **ROOM CAM / WEBCAM POV (480p)** switch with cracked lens & **Lens Poke (`BOOP!`)**, `Foot Content ON/OFF`, `Streamer-Safe Blur`, and **Boss Key (`Esc`)**.
  - 13 Vitest unit tests across 4 suites (`economy`, `manifest`, `store`, `fabricPrompt`).
