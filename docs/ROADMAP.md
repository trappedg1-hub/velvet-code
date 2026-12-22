# LIVE BLUSH — Production Roadmap & Phase Gates

> Rule: **STOP** at the end of every phase/sub-phase, commit & push to the session branch, report status, and wait for user `"OK"`.

## Phase Schedule

- [x] **Phase 0 — Audit, Scaffold, CI & Placeholder Shell** *(Completed 2026-12-22 — awaiting OK for Phase 0.5)*
  - [x] Verified tool & platform capability audit (`/docs/CAPABILITY_AUDIT.md`)
  - [x] Saved `ADDENDUM_v1.1.md`, `ADDENDUM_v1.2.md`, `ADDENDUM_v1.3.md` & merged `MASTER_BRIEF.md`
  - [x] TypeScript + Vite + Vitest project structure & `.github/workflows/ci-pages.yml`
  - [x] Asset manifest schema + `/tools/check-assets.mjs` gate
  - [x] Playable bilingual (RU/EN) placeholder game shell (18+ gate, Room Cam / Webcam POV toggle, procedural silhouette, Boss Key)

- [x] **Phase 0.5 — Open-Source & Content-Generation Research (`ADDENDUM v1.3`)** *(Completed 2026-12-22 — awaiting OK for Phase 1A)*
  - [x] Research topics `D1–D10` with license/size/activity matrix (`/docs/RESEARCH.md`)
  - [x] Arena consistency workflow & 5-toe/adult verification checklist (`/docs/consistency_playbook.md`)
  - [x] Starter tested prompt structure library (`/assets_source/prompts/library.md`)
  - [x] Finalize stack choices (`/docs/TECH_DECISIONS.md`, `/docs/THIRD_PARTY.md`)
  - [x] PoC 1: Chroma-key → trimmed transparent WebP script on synthetic test image (`/tools/chroma-cutout.mjs` + `/prototypes/poc-a-chroma`)
  - [x] PoC 2: Layered 2D puppet demo (breathing, blink, hair sway + cheap 480p webcam filter) (`/prototypes/puppet-webcam-poc.html`)
  - [x] **GATE**: User `"OK"` on research findings & stack ✅ (2026-12-22)

- [x] **Phase 1A — Heroine Concepts (`ADDENDUM v1.1` + `v1.2`)** *(completed 2026-12-22)*
  - [x] Propose 3 distinct grounded 23-year-old beginner streamer candidates (`/docs/character_candidates.md`)
  - [x] Generate 1 full-body front per candidate (hoodie, chroma-green) + comparison
  - [x] **GATE**: User approved **Reina "ReiVolt" Morimoto** + note `"I'm a DJ"` → bedroom-DJ canon

- [x] **Phase 1B — Art Style Lock (`ADDENDUM v1.1`)** *(completed 2026-12-22)*
  - [x] Define & test 3 anime/manhwa style directions on Reina + 480p webcam POV test (`prototypes/p1b-style/p1b_style_and_pov_sheet.png`)
  - [x] Lock **B (Korean webtoon/manhwa) + A's bold contour** → `/docs/character_bible.md` (`STYLE PREFIX` + `IDENTITY BLOCK`), `/docs/color_script.md`, `/docs/voice_bible.md`
  - [ ] **GATE**: User `"OK"` on style + canon bible before Phase 1C

- [ ] **Phase 1C — Canon Package & Foot/POV Reference (`ADDENDUM v1.1` + `v1.2`)** *(1–2 sessions — next)*
  - [ ] Turnaround reference sheet (front / 3-4 / side / back) + color palette
  - [ ] 8-expression sheet
  - [ ] Foot/Leg reference sheet (front, top, side, sole + socks variant; strict 5-toe check) + 1 Webcam POV test image
  - [ ] 3 Stage 1–2 outfits (cozy hoodie/pajamas, casual home clothes, thrift-store cosplay-lite)
  - [ ] Save approved files in `/assets_source/canon/`
  - [ ] **GATE**: Final Canon approval before any mass production

- [ ] **Phase 2 — Core Loop MVP**
  - [ ] Full economy store, upgrades (5 categories, grounded descriptions), Hype Mode, Room Cam / Webcam POV switch + Lens Poke, autosave + offline progress, P0/P1C art integration

- [ ] **Phase 3 — Chat, Dares, Meters & Foot/POV Pillar (Stages 1–2)**
  - [ ] Live StreamNest chat, `80+` RU/EN dares (`60+` core + `20+` foot/POV), recurring chatters (`FootNoisseur`, etc.), Shyness/Thrill/Ban Risk/Foot Appeal, camera accidents, Pose Director, comic VFX juice

- [ ] **Phase 4 — Stages 3–5 ("The Flip"), Cutscenes, Mini-Games & Meta**
  - [ ] Stages 3–5 progression, webtoon vertical-scroll cutscenes (incl. feet/POV beats), full Wardrobe & Legwear collection, mini-games (`Appeal`, `Sock Sort`, `Boop Rush`, `Pedicure Time`), Gallery, Prestige, 50+ Achievements, Events

- [ ] **Phase 5 — Art Mass Production (`P1` / `P2` Batches)**
  - [ ] Pose × outfit matrix, Foot Kit, POV sets, room backgrounds S1–S5, emotes/avatars, WebP optimization + contact-sheet gates

- [ ] **Phase 6 — Audio, Simulation Balancing, QA & v1.0 Release**
  - [ ] Procedural/CC0 SFX & stage music loops, `/docs/balance.csv` + simulator verification, `/docs/QA.md`, Lighthouse mobile > 80, accessibility polish, tag `v1.0`
