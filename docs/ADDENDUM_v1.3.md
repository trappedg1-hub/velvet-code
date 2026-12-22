# ADDENDUM v1.3 — RESEARCH OF OPEN-SOURCE REPOSITORIES & CONTENT-GENERATION METHODS
(Saved as `/docs/ADDENDUM_v1.3.md`, merged into `/docs/MASTER_BRIEF.md`. Section 1 HARD CONTENT RULES still apply.)

## A. GOAL
Before heavy production, study public GitHub repositories and documentation to find the best proven methods for:
(1) building the game, (2) generating and keeping consistent art, (3) post-processing assets,
(4) animating a 2D heroine cheaply, (5) producing content data (dares, chat lines), (6) balancing and QA.
Output: a decision document, not a code dump. Adopt ideas and libraries, don't blindly copy.

## B. WHEN & HOW LONG
- Run as PHASE 0.5, right after Phase 0 and BEFORE Phase 1A. Time-box: one focused session.
- Do NOT generate heroine art during the research.
- First report honestly what you can actually access: GitHub search/browse beyond our repo?
  read-only cloning? internet/docs access? If access is limited, say so and work from what you know,
  marking each claim as "verified in repo" or "from memory, needs check".

## C. LEGAL & SAFETY RULES FOR USING OTHER PEOPLE'S REPOS
1. Use only permissive licenses for code/tools: MIT, Apache-2.0, BSD, ISC, MPL-2.0 (with care), CC0/Unlicense.
   NO GPL/AGPL code inside the game bundle. No license = no use (only read for ideas).
2. Never copy art, characters, sprites, audio, fonts or prompts-with-art from other projects unless license explicitly allows it (CC0 / CC-BY with credit).
   Do not use art from adult/NSFW repos or datasets at all, not even as references. Don't download or store explicit material.
3. Prefer npm packages with active maintenance (recent commits, many users, TypeScript types).
   Check bundle size impact (target: whole game initial load < 3 MB).
4. Proprietary runtimes/SDKs (e.g. Live2D Cubism, Spine runtimes) have license terms: don't adopt them without
   flagging the license/cost to me first. Prefer free alternatives.
5. Every adopted library/idea goes into `/docs/THIRD_PARTY.md`: name, URL, license, version, what we use it for.
   Credits go into `/docs/CREDITS.md`.
6. Do not run unknown scripts from repos on my machine/account; read the code first, no secrets in the repo.

## D. RESEARCH TOPICS (cover all, shortlist 2–4 candidates per topic)
### D1. Idle/clicker game architecture
- Open-source incremental/clicker games and engines (TypeScript/JS): state management, tick loop,
  fixed timestep vs delta time, offline progress formula, save versioning/migrations, number formatting,
  big-number libs (e.g. `break_infinity.js` / `decimal.js` alternatives — check license and size),
  upgrade data-driven schemas, prestige patterns, achievements, event systems.
- Deliver: recommended architecture + what to borrow.
### D2. Rendering & heroine animation (2D puppet without a Live2D license)
- Compare: PixiJS (meshes, Rope/SimpleMesh, filters, particle containers), Phaser, plain Canvas/CSS,
  Rive, DragonBones, Lottie, spritesheet animation, and web Live2D wrappers (flag license issues).
- Find repos demonstrating: breathing/hair-sway via mesh deformation, blink/mouth overlays, layered character rigs,
  parallax backgrounds, particle systems (hearts/sparkles), screen shake, shaders for "cheap webcam" filter
  (noise, vignette, chromatic aberration, scanlines, fisheye), lens-smudge overlays.
- Deliver: recommended rig approach for a character delivered as a few PNG/WebP layers;
  performance notes for mid-range phones.
### D3. Asset pipeline & post-processing
- Background/chroma removal and cutout tools (chroma-key scripts, rembg-like tools, alpha matting;
  note model licenses), trimming/anchoring, sprite/atlas packers (e.g. `free-tex-packer`,
  Pixi/texture-packer tools), image optimization (`sharp`, squoosh, libvips → WebP/AVIF),
  contact-sheet/grid preview generators, naming/manifest conventions, CI checks for asset size and missing files.
- Deliver: a ready `/tools` plan with exact commands/scripts; start from the most reliable chroma-key approach.
### D4. Consistent character generation (the hardest part)
- Study documented community methods for character consistency: reference sheets, identity-block prompts,
  fixed style prefix, seed/params control, image-to-image/edit workflows, inpainting for expressions,
  layered generation (separate hair/face/body/foreground), IP-Adapter/LoRA/ControlNet-style ideas,
  expression-sheet and pose-sheet workflows, "turnaround" sheets.
