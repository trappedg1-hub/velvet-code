# Phase 0.5 — Open-Source Repositories & Content-Generation Methods Research (`RESEARCH.md`)

**Studio Credits (`ADDENDUM v1.8` & `ADDENDUM v1.3`)**  
- **Lead**: Lead Engineer, Technical Artist, Art Director  
- **Support**: Systems & Economy Lead, Sound Director, Localization Lead, Compliance & License Officer  
- **Date**: 2026-12-22 (UTC)

---

## 0. Honest Research Access & Verification Report (`ADDENDUM v1.3 §B`)

Before running the study, we audited our exact external access from inside this Arena sandbox:
- **GitHub API & Public Repos (`api.github.com`, `github.com`, `codeload.github.com`)**: **VERIFIED LIVE ACCESS** via authenticated `gh api` and `git`/`curl`. Used to inspect license SPDX IDs, star counts, and exact `pushed_at` timestamps.
- **npm & PyPI Registries (`registry.npmjs.org`, `pypi.org`)**: **VERIFIED LIVE ACCESS** via `fetch` / `npm view`. Used to verify latest versions, unpacked package sizes, TypeScript declaration presence, and exact license fields.
- **General Web & Technical Papers**: **VERIFIED LIVE ACCESS** via `web_search` and `fetch_page` (used for PBR cloth/hosiery BRDF documentation, filament occlusion math, and anime illustration fold/stocking guides).
- **Evidence Tagging Convention**:
  - `[VERIFIED: npm+gh 2026-12-22]` — version, license, size, and activity queried live in this session.
  - `[VERIFIED: web-docs]` — technical algorithm verified in published documentation/papers.
  - `[STUDIO BENCHMARK]` — measured directly in `/tools` or `/prototypes` in this workspace.
  - `[DOMAIN PATTERN — NEEDS IN-ENGINE CHECK]` — architectural game-design synthesis to validate during implementation.

---

## D1. Idle / Clicker Game Architecture & Big Numbers

### Candidate Matrix
| Candidate | URL | License | Activity / Version | Bundle Impact | Pros / Cons | Tag | Verdict |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Native IEEE-754 `number` + Pure TS Deterministic Store** | In-repo (`/src/core`, `/src/economy`) | Proprietary (Ours) | Active | **`0 KB`** | **Pros**: Handles up to `1.79e308` (`centillions`, `aa..zz`), zero GC pressure, trivial JSON save/diff, 100% deterministic unit tests. **Cons**: Overflows above `10^308` (far beyond a 5-stage grounded narrative clicker). | `[STUDIO BENCHMARK]` | **ADOPT (Primary)** |
| **`break_infinity.js`** (`Patashu/break_infinity.js`) | https://github.com/Patashu/break_infinity.js | `MIT` | `v2.2.0` · pushed `2025-08-26` (255★) | `~4 KB` gzip (`109 KB` unpacked, TS types) | **Pros**: Industry standard for idle games up to `1e9e15`, fast mantissa+exponent struct. **Cons**: Wraps every arithmetic op in object methods; unnecessary unless prestige loops exceed `10^300`. | `[VERIFIED: npm+gh 2026-12-22]` | **MAYBE (Drop-in if Prestige > `1e250`)** |
| **`decimal.js-light`** | https://www.npmjs.com/package/decimal.js-light | `MIT` | `v2.5.1` | `~8 KB` gzip (`213 KB` unpacked, TS types) | **Pros**: Arbitrary decimal precision (financial accuracy). **Cons**: Slower than `number`/`break_infinity`, unneeded for idle scaling. | `[VERIFIED: npm 2026-12-22]` | **REJECT** |
| **`Profectus`** (`profectus-engine/Profectus`) | https://github.com/profectus-engine/Profectus | `MIT` | Pushed `2026-11-28` (36★) | Vue 3 framework (`>120 KB`) | **Pros**: Clean declarative upgrade/tree ideas (successor to Modding Tree). **Cons**: Pulls Vue reactivity & tree-node UI paradigm that clashes with our heroine-center mobile portrait HUD. | `[VERIFIED: gh 2026-12-22]` | **REJECT (Read patterns only)** |
| **`zustand`** (`pmndrs/zustand`) | https://www.npmjs.com/package/zustand | `MIT` | `v5.1.1` | `~1.5 KB` gzip (`110 KB` unpacked) | **Pros**: Minimal pub/sub store. **Cons**: Our 120-line `GameStore` already implements deterministic `tick(dt)`, versioned `localStorage` migrations, and selector subscriptions with zero dependencies. | `[VERIFIED: npm 2026-12-22]` | **REJECT (Custom store already cleaner)** |

