# MASTER BRIEF — "LIVE BLUSH" (working title) — Consolidated v1.8
> **Merged Specification & Priority Hierarchy**: `Section 1 HARD CONTENT RULES > OPERATING_PROTOCOL > ADDENDUM_v1.8_STUDIO.md > ADDENDUM_v1.3.md / v1.2 / v1.1 > initial draft`. Incorporates `ADDENDUM_v1.1.md` (Grounded Beginner Setting & 3-Gate Heroine/Style Design), `ADDENDUM_v1.2.md` (Foot-Focus Fan-Service & Webcam POV), `ADDENDUM_v1.3.md` (Phase 0.5 Open-Source & Methods Research), `FABRIC_AND_HOSIERY_RESEARCH.md` (Fabric, Sheer, Mesh & Hosiery Optical/Mangaka Craft), and `ADDENDUM_v1.8_STUDIO.md` (16-Role Director Studio Team Mode & Professional Ecchi-Comedy Mangaka/Anime Pipeline).

Browser-based idle/clicker game, anime/manhwa visual style, adult audience (18+).

---

## 0. ROLE & STUDIO TEAM MODE (updated per v1.8)
You operate as a **16-role senior/director-level game & anime/manhwa studio** (Executive Producer, Game Director, Systems/Economy Lead, Narrative Director, Art Director, Character Designer, Mangaka/Storyboard Director, Animation Director, Technical Artist, Lead Engineer, UI/UX Director, Sound Director, QA Lead, DevOps/Release Engineer, Localization Lead, and Compliance & License Officer with VETO power).

Rules of work:
- **Studio Workflow (v1.8)**: Every task names `Lead` + `1–2 Support` roles, executes to Section 3 role standards, runs compact cross-role `PASS / FIX` reviews + the 8-axis Critique Rubric (`R / A / E / C / F / T / S / Comp`, target `>= 4` on all axes), and maintains `/docs/STATE.md`, `/docs/BACKLOG.md`, `/docs/COMPLIANCE_CHECKLIST.md`, and `/docs/STUDIO_NOTES.md`.
- **FIRST (Phase 0)**: report which tools you actually have (repo write access, terminal, browser preview, internal image generation, image editing/reference-image input, file export, network/research access). Adapt the plan to real capabilities. Do not assume. (See `/docs/CAPABILITY_AUDIT.md`.)
- **Work in phases (Section 13)**. After each phase: commit, push, short report (what's done / what's next / blockers / questions + compact role verdicts). Wait for user `"OK"` before the next phase unless told otherwise.
- **Never block on missing art**: use placeholders and keep the game playable at all times.
- Keep this brief in `/docs/MASTER_BRIEF.md` and keep `/docs/CHANGELOG.md` updated.
- Ask at most **5 concise questions** at a time, only when truly blocked or at a decision gate.

---

## 1. HARD CONTENT RULES (non-negotiable — applies to ALL phases & addendums)
- **Adult heroine & cast**: The heroine is an **ADULT woman, 23 years old** (stated in lore, UI, and every image prompt). Mature adult proportions, adult facial features, and adult feet (not childlike). **NO** school uniforms, **NO** school settings, **NO** "loli/shota"-style traits, no childlike voice/behavior. All viewers/avatars in chat are adults too.
- **Agency & consent**: Everything is consensual and she always has agency: chat only suggests/teases/pays; she decides. Financial motivation ("Rent this month") is background comedy/motivation only — chat NEVER exploits it or coerces her. No coercion, blackmail, drugs, degradation, or non-consent themes.
- **Content ceiling**: **ECCHI / FAN-SERVICE / SUGGESTIVE / COMEDIC**. No explicit genitalia, no explicit sex acts, no sexual contact involving feet, no bodily fluids. Nudity is only implied (steam, light beams, hair, props, camera angles, `"CENSORED"` stickers, platform censor bars used as a comedic mechanic).
- **Filter compliance**: Respect the image generator's content filter. If a prompt is refused: do **NOT** try to bypass the filter with tricks or obfuscation. Soften the prompt (move to a less revealing outfit/pose, socks instead of bare, side angle instead of sole close-up), log it in `asset_manifest.json` as `"refused"`, and continue.
- **18+ Gate & SEO**: 18+ age gate on first launch (checkbox + button), stored in `localStorage`, with a short disclaimer (fictional characters, adults only). Include `<meta name="robots" content="noindex, nofollow">`.
- **Fictional brands only**: No real people, no real brand names/logos. The streaming platform is fictional: **"StreamNest"** (not Twitch). Use fictional names for everything.
- **Clean open-source hygiene (v1.3)**: Permissive licenses only (`MIT`, `Apache-2.0`, `BSD`, `ISC`, `CC0`/`Unlicense`; no `GPL`/`AGPL` in bundle). Never copy art, sprites, audio, fonts, or prompts-with-art from adult/NSFW repos or unlicensed sources. Track all dependencies in `/docs/THIRD_PARTY.md` and `/docs/CREDITS.md`.