- Map each method to what the arena.ai internal image generator ACTUALLY supports
  (reference input? edit/inpaint? seed? aspect ratio? batch size? rate limits? negative prompt?).
  Methods we can't use inside arena are listed separately as "Plan B (optional, for me to run locally)":
  write a short ComfyUI/Automatic1111-style workflow doc with model/LoRA license notes — documentation only,
  and only models with licenses that allow our use. Do not recommend or download adult-art datasets or models trained on stolen art.
- Deliver: "Consistency playbook" (`/docs/consistency_playbook.md`): the exact step-by-step process we will follow,
  including checks for adult look and exactly-five-toes anatomy.
### D5. Prompt engineering for the generator
- Find well-regarded prompt guides/repos for anime/manhwa styles, foreground/background separation,
  low-angle/POV/foreshortening, "webcam selfie angle", fabric/sock rendering, chroma-green backgrounds that cut out cleanly
  (avoid green in hair/outfit; maybe use magenta/blue chroma if the heroine has green elements).
- Deliver: a prompt library (`/assets_source/prompts/library.md`): tested snippets, what worked, what got refused.
### D6. Webtoon/manga presentation
- Open-source vertical-scroll comic/webtoon readers, visual-novel engines (e.g. Ren'Py-like web ports,
  Tyranobuilder-like, inkle/ink for JS, Twine/Harlowe ideas), dialogue/branching formats.
- Choose a lightweight dialogue/story format for cutscenes (JSON or ink) and a scroll-panel component with parallax,
  halftone, speed-line and onomatopoeia effects (CSS/Canvas).
### D7. Content generation for text (dares, chat, dialogue)
- Methods to create large amounts of varied, funny, on-tone text: templates + slots (grammar-based generators like Tracery),
  weighted random tables, per-viewer personality profiles, RU/EN i18n libs (`i18next`, Fluent, lightweight custom), pluralization for RU.
- Plan: hand-written seed content + template expansion; a validation script that checks every line against Section 1 rules
  (banned-words list, tier tags, length limits, both languages present).
- Deliver: schema for dares/chat JSON + generation/validation tooling plan.
### D8. Audio
- Find CC0/permissive SFX and music libraries (verify license per file), procedural SFX generators (e.g. `jsfxr`/`sfxr`-style),
  Web Audio best practices, mobile autoplay/unlock handling, Howler.js-like options.
### D9. Balancing, QA, DevOps
- Idle-game balancing/simulation approaches and spreadsheets, Vitest/Playwright setups for canvas games,
  Lighthouse CI, GitHub Pages deploy actions, PWA/offline caching, error-boundary patterns, save export/import compression.
### D10. Competitive/genre reference (ideas only)
- Study how successful clickers and dating-sim/idle hybrids structure progression, juiciness, onboarding, monetization-free retention loops
  (daily rewards, events). Take structure and mechanics ideas only. No copying of characters, names or UI art.

## E. DELIVERABLES (commit & open/update PR on session branch)
1. `/docs/RESEARCH.md` — for each topic D1–D10: candidates table (repo/package, URL, license, last activity, size,
   pros/cons, verdict ADOPT / MAYBE / REJECT), final recommendation, and risks.
2. `/docs/consistency_playbook.md` — see D4.
3. `/assets_source/prompts/library.md` — see D5 (starter version; grows during production).
4. `/docs/THIRD_PARTY.md` — list of adopted dependencies with licenses.
5. `/docs/TECH_DECISIONS.md` — final stack decisions with one-paragraph justification each (render engine, state, big numbers,
   story format, audio, i18n, asset tooling). Update the stack in `MASTER_BRIEF` section 3 if the research changes it.
6. A small proof-of-concept in `/tools` or `/prototypes` (not shipped in the game) for the two riskiest items:
   (a) chroma-key → trimmed transparent WebP script on a synthetic test image,
   (b) PixiJS (or chosen engine) puppet demo: a placeholder layered character with breathing, blink and hair sway + "cheap webcam" filter on top.
7. A short summary message to me: top-5 findings, the decisions you need from me (max 5 questions),
   and how the findings change the plan/timeline.

## F. DEFINITION OF DONE
- All claims labelled verified/unverified. All adopted items have license entries.
- No GPL/unlicensed code in the bundle, no third-party art/audio without license proof.
- Proofs of concept run and are documented in the PR with screenshots/GIF.
- STOP and wait for my "OK" before starting Phase 1A.

## G. ONGOING RULE
During all later phases, when you hit a hard problem (animation, anatomy of feet, cutouts, performance, balancing),
spend a short time-boxed search of open repos/docs first, record the finding in `/docs/RESEARCH.md`, then implement.