### Final Recommendation & Borrowed Patterns (`D1`)
- **Adopt**: **Pure TypeScript Deterministic Store + Native `number`** (`0–10^308`), borrowing Profectus/incremental best practices:
  1. **Fixed-step simulation compatibility**: `tick(dt)` clamps live frame `dt <= 0.1s` while offline catch-up computes closed-form `passivePerSec * Math.min(elapsedSec, 8 * 3600) * offlineEfficiency` (`[DOMAIN PATTERN — NEEDS IN-ENGINE CHECK]`).
  2. **Save versioning & compression**: JSON `{ saveVersion, timestamp, state }` with pure migration functions `migrateV1ToV2(raw)`, exported via browser-native `CompressionStream('deflate-raw')` + Base64URL (`0 KB` dependency; optional `lz-string@1.5.0` `MIT` fallback if ever needed).
  3. **Category math**: Additive multipliers *within* an upgrade category (`Gear`, `Chat`, `Charm`, `Wardrobe`, `Marketing`) and multiplicative *between* categories — preventing runaway `10^1000` inflation so a 12-hour prestige curve stays readable (`$1` → `~$50B`).

---

## D2. Rendering & 2D Heroine Puppet Animation (Without Proprietary Live2D)

### Candidate Matrix
| Candidate | URL | License | Activity / Version | Bundle Impact | Pros / Cons | Tag | Verdict |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hybrid Canvas 2D Layered Rig + Custom WebGL2 Post-FX Shader** | In-repo (`/prototypes/puppet-webcam-poc`) | Proprietary (Ours) | Active | **`~8 KB` custom TS** (`0 KB` external) | **Pros**: Instant mobile boot, trivial memory cleanup (`ImageBitmap.close()`), horizontal/vertical strip mesh deformation for hair sway & breathing, `multiply`/`screen` masked hosiery layers, real GLSL fisheye/chromatic-aberration/grain webcam shader with automatic Canvas2D fallback. **Cons**: Complex 50-bone skeletal meshes would require custom math (not needed for 6–8 layer anime bust/full sprites). | `[STUDIO BENCHMARK]` | **ADOPT (Primary)** |
| **`pixi.js` v8** + `pixijs/filters` | https://github.com/pixijs/pixijs | `MIT` | `v8.24.0` · pushed `2026-12-21` (49.2k★) | `~155–180 KB` min+gzip (`79 MB` npm unpacked) | **Pros**: Battle-tested `MeshPlane`, `ParticleContainer`, WebGL2/WebGPU batching. **Cons**: Adds ~165 KB JS and requires strict manual GPU texture lifecycle management on mobile Safari/Chrome. | `[VERIFIED: npm+gh 2026-12-22]` | **MAYBE (Approved Escalation Path if P4 needs complex FFD meshes)** |
| **`phaser`** | https://www.npmjs.com/package/phaser | `MIT` | `v4.3.0` | `~350–900 KB` gzip | **Pros**: Full game engine (physics, tilemaps, audio). **Cons**: Heavy bundle overhead for features a DOM+Canvas portrait clicker never uses. | `[VERIFIED: npm 2026-12-22]` | **REJECT** |
| **`@rive-app/canvas`** / **`lottie-web`** | https://www.npmjs.com/package/@rive-app/canvas | `MIT` | `v2.61.0` / `v5.13.0` | `~180 KB` WASM / `~75 KB` gzip | **Pros**: Smooth vector bone rigs. **Cons**: Requires manual authoring in external GUI editors; incompatible with automated 100+ AI bitmap sprite batches. | `[VERIFIED: npm 2026-12-22]` | **REJECT** |
| **`pixi-live2d-display`** + **Live2D Cubism Core** | https://github.com/guansss/pixi-live2d-display | Wrapper `MIT`, **Core SDK Proprietary** | Wrapper last pushed `2024-08-20` (1.5k★) | `>250 KB` + proprietary `.js` core | **Pros**: Classic VTuber look. **Cons**: **LICENSE BLOCKER** — Live2D Cubism SDK requires proprietary license terms/fees for commercial distribution, wrapper lags behind Pixi v8, and requires manual `.moc3` rigging per outfit. | `[VERIFIED: gh 2026-12-22]` | **REJECT (License & Pipeline Blocker)** |