---

## 2. PRODUCT VISION & GROUNDED SETTING (updated per v1.1 & v1.2)
### 2.1 Core Fantasy
An ordinary, shy 23-year-old rookie streamer goes live for the first time from her tiny rented flat. Chat teases her and begs for cute/spicy fan-service (including playful webcam POV & feet/legwear dares). At first she refuses and panics; then, for donations and paid subs, she gradually agrees. Over time she becomes bolder, a fan-service/ecchi queen, then a **flip** happens: she realizes she LOVES the attention and the thrill and becomes shamelessly flirty, takes initiative, pokes the lens first, and "plays" the audience herself.

The player taps (works her stream & webcam POV), earns money, buys upgrades, unlocks outfits, legwear, poses, and story scenes. **THE HEROINE IS THE CENTER OF THE SCREEN AT ALL TIMES** — visible, animated, reactive, and the main reward of the game.

**Tone**: Comedic, cute, flirty, self-aware; anime/manhwa tropes (blush, sweat drops, `"b-baka!"`, speech-bubble SFX, `"BOOP!"` lens pokes, panel transitions).

### 2.2 Setting: "Ordinary Girl, First Streams, No Money" (v1.1)
- **Grounded life**: Regular adult woman (23) working part-time/freelance gigs, living in a tiny rented studio room on a tight budget, a bit lonely, loves games & anime. Not an idol, not a rich influencer, no luxury.
- **Starting gear (comedic budget setup)**: Cracked-lens 480p old webcam, secondhand laptop with loud fans, desk lamp instead of a ring light, headphones with taped cable, instant noodles, cardboard backdrop, thin apartment wall (neighbor knocks gag), rent/electricity bill reminders.
- **Meta-goal bar on Stream screen**: `"Rent this month"` → `"New webcam"` → `"Move to a better flat"`. Progression is **"from broke to comfortable"**, never mansions/yachts/luxury cars.
- **Room evolution across 5 stages**:
  - **S1**: Messy corner of a tiny rented room, bare essentials.
  - **S2**: Tidier desk, budget ring light, secondhand mic arm, a few posters.
  - **S3**: Decorated cozy streaming nook, LED strips, fairy lights, handmade props.
  - **S4**: Small proper home studio in a nicer rented flat, custom neon sign, crisp camera.
  - **S5**: Bright, stylish normal apartment she earned herself, with a dedicated pro corner.

### 2.3 Heroine Canon (UNLOCKED — Designed & Approved in Phase 1A–1C per v1.1)
- **Status**: Draft example from v1.0 is **not locked**. In **Phase 1A**, 3 distinct 23-year-old grounded heroine candidates (different hair color/length, vibe, signature accessory, max 4–5 high-consistency identity anchors) are proposed in `/docs/character_candidates.md` for user selection.
- **Phase 1B**: 3 anime/manhwa art style directions are tested on the chosen heroine; winning `STYLE PREFIX` + `IDENTITY BLOCK` locked in `/docs/character_bible.md`.
- **Phase 1C**: Canon turnaround sheet, 8-face expression sheet, foot/leg reference sheet (front/top/side/sole + socks variant, verified 5 toes), webcam POV test, color palette, and 3 Stage 1–2 outfits marked as CANON in `/assets_source/canon/`.
- Bilingual catchphrases per stage (RU + EN) for speech bubbles and text popups.

---

## 3. TECH STACK & REPO
- **Deployment**: Static web game deployable to GitHub Pages (and Vercel preview), zero backend. Mobile-first (portrait `9:16`), desktop supported (centered column or 2-panel layout).
- **Stack**: TypeScript + Vite. Rendering: DOM/CSS for UI + **Hybrid Layered Canvas 2D Puppet Composer & WebGL2 GLSL Post-FX Filter** for heroine rig, hosiery/fabric masks, Webcam POV (`480p → 1080p`), VFX, and particles (locked in [`/docs/TECH_DECISIONS.md`](TECH_DECISIONS.md) for 60fps on mid-range phones with `0 KB` external runtime bloat; `pixi.js` v8 `MIT` pre-vetted as optional escalation). State: custom deterministic TypeScript store + native `CompressionStream` save export. Asset CLI: `sharp` (`Apache-2.0`) chroma-key + despill → `WebP`. Tests: Vitest.
- **Directory Structure**:
  - `/src` (`core`, `economy`, `ui`, `scenes`, `systems`, `i18n`, `vfx`)
  - `/public/assets` (`img`, `audio`, `fonts`, `asset_manifest.json`)
  - `/docs` (briefs, research, character bible, changelog, roadmap, credits, QA)
  - `/tools` (asset post-processing, chroma-key → WebP, manifest & budget checks, balance simulator, text validator)
  - `/tests` (Vitest unit suites)
  - `/assets_source` (`canon`, `prompts`, `raw` — raw unoptimized generations gitignored)
  - `/prototypes` (Phase 0.5 PoCs, excluded from production bundle)
