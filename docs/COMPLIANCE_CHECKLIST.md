# Compliance & License Gate Checklist (`COMPLIANCE_CHECKLIST.md`)
**Owner**: Compliance & License Officer (`ADDENDUM v1.8` — **VETO Authority**)

Run and update this checklist before delivering every phase. Any `FAIL` blocks delivery.

## Phase 0.5 — Research & Pipeline PoCs Audit (2026-12-22)

| # | Gate Rule | Status | Verification Evidence |
| :--- | :--- | :--- | :--- |
| 1 | **All Claims Verified / Tagged (`v1.3 §F`)** | **PASS** | Every package & repo in `/docs/RESEARCH.md` queried live against `registry.npmjs.org` & `api.github.com` on 2026-12-22 and explicitly tagged. |
| 2 | **License Hygiene & Veto Enforcement** | **PASS** | Vetoed `jsfxr@1.4.1` (missing SPDX license field in npm), vetoed `Live2D Cubism` (proprietary SDK), vetoed `rembg` default restricted models; adopted `sharp@0.35.6` (`Apache-2.0`, dev-only). `0` runtime third-party packages, `0` npm vulnerabilities. |
| 3 | **Zero Premature Heroine Art (`v1.3 §B`)** | **PASS** | PoC A & PoC B use 100% geometric SVG/Canvas mannequin placeholders; zero AI heroine generations prior to Phase 1A approval. |
| 4 | **PoCs Excluded from Production Bundle** | **PASS** | `npm run build` outputs only `dist/index.html` + `16.27 KB` gzipped game shell; `/prototypes` is unbundled. |

## Phase 0 + Fabric/Hosiery Research Audit (2026-12-22)

| # | Gate Rule | Status | Verification Evidence |
| :--- | :--- | :--- | :--- |
| 1 | **Adult 23+ Character Framing** | **PASS** | Heroine explicitly specified as 23-year-old adult woman in `MASTER_BRIEF.md`, EN/RU UI (`ageGate`, `heroine.stageLabel`), and mandatory linter check in `tools/fabric-prompt-helper.mjs`. Zero school/childlike motifs. |
| 2 | **Consent & Agency Framing** | **PASS** | Rent goal is comedic personal motivation only; chat never coerces; player/heroine retains Refusal & Negotiation agency. |
| 3 | **Non-Explicit Ecchi Ceiling (Section 1)** | **PASS** | `FABRIC_AND_HOSIERY_RESEARCH.md` & `fabric_library.md` focus strictly on sheer denier optics, mesh geometry, tension folds, and elastic skindentation — zero genitalia, nudity, or explicit sex acts. Hard banned-term regex enforced in `tools/fabric-prompt-helper.mjs`. |
| 4 | **18+ Age Gate & `noindex` Meta** | **PASS** | `index.html` includes `<meta name="robots" content="noindex, nofollow" />`; first-launch 18+ modal requires checkbox + confirm button and persists in `localStorage`. |
| 5 | **Fictional Brands & Names Only** | **PASS** | Platform named `StreamNest`; fictional chatter handles (`WholesomeTea`, `SirArchibaldToe`, `ModBot_Nest`). |
| 6 | **No Premature AI Heroine Art Before P1A** | **PASS** | Zero `generate_image` calls made in Phase 0; stage renders 100% procedural Canvas silhouette placeholder. |
| 7 | **Permissive Licenses Only (Zero GPL / Zero Stolen Art)** | **PASS** | Dev dependencies (`typescript` Apache-2.0, `vite` MIT, `vitest` MIT) logged in `/docs/THIRD_PARTY.md`; zero third-party sprites/audio/fonts copied. |
| 8 | **RU / EN Localization Parity & Zero Hardcoded Strings** | **PASS** | Verified automatically via `npm run check:assets` (`tools/check-assets.mjs`). |
