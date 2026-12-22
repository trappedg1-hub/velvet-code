# LIVE BLUSH — Studio State (`STATE.md`)
**Owner**: Executive Producer (`ADDENDUM v1.8`)  
**Last Updated**: 2026-12-22 (UTC)  
**Branch**: `arena/b3cfd93d-velvet-code` (off `main` @ `bb68c4e`)

## Current Gate & Active Status
- **Completed**:
  - **Phase 0**: Tool & Platform Capability Audit (`/docs/CAPABILITY_AUDIT.md`), consolidated Master Brief + Addendums (`v1.1`, `v1.2`, `v1.3`, `v1.8`), TypeScript + Vite + Vitest scaffold, GitHub Pages CI (`.github/workflows/ci-pages.yml`), asset/i18n gates, playable RU/EN placeholder game shell.
  - **Special Studio Study (Fabric, Sheer, Mesh & Hosiery)**: `/docs/FABRIC_AND_HOSIERY_RESEARCH.md`, `/assets_source/prompts/fabric_library.md`, and `/tools/fabric-prompt-helper.mjs`.
  - **Phase 0.5**: Open-Source & Content-Generation Research (`/docs/RESEARCH.md`, `/docs/consistency_playbook.md`, `/docs/TECH_DECISIONS.md`, `/assets_source/prompts/library.md`) + **PoC A** (`tools/chroma-cutout.mjs` soft-ramp despill WebP pipeline) + **PoC B** (`prototypes/puppet-webcam-poc.html` 7-layer 2D puppet + WebGL2 480p webcam shader).
- **Next Scheduled Phase**: **Phase 1A** (`ADDENDUM v1.1` — `/docs/character_candidates.md` with 3 distinct grounded 23-year-old beginner streamer concepts + full-body & bust-up chroma-green generations + Studio Dailies contact sheet). **Awaiting user `"OK"`**.
- **Asset Budget Watch**:
  - Stage 0/1 asset payload: `0 KB` external images (`< 3,072 KB` cap).
  - Runtime JS+CSS bundle: `< 35 KB` uncompressed (`0` runtime npm dependencies in Phase 0).

## Risk Register
| Risk | Severity | Owner | Mitigation |
| :--- | :--- | :--- | :--- |
| Character drift across 100+ sprites without numeric RNG seeds | High | Art Director / Tech Artist | Lock turnaround Canon Sheet in P1C and pass in `generate_image({ images: [...] })` + verbatim `STYLE PREFIX` + `IDENTITY BLOCK`. |
| Foot / 5-toe anatomy errors & fishnet moiré in diffusion models | High | Mangaka / Tech Artist | Socks/sheer reinforced-toe recipes first (`FABRIC_AND_HOSIERY_RESEARCH.md §4.4`), separate foreground foot sprites, runtime fishnet overlay for full-body scale. |
| Single-branch Arena session constraint | Low | DevOps | Commit phase checkpoints cleanly on `arena/b3cfd93d-velvet-code` and open/update PR to `main`. |
