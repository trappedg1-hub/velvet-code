# Credits & Asset Licenses

All visual, audio, font, and content assets used in **LIVE BLUSH** are tracked here with explicit provenance and license verification.

## Visual Assets
- **Phase 0 Placeholder Shell**: 100% original procedural Canvas/SVG geometry authored in-repo (`/src/scenes/HeroineStage.ts`). Zero external or AI-generated character images used in Phase 0.
- **Phase 1A / 1B — Reina "ReiVolt" Morimoto**: original in-session AI-generated concept art (Arena image generation), prompted and art-directed entirely in this repo. No third-party art, characters, likenesses, or datasets were downloaded, referenced, or sampled. Raw plates live in gitignored `assets_source/raw/`; only keyed, trimmed deliverables are committed (`prototypes/p1b-style/*.webp`, `assets_source/derived/p1b/*`).
- **Prop & brand design**: fictional `StreamNest` platform, `NuvoCam 480` webcam, `WispMic` boom mic, `VoltWave` audio — no real-world trademarks or logos depicted (one early POV test with a real laptop logo was caught and regenerated brand-free).
- **Tooling**: `sharp` (`Apache-2.0`, dev/CLI only) for chroma keying, trimming, and WebP encoding — never shipped to the browser bundle.

## Audio Assets
- **Phase 0**: Silent / optional procedural Web Audio API sine/triangle click blips synthesized in browser code (zero external audio files).

## Fonts
- System UI & geometric rounded font stack (`system-ui`, `Segoe UI`, `Roboto`, `sans-serif`) with full Latin + Cyrillic coverage in Phase 0; permissive OFL fonts (`Rubik` / comic display fallback) to be evaluated in Phase 0.5.