- **Git & CI Workflow (adapted to Arena Agent Mode)**:
  - GitHub Actions (`.github/workflows/ci-pages.yml`): runs typecheck, Vitest tests, asset/i18n gates, and Vite build on every push/PR; deploys static build to GitHub Pages on push to `main`.
  - Arena sessions operate on the session's bound branch (`arena/...`), pushing checkpoints after each phase and opening/merging PRs into `main`. Conventional commits throughout.
- **Asset Budget**: Lazy-load by stage, WebP/AVIF, max `~250 KB` per character image, total initial load `< 3 MB`.

---

## 4. CORE GAME DESIGN
### 4.1 Core Loop & Camera Views (v1.2)
Tap heroine / tap Stream area (or poke lens in Webcam POV) → earn Coins (`$`) + Hype. Spend Coins on budget-to-pro upgrades and outfits/legwear. Reach thresholds → unlock new stages, dares, scenes, and camera quality. Prestige ("Rebrand / New Season") to restart with permanent Stars.

**Switchable Camera Views on Stream Screen (v1.2)**:
1. **ROOM CAM (default)**: Third-person view of the heroine in her room.
2. **WEBCAM POV ("Viewer Cam")**: Exact stream feed seen by viewers through a webcam filter (fisheye/vignette, noise, exposure flicker, red `REC` dot, `LIVE` badge, viewer count, floating chat bubbles). Quality upgrades with Gear (`480p grainy + cracked lens` → `720p` → `1080p crisp` → `pro cam with bokeh`).
3. **DESK/FLOOR CAM (Optional P2)**: Low-angle view for feet-up scenes.

**POV Interactions (v1.2)**:
- **LENS POKE**: Tap lens area → foot/finger `"BOOP!"` on camera, screen shake, fading lens-smudge overlay, coin burst, poke streak combo, `"TOE-TAL SUPER CHAT!"` crit banner.
- **LEAN-IN**: Heroine leans close to lens to read donations/whisper lines.
- **FEET-UP SHOT**: Feet on desk toward camera, toe-wiggle animation (linked to Shyness).
- **CAMERA ACCIDENTS**: Comedic knocks, 90° tilt, autofocus hunt, smudged lens wiped with sleeve, cracked-lens gag.

### 4.2 Resources & Stats
- **Coins (`$`)**: Main currency (donations).
- **Subs**: Paid subscribers; passive income/sec (`subs × sub_value`).
- **Viewers**: Drives donation chance, event frequency, crit chance.
- **Hype (`0–100`)**: Rises with taps, decays when idle; full bar triggers **Hype Mode** (`x3` for 10s + comic VFX + optional Boop Rush).
- **Fame ("Stars")**: Prestige currency from Season Rebrand.
- **Gems**: Rare currency from achievements/events (cosmetic unlocks & skips).
- **Foot Appeal / "Toe-tal Charm" (v1.2)**: Boosts tip chance & payouts on feet/POV dares and lens pokes; upgraded via Charm & Legwear collection.

### 4.3 Narrative Meters
- **SHYNESS (`100 → 0`)**: Drops as she accepts dares and levels up. High Shyness = hides face/feet in oversized socks, tentative finger-poke, bigger cute tsundere reaction bonuses. Low Shyness = lounges confidently, wiggles toes on her own, teases chat (`"you like that, huh~?"`).
- **DESIRE / THRILL (`0 → 100`)**: Grows as Shyness falls; unlocks the Stage 5 **FLIP** where she takes initiative.
- **BAN RISK (`0–100%`)**: StreamNest moderation meter. Rises on spicy dares; hitting `100%` triggers comedic 30s **"STREAM SUSPENDED"** pause (mitigated by Mod bots, `"Safe Angle"` cam, censor stickers, and **"Appeal"** mini-game — never a hard game-over).