### Final Recommendation & Rig Architecture (`D2`)
- **Adopt**: **Hybrid Layered Canvas 2D Puppet Composer + Lightweight WebGL2 Post-FX Filter** (proven in `/prototypes/puppet-webcam-poc.html`).
- **Character Layer Stack (6–8 layers, cheap to generate & composite)**:
  1. `bg_room` (parallax offset on pointer/gyro)
  2. `hair_back` (pendulum + strip-shear sway, phase-lagged behind head)
  3. `body_outfit` (3.5s sine breathing scale/translate + `150ms` tap squash-and-stretch)
  4. `hosiery_mask_layer` (optional masked `multiply`/`overlay` tint for denier `40D/20D/15D` or cylindrical fishnet grid — zero extra character generations!)
  5. `head_face` + `eyes_blink_overlay` (`100ms` blink every random `2–6s`) + `blush_sweat_overlay` (alpha driven by `Shyness`/`Heat`)
  6. `hair_front_side_locks` (secondary strip sway)
  7. `fg_pov_limb` (foreground hand/socked-foot sprite scaling `0.6x → 1.35x` toward lens on `"BOOP!"`)
  8. **WebGL2 Webcam POV Post-Pass**: Barrel fisheye warp + RGB radial chromatic aberration + scanlines + dynamic luminance grain + auto-exposure flicker + fading smudge alpha stamps.
- **Mid-Range Phone Performance Rules**: Cap DPR at `2.0`, pre-decode sprites to `ImageBitmap`, pool particles (max `64` active), zero per-frame object allocations, unload previous stage `ImageBitmap`s via `.close()` when advancing stages.

---

## D3. Asset Pipeline & Post-Processing (`/tools`)

### Candidate Matrix
| Candidate | URL | License | Activity / Version | Role / Size | Pros / Cons | Tag | Verdict |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`sharp` + Custom YCbCr/HSV Despill Chroma-Key** | https://github.com/lovell/sharp | `Apache-2.0` | `v0.35.6` · pushed `2026-12-18` (32.9k★) | CLI/Build only (`0 KB` in game) | **Pros**: Blazing C++ `libvips` speed, raw RGBA buffer access for soft-ramp chroma-key + green spill neutralization, native WebP/AVIF encode, auto-trim, contact-sheet compositing. **Cons**: Requires clean `#00FF00` or `#FF00FF` background in prompts. | `[VERIFIED: npm+gh 2026-12-22]` | **ADOPT** |
| **`rembg`** (`danielgatis/rembg`) | https://github.com/danielgatis/rembg | Code `MIT`, **Models Mixed** | Pushed `2026-12-22` (26.3k★) | Python CLI (`~170 MB+` ONNX weights) | **Pros**: Cuts out arbitrary messy backgrounds (`u2net` model is `Apache-2.0`). **Cons**: Newer default models (`BiRefNet`, `RMBG-1.4`) have non-commercial/restricted weight licenses; neural matting frequently eats holes into `20D` sheer stockings! | `[VERIFIED: gh 2026-12-22]` | **REJECT for Automated Pipeline** |
| **ImageMagick (`convert` / `montage`)** | Pre-installed (`/usr/bin/convert`) | `ImageMagick` (Apache-2.0 compatible) | System binary | CLI only (`0 KB` in game) | **Pros**: Already installed in sandbox; handy fallback for quick grid/montage labels. **Cons**: Slower than `sharp` for per-pixel HSV despill + WebP byte-budget tuning. | `[STUDIO BENCHMARK]` | **ADOPT (Secondary CLI helper)** |
| **`free-tex-packer-core`** | https://www.npmjs.com/package/free-tex-packer-core | `MIT` | `v0.5.0` | CLI only (`95 KB`) | **Pros**: Packs small emotes/icons/VFX sprites into a single atlas. **Cons**: Full-body character poses (`~800×1200`) should stay individual lazy-loaded WebPs rather than giant 4096px atlases on mobile. | `[VERIFIED: npm 2026-12-22]` | **MAYBE (For 20 emotes / UI icons in P3–P5)** |

