# Technical Stack Decisions (`TECH_DECISIONS.md`)

**Studio Credits (`ADDENDUM v1.8` & `ADDENDUM v1.3 §E.5`)**  
- **Lead**: Lead Engineer, Technical Artist  
- **Support**: Game Director, Sound Director, Localization Lead, DevOps Engineer  

Each decision below reflects live package/license verification in [`/docs/RESEARCH.md`](RESEARCH.md) and hands-on benchmarking in `/tools` and `/prototypes`.

---

## 1. Render & Heroine Animation Engine: **DOM/CSS UI + Hybrid Canvas 2D Puppet & WebGL2 Post-FX Filter**
We adopt HTML/CSS for crisp, accessible mobile UI (`>= 44 px` touch zones, scalable Cyrillic/Latin typography, scroll drawers) paired with a custom **Layered Canvas 2D Puppet Renderer + Lightweight WebGL2 GLSL Post-Process Shader** (`0 KB` external runtime dependencies, `~8 KB` custom TypeScript). Unlike `phaser` (`>350 KB`) or proprietary `Live2D Cubism` (commercial license & `.moc3` rigging blocker), our hybrid rig animates 6–8 WebP layers at a locked 60fps on mid-range phones (3.5s sine breathing, strip-sheared hair sway, random 2–6s `100ms` blinks, `multiply`/`overlay` hosiery denier & fishnet masks, and `150ms` tap squash-and-stretch), while the WebGL2 pass delivers authentic 480p→1080p Webcam POV fisheye, radial chromatic aberration, scanlines, grain, and lens smudges with automatic Canvas 2D fallback. `pixi.js@8.24.0` (`MIT`) remains our pre-vetted escalation option if Phase 4 ever demands dense multi-bone FFD meshes.

## 2. State Management & Persistence: **Custom Deterministic TypeScript Store + Native `CompressionStream`**
We retain and expand our zero-dependency `GameStore` (`/src/core/store.ts`) with pure reducer/tick functions, selector-based DOM subscriptions, `localStorage` 10-second autosave, and explicit `saveVersion` migration steps (`v1 → v2 → ...`). Export/import save strings use browser-native `CompressionStream('deflate-raw')` + Base64URL encoding (with uncompressed Base64 JSON fallback for headless tests), avoiding external state/compression libraries while keeping every tick 100% deterministic under Vitest.

## 3. Economy Math & Big Numbers: **IEEE-754 `number` (`0` → `10^308`) with Category-Separated Multipliers**
Because our 5-stage grounded progression (`"Rent $450"` → comfortable earned studio across ~12 hours to first Prestige) uses additive multipliers *within* upgrade categories and multiplicative scaling *between* categories, values stay comfortably within `$1` to `$10^30` (and IEEE-754 `number` reaches `1.79 × 10^308` natively with `K / M / B / T / aa..zz` formatting). This gives zero object-allocation overhead per frame; `break_infinity.js@2.2.0` (`MIT`, `~4 KB` gzip) is pre-approved as a drop-in adapter only if late-game multi-prestige scaling ever approaches `10^250`.

## 4. Webtoon Cutscene Format: **Typed JSON Beat/Panel Schema + Native Vertical-Scroll Reader**
Story scenes (3+ per stage, including comedic feet/POV beats and the Stage 5 Flip) are authored as typed JSON descriptors specifying panel aspect (`beat_small`, `wide_reaction`, `splash_payoff`), image asset IDs, parallax depth, dynamic halftone/speed-line flags, speech-bubble coordinates, and bilingual SFX lettering (`DOKI DOKI` / `ТУК-ТУК`). Keeping dialogue and SFX in DOM/Canvas overlays rather than baked into generated images guarantees crisp phone readability, zero AI-garbled text, and 100% asset reuse across Russian and English.

## 5. Audio Architecture: **Web Audio API Stem Mixer + `ZzFX`-Style Procedural SFX Synthesizer**
We reject `jsfxr` due to missing SPDX license metadata in npm (`v1.4.1`) and instead pair a clean `< 1.5 KB` `MIT`/clean-room Web Audio procedural synthesizer (for zero-latency tap pops, coin dings, `"BOOP!"` lens squishes, speech-bubble blips, and comic ban sirens) with a native `AudioContext` + `GainNode` stem mixer for Stage 1–5 lo-fi/synth-pop `.ogg`/`.mp3` loops (including `-6 dB` event ducking and automatic first-pointer `ctx.resume()` unlock on iOS/Android).

## 6. Localization & Text Content Pipeline: **Native Bilingual JSON (`RU` + `EN`) + `Intl.PluralRules` + CI Linter**
All UI, `80+` dares, heroine catchphrases, and `150+` StreamNest chat lines live in structured `RU` and `EN` JSON modules written natively in both languages (never machine-literal). Russian and English pluralization (`1 саб / 2 саба / 5 сабов`) uses standard `Intl.PluralRules` (`0 KB`), and `/tools/check-assets.mjs` + `/tools/fabric-prompt-helper.mjs` enforce 100% key parity, `requiresFootContent` tagging, length caps, and Section 1 safety rules on every CI run.

## 7. Asset Post-Processing Tooling: **`sharp` (`Apache-2.0`) YCbCr/HSV Despill Chroma-Key CLI**
We standardize on `/tools/chroma-cutout.mjs` powered by `sharp@0.35.6` (`Apache-2.0`, dev/CLI only — `0 KB` in browser bundle). Unlike `rembg` (whose newer segmentation weights carry mixed/non-commercial licenses and eat holes into sheer `20D` stockings), our color-difference soft-ramp chroma key + green spill neutralizer deterministically cuts out `#00FF00` / `#FF00FF` generations in `< 80 ms` per sprite, preserves semi-sheer fabric edges, auto-trims, computes bottom-center rig anchors, encodes `<= 250 KB` WebP files, and builds numbered Studio Dailies contact sheets.