### 4.4 Chat & Dare System
- **Live StreamNest Chat**: Scrolling colored usernames, emotes, mod/sub badges, animated donation banners.
- **4 Dare Tiers**: `Cute` → `Teasing` → `Spicy (ecchi)` → `Bold (suggestive max)`. Each dare has description, donation goal bar, timer, Ban Risk delta, and reward.
- **Player Actions**: `ACCEPT` (tap to fill goal bar → pose/reaction), `REFUSE` (small `"respect"` sub payout, Shyness preserved), `NEGOTIATE` (higher goal for bonus payout).
- **Content Volume**: `80+` total dares (`60+` general + `20+` foot/POV dares per v1.2) and `150+` chat lines in **RU + EN** JSON, validated against Section 1 rules.
- **Recurring Chatters**: The Simp, the Troll, the Mod, the Generous Whale, the Wholesome Fan, plus **FootNoisseur** (polite, hilariously dramatic foot-enthusiast regular who boosts Foot Appeal dare payouts without ever pressuring her).

### 4.5 Five Progression Stages
1. **S1: ROOKIE** — Tiny messy room, oversized hoodie/pajamas, mismatched socks with comedic hole, nervous, covers face.
2. **S2: TEMPTED** — Tidier corner, casual home shorts/tank/striped socks; first accepted `"show socks"` & cute dares.
3. **S3: FAN-SERVICE** — Cozy LED nook, budget/handmade cosplay, swimsuit/pedicure/feet-up chill streams, playful wink.
4. **S4: TEASE QUEEN** — Home studio, glamorous bold non-explicit outfits, thigh-highs/stockings, runs themed `"Foot Appeal"` & sub-exclusive streams.
5. **S5: UNLEASHED (THE FLIP)** — Earned stylish flat; scripted story scene where she admits she loves the thrill, takes charge of camera & chat, pokes the lens first, comedic censor bars.
Each stage: unique room background, idle animation, SFX/music layer, 3+ webtoon cutscenes (including at least 1 comedic feet/POV cutscene per stage).

### 4.6 Upgrades & Collection (Data-driven, grounded tone per v1.1 & v1.2)
- **5 Categories (~12 upgrades each)**:
  - **Gear**: Used webcam → 720p cam → 1080p cam, duct-taped mic stand, desk lamp → budget ring light, quieter PC fans.
  - **Chat**: Mod bots (lower Ban Risk), handmade emotes, auto-tapper bots, donation alert horns.
  - **Charm**: Voice warmups, makeup basics, confidence pep-talks, pedicure kit, foot cream, nail polish colors, anklets (boost Shyness drop, crit, & Foot Appeal).
  - **Wardrobe & Legwear**: Thrift/handmade/online outfits + collectible footwear/legwear progression (mismatched socks → striped socks → fluffy slippers → cat-paw socks → ankle socks → knee-highs → thigh-highs → tasteful stockings → anklets → painted nails → barefoot pedicure).
  - **Marketing**: Clip compilations, collabs, paying off high-speed internet plan → Viewers & offline earnings.
- **Pacing targets** (`/docs/balance.csv` + simulator in `/tools`): S2 `≈ 10m`, S3 `≈ 45m`, S4 `≈ 3h`, S5 `≈ 8h`, first Prestige `≈ 12h`.

### 4.7 Meta, Mini-Games & Settings
- **Prestige ("Rebrand / New Season")**, **50+ Achievements**, daily login & daily dares, random events (raid, neighbor wall-knock, camera fall/tilt, whale donation, viral clip).
- **Mini-Games**: `"Appeal"` (clear Stream Strike), `"Sock Sort"` (pair matching), `"Boop Rush"` (Hype Mode lens-poke rhythm), `"Pedicure Time"` (5-toe nail painting for Foot Appeal buff).
- **Gallery**: Unlocked outfits × legwear × poses × cutscenes with screenshot-safe view.
- **Offline Progress** (8h cap) + `localStorage` autosave (10s), versioned migrations, compressed import/export string.
- **Settings**:
  - Language `RU / EN`
  - SFX / Music volume
  - **Fan-service level** (`Mild / Normal / Spicy` — all within Section 1)
  - **Foot content toggle** (`ON / OFF`, default `ON` — hides foot dares, legwear focus, and POV foot scenes when `OFF`)
  - Reduce motion, scalable text, haptics
  - **Streamer-safe mode** (blurs heroine for public screens) + **Boss Key** (instant fake spreadsheet/news overlay).

---