### Final Recommendation (`D3`)
- **Adopt**: Single idempotent Node CLI `/tools/chroma-cutout.mjs` powered by **`sharp` (`Apache-2.0`)**:
  1. Converts RGB to **color-difference chroma space** ($g - \max(r, b)$ for `#00FF00`, or $\min(r, b) - g$ for `#FF00FF`), computing a **smooth ramp alpha** (`innerThreshold` → `outerThreshold`) so anti-aliased anime lineart and semi-sheer chiffon fringes retain smooth translucency without jagged stair-stepping.
  2. Runs **Chroma Spill Suppression (Despill)**: clamps excess green channel on edge/hair/sheer pixels ($g' = \min(g, \max(r, b))$) and restores luminance so zero neon-green halo remains on silver/blonde/dark hair or sheer lace!
  3. Trims transparent borders, records normalized **bottom-center foot/hip anchor `(anchorX, anchorY)`**, encodes **WebP** dynamically stepping quality (`86 → 72`) to guarantee `<= 250 KB`, and generates **Studio Dailies Contact Sheets**.

---

## D4 & D5. Consistent Character Generation & Prompt Engineering

- **Full Deliverable Docs**:
  - Step-by-step Arena consistency workflow & Plan B local ComfyUI notes → [`/docs/consistency_playbook.md`](consistency_playbook.md)
  - Master modular prompt snippets (Style, Camera/POV, Foot/5-Toe, Chroma) → [`/assets_source/prompts/library.md`](../assets_source/prompts/library.md)
  - Optical fabric, sheer denier, mesh & lighting library → [`/assets_source/prompts/fabric_library.md`](../assets_source/prompts/fabric_library.md)
- **Key Verified Mapping (`generate_image` Tool)**:
  - `images: [...]` workspace reference array: **SUPPORTED** (`[VERIFIED: tool-schema]`) — primary identity lock from Phase 1C onward.
  - `offer_options: true` dual-model comparison: **SUPPORTED** (`[VERIFIED: tool-schema]`) — ideal for 1A/1B/1C gates (max 3 distinct calls per turn).
  - Numeric `seed`, `negative_prompt`, mask inpainting: **NOT EXPOSED** (`[VERIFIED: tool-schema]`) — mitigated via verbatim `STYLE PREFIX` + `IDENTITY BLOCK`, positive optical constraints (`tools/fabric-prompt-helper.mjs`), and code-composed facial/blush/smudge overlays.

---

## D6. Webtoon / Manga Cutscene Presentation

### Candidate Matrix
| Candidate | URL | License | Activity / Version | Bundle Impact | Pros / Cons | Tag | Verdict |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Typed JSON Panel/Beat Schema + Custom CSS/Canvas Webtoon Scroller** | In-repo (Planned `/src/scenes/WebtoonReader.ts`) | Proprietary (Ours) | Active | **`~5 KB` custom TS** | **Pros**: Native vertical-scroll rhythm (gutter spacing = comedic timing per `v1.8 §4`), CSS `IntersectionObserver` panel reveals, parallax layers, halftone/speed-line overlays, bilingual RU/EN speech bubbles & tilted SFX without baking text into images! **Cons**: Custom component (very small scope: ~200 LOC). | `[DOMAIN PATTERN — NEEDS IN-ENGINE CHECK]` | **ADOPT** |
| **`inkjs`** (`inkle/inkjs`) | https://github.com/inkle/inkjs | `MIT` | `v2.4.0` | `~42 KB` gzip (`6.7 MB` unpacked) | **Pros**: Rich branching interactive fiction scripting. **Cons**: Overkill for 3–6 panel linear/light-choice comedic streamer cutscenes; adds custom `.ink` compiler step. | `[VERIFIED: npm+gh 2026-12-22]` | **REJECT** |
| **Visual Novel Engines (`Monogatari` / `Narrat`)** | https://monogatari.io | `MIT` | Active | `>150 KB` | **Pros**: Full VN save/backlog. **Cons**: Takes over the entire DOM lifecycle; conflicts with an idle clicker where cutscenes open as seamless webtoon drawers. | `[VERIFIED: web-docs]` | **REJECT** |

### Final Recommendation (`D6`)
- **Adopt**: **Typed JSON Cutscene Schema** (never bake dialogue text into generated images — keeps panels 100% reusable across `RU` and `EN`!) rendered by a lightweight **Vertical Webtoon Scroll Component** supporting panel aspect classes (`beat_small`, `wide_reaction`, `splash_payoff`), scroll-linked parallax, comic speech tails, and animated JP+RU SFX (`DOKI DOKI` / `ТУК-ТУК`).

---

## D7. Text Content Generation (Dares, Fake Chat, Banter) & RU/EN i18n

### Candidate Matrix
| Candidate | URL | License | Activity / Version | Bundle Impact | Pros / Cons | Tag | Verdict |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hand-Crafted Native RU+EN Seed JSON + Weighted Slot Expander + `Intl.PluralRules`** | In-repo (`/src/i18n` + `/tools`) | Proprietary (Ours) | Active | **`~2 KB` custom TS** | **Pros**: Native browser `Intl.PluralRules('ru')` handles Russian `one / few / many` (`1 саб / 2 саба / 5 сабов`) in `0 KB`! Hand-written character voices (`v1.8 §3`) + controlled slot variants for 150+ chat lines prevent robotic grammar bugs in Russian morphology. **Cons**: Requires disciplined build-time schema validation. | `[STUDIO BENCHMARK]` | **ADOPT** |
| **`tracery-grammar`** | https://www.npmjs.com/package/tracery-grammar | `ISC` | `v2.8.4` | `~6 KB` (`29 KB` unpacked, no TS types) | **Pros**: Classic context-free slot expansion. **Cons**: English-centric string concatenation breaks Russian grammatical gender/case agreement (`красивый` vs `красивая` vs `красивые`). | `[VERIFIED: npm 2026-12-22]` | **REJECT (Borrow weighted-slot concept with RU case tags)** |
| **`i18next`** | https://www.npmjs.com/package/i18next | `MIT` | `v27.2.16` | `~15 KB` gzip (`625 KB` unpacked) | **Pros**: Full ecosystem. **Cons**: Unneeded runtime weight when we only ship 2 static locales (`en`, `ru`) + `Intl.PluralRules`. | `[VERIFIED: npm 2026-12-22]` | **REJECT** |
| **`@fluent/bundle`** (Project Fluent) | https://www.npmjs.com/package/@fluent/bundle | `Apache-2.0` | `v0.19.1` | `~9 KB` gzip (`136 KB` unpacked) | **Pros**: Great grammatical gender/plural `.ftl` syntax. **Cons**: Extra `.ftl` parser in bundle vs plain JSON validated in CI. | `[VERIFIED: npm 2026-12-22]` | **MAYBE (Only if complex dynamic inflections arise)** |

### Final Recommendation (`D7`)
- **Adopt**:
  - **Dares (`80+`: `60+` core + `20+` foot/POV)** & **Heroine Voice Lines**: **100% authored natively in both RU and EN** (per Narrative Director standard: *"RU is not a translation: it is written natively"*).
  - **Live StreamNest Ambient Chat (`150+` base lines × per-chatter personality templates)**: Seed JSON per chatter archetype (`Simp`, `Troll`, `Mod`, `Whale`, `Wholesome`, `FootNoisseur`) + native `Intl.PluralRules('ru' | 'en')` helper for numbers/donations.
  - **Automated Content Validator (`/tools/check-assets.mjs` + content gate)**: Checks every RU/EN line for key parity, max character length, tier tags (`cute | teasing | spicy | bold`), `requiresFootContent` flag, and Section 1 banned-word regex.

---

## D8. Audio (SFX & Adaptive Stage Music)

### Candidate Matrix
| Candidate | URL | License | Activity / Version | Bundle Impact | Pros / Cons | Tag | Verdict |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Web Audio API Procedural Synth + `ZzFX` (`KilledByAPixel/ZzFX`)** | https://github.com/KilledByAPixel/ZzFX | `MIT` | `v1.4.0` · pushed `2026-12-18` (855★) | **`< 1 KB` gzip** (`29 KB` unpacked) | **Pros**: Synthesizes juicy tap pops, coin dings, `"BOOP!"` squish/boing, comic siren, and speech-bubble squeak blips in `<1 KB` with zero audio file downloads! **Cons**: Music loops still benefit from lightweight `.ogg`/`.mp3` stems or WebAudio synth arpeggios. | `[VERIFIED: npm+gh 2026-12-22]` | **ADOPT (For UI/Tap/Comic SFX)** |
| **Native Web Audio API Stem Mixer** (for Stage 1–5 Music Loops) | Browser standard (`AudioContext` + `GainNode`) | W3C Standard | Built-in | **`0 KB`** | **Pros**: Cross-fades Stage 1–5 lo-fi/synth-pop `.ogg`/`.mp3` loops, ducks music `-6 dB` on Super Chats, handles mobile first-gesture `ctx.resume()` unlock cleanly. **Cons**: ~100 lines of clean TS wrapper. | `[VERIFIED: web-docs]` | **ADOPT** |
| **`howler`** (`goldfire/howler.js`) | https://github.com/goldfire/howler.js | `MIT` | `v2.2.4` · pushed `2025-11-23` (25.5k★) | `~10 KB` gzip (`311 KB` unpacked, no built-in TS types) | **Pros**: Battle-tested mobile unlock wrapper. **Cons**: Redundant when modern Web Audio API works across all iOS 15+ / Android Chrome browsers. | `[VERIFIED: npm+gh 2026-12-22]` | **MAYBE (Fallback only)** |
| **`jsfxr`** | https://www.npmjs.com/package/jsfxr | **Missing `license` field in npm `v1.4.1`!** | `v1.4.1` | `49 KB` unpacked | **Pros**: Retro 8-bit synth. **Cons**: **COMPLIANCE VETO** — npm `latest` manifest omits explicit SPDX license (`ADDENDUM v1.3 §C.1`: *"No license = no use"*). `ZzFX` (`MIT`) is smaller and properly licensed. | `[VERIFIED: npm 2026-12-22]` | **REJECT (Compliance Veto)** |

---

## D9. Balancing, QA & DevOps

| Area | Adopted Tool / Pattern | License | Verification & Notes |
| :--- | :--- | :--- | :--- |
| **Economy Simulation** | Headless Node TS simulator (`/tools/sim-balance.mjs` → `/docs/balance.csv` & `/docs/balance.md`) | Ours | Models 3 player personas (`Active Tapper 5 CPS`, `Hybrid Check-in`, `Idle Collector`) across 12h to verify S2 `≈10m`, S3 `≈45m`, S4 `≈3h`, S5 `≈8h`, Prestige `≈12h`. |
| **Unit & Integration Tests** | `vitest` (`v5.1.2`) | `MIT` | `[VERIFIED: npm 2026-12-22]` Already running in `<600ms`. |
| **Browser Smoke E2E** | `@playwright/test` (`v1.66.1`) | `Apache-2.0` | `[VERIFIED: npm 2026-12-22]` Adopted for Phase 6 smoke suite (boot, 18+ gate, tap, camera switch, upgrade buy, RU/EN switch, Boss Key). |
| **CI & Pages Deploy** | `.github/workflows/ci-pages.yml` (`actions/deploy-pages@v4`) | GitHub Official (`MIT`) | Already active in repo; gates every push on `tsc` + `vitest` + `check-assets.mjs` + `vite build`. |

---

## D10. Genre & Structural Reference Analysis (Mechanics & Pacing Only — Zero Asset/UI Copying)

Studying successful idle clickers (*Cookie Clicker*, *Universal Paperclips*, *Realm Grinder* mechanics) alongside streamer-raising / webtoon-style management games (*Needy Streamer Overload* structural HUD tension — strictly avoiding its dark mental-health themes per Section 1!):

1. **The 10-Second Hook (`Game Director Standard`)**:
   - Tapping the center stage must give **three simultaneous rewards on click #1**: (a) visual heroine micro-reaction (squash/blush/eye-shift), (b) comic number + SFX popup (`+$1` / `DOKI!`), and (c) visible movement on a concrete short-term bar (`Hype` + `First $15 Upgrade` + `Rent $450`).
2. **Active vs. Idle Synergy ("Dares as Active Spikes")**:
   - Pure clickers cause thumb fatigue; pure idlers get boring. **StreamNest Dares** bridge both: passive `Subs` fund baseline growth, while accepting a 15-second **Dare Goal Bar** creates an exciting active burst (`x3 Hype` + `"BOOP!"` combos) culminating in a **pose/expression payoff**.
3. **Meters Creating Fun Risk/Reward Push-Pull**:
   - Pushing **Spicy/Bold Dares** accelerates `Donations` and lowers `Shyness`, but raises `Ban Risk` and `Seam Stress` — encouraging players to invest in `Moderator Bots`, `"Safe Angle" Cam`, and comedic `Censor Stickers` rather than mindlessly buying only raw DPS.
4. **Grounded Narrative Anchors Beat Abstract Numbers**:
   - Paying off `"Month 1 Studio Rent ($450)"` and replacing a `"Cracked 480p Webcam"` visibly cleans up the **Webcam POV shader** on screen — making upgrades *visibly felt*, not just "+15% DPS".