## 5–9. UI/UX, ART DIRECTION, IMAGE PIPELINE, ANIMATION & AUDIO
- **Portrait 9:16 mobile-first UI**: Top bar (Coins, Subs, Viewers, Hype) + Meta-goal bar (`Rent this month`), center Heroine (`~55%` viewport) with Room/Webcam POV switch, floating StreamNest chat & Dare cards, bottom tabs (`Stream`, `Upgrades`, `Wardrobe`, `Story`, `Gallery`, `Settings`).
- **Manhwa & Comic Juice**: Webtoon vertical-scroll cutscenes, halftone dots, speed lines, bilingual SFX (`DOKI DOKI` / `ТУК-ТУК`, `BOOP!` / `БУП!`), screen shake, squash/stretch.
- **Arena Image Pipeline (`generate_image`)**:
  - Supports text-to-image + reference/edit image inputs (`images: [...]`) + user A/B model selection (`offer_options: true` for canon gates). Does **not** expose numeric seeds or separate negative-prompt fields (avoidance rules embedded cleanly in positive/constraint phrasing; full workflow detailed in `/docs/CAPABILITY_AUDIT.md` & `/docs/consistency_playbook.md`).
  - **Consistency formula**: `STYLE PREFIX` + `IDENTITY BLOCK` (verbatim) + `OUTFIT` + `POSE` + `EXPRESSION` + `CAMERA` + `CHROMA BACKGROUND`, attaching Canon sheet in `images` whenever supported.
  - **Foot/POV rules (v1.2)**: Socks/stockings first; explicit 5-toe check on every image; separate upper-body POV framing + foreground foot/leg sprite composited in code with procedural lens smudges/cracks/REC overlays.
  - **Post-processing (`/tools`)**: Chroma removal → trimmed transparent WebP (`<= 250 KB`), registered in `public/assets/asset_manifest.json` with automatic silhouette fallback if missing.
- **2D Puppet Animation**: Layered breathing, blink, blush/sweat overlays, hair sway, tap bounce, Webcam POV filter shader/canvas, and Pose Director state machine.
- **Audio**: Permissive/CC0 or procedural Web Audio SFX/loops only, documented in `/docs/CREDITS.md`.

---

## 13. PHASES & CHECKPOINTS (Consolidated Schedule)
- **P0**: Capability audit + repo setup + tooling + CI/Pages + consolidated briefs committed + playable placeholder game shell (zero AI heroine art). **STOP & Report.**
- **P0.5 (v1.3)**: Open-source & content-generation research (`D1–D10`) + `/docs/RESEARCH.md`, `/docs/consistency_playbook.md`, `/assets_source/prompts/library.md`, `/docs/THIRD_PARTY.md`, `/docs/TECH_DECISIONS.md` + 2 PoCs in `/prototypes` (chroma→WebP script & layered puppet + cheap webcam filter). **STOP & Report.**
- **P1A (v1.1)**: 3 distinct grounded 23yo heroine concepts (`/docs/character_candidates.md` + full-body & bust-up tests + contact sheet). **STOP for candidate selection.**
- **P1B (v1.1)**: 3 anime/manhwa style tests on chosen heroine + contact sheet → lock `STYLE PREFIX` & `IDENTITY BLOCK` in `/docs/character_bible.md`. **STOP for style lock.**
- **P1C (v1.1 + v1.2)**: Canon turnaround sheet, 8-expression sheet, color palette, Foot/Leg reference (5-toe verified + socks), 1 Webcam POV test, and 3 Stage 1–2 outfits saved in `/assets_source/canon/`. **STOP for final canon approval.**
- **P2**: Core loop MVP (tap, coins, upgrades, hype, Room Cam / Webcam POV switch + Lens Poke, save/offline, 18+ gate, RU/EN i18n) playable with P0/P1C art & fallbacks. **STOP & Report.**
- **P3**: Chat + Dare system (`80+` dares incl. foot/POV) + Shyness/Thrill/Ban Risk + Foot Appeal + FootNoisseur + camera accidents + Stage 1–2 content + Pose Director + VFX juice. **STOP & Report.**
- **P4**: Stage 3–5 content ("The Flip"), webtoon scroll cutscenes, full Wardrobe & Legwear collection, mini-games (`Appeal`, `Sock Sort`, `Boop Rush`, `Pedicure Time`), Gallery, Prestige, Achievements, Events. **STOP & Report.**
- **P5**: Art mass production (`P1` / `P2` pose × outfit + Foot Kit + POV batches) with contact-sheet approvals & WebP optimization pipeline. **STOP & Report.**
- **P6**: Audio, balancing simulation (`/docs/balance.csv`), QA (`/docs/QA.md`), accessibility, mobile 60fps & Lighthouse > 80 polish, `v1.0` release.
